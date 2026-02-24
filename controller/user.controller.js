const db = require("../db/index.js");
const usersTable = require("../model/user.model.js");
const sessionTable = require("../model/session.model.js")
const { eq } = require("drizzle-orm");
const { randomBytes, createHmac } = require("node:crypto");
exports.update = async function(req,res){
  const user = req.user
  if(!user){
    return res.status(401).json({error:"you are not logged in"})
  }
  const {name} = req.body
  await db.update(usersTable).set({name}).where(eq(usersTable.id,user.id))
  return res.status(200).json({message:"updated successfully"})
}
exports.me = async function(req,res){
  const user = req.user
  if(!user){
    return res.status(401).json({error:"you are not logged in"})
  }
   
   return res.status(200).json({user})
}
exports.logIn = async function(req,res){
  const {email,password} = req.body
  if (!email || email === "") {
    return res.status(400).json({ error: "email is missing" });
  }
  if (!password || password === "") {
    return res.status(400).json({ error: "password is missing" });
  }
  const [existingUser] = await db
    .select({
      id: usersTable.id,
      email: usersTable.email,
      salt: usersTable.salt,
      password: usersTable.password
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));
 
  if(!existingUser){
    return res.status(400).json({error:`Please sign up you are not registered`})
  }
  const salt =existingUser.salt
  const existingHash = existingUser.password
  const newHash = createHmac('sha256',salt).update(password).digest('hex')
  if(existingHash !== newHash){
    return res.status(400).json({error:`Your password is wrong`})
  }
  const [session] = await db.insert(sessionTable).values({
    userId: existingUser.id
  }).returning({
    id: sessionTable.id
  })

  return res.status(200).json({message:'Logged in welcome back',sessionId:session.id})

}
exports.signUp = async function (req, res) {
  const { name, email, password } = req.body;
  if (!name || name === "") {
    return res.status(400).json({ error: "name is missing" });
  }
  if (!email || email === "") {
    return res.status(400).json({ error: "email is missing" });
  }
  if (!password || password === "") {
    return res.status(400).json({ error: "password is missing" });
  }
  const [existingUser] = await db
    .select({
      email: usersTable.email,
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));
  if (existingUser) {
    return res
      .status(400)
      .json({ error: `User with this email ${email} already exist` });
  }
  const salt = randomBytes(256).toString("hex");
  const hashedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");
  const [result] = await db
    .insert(usersTable)
    .values({
      name,
      email,
      password: hashedPassword,
      salt,
    })
    .returning({ id: usersTable.id });
  return res
    .status(201)
    .json({ message: "sign-up successfully welcome", id: result.id });
};
