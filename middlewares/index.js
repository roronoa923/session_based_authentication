const db = require("../db/index.js")
const usersTable = require("../model/user.model.js");
const sessionTable = require("../model/session.model.js")
const { eq } = require("drizzle-orm");
const check = async function(req,res,next){
    const sessionId = req.headers['session-id']
    if(!sessionId){
        return next()
    }
    const [data]=await db.select({
    userId: sessionTable.userId,
    id: usersTable.id,
    name: usersTable.name,
    email: usersTable.email

   }).from(sessionTable).rightJoin(usersTable,eq(usersTable.id,sessionTable.userId)).where(eq(sessionTable.id,sessionId))
    if(!data){
    return next()
   }
   req.user = data
   next()
}
module.exports={
    check
}