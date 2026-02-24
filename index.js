require("dotenv/config")
const express = require("express")
const userRoutes = require("./routes/user.route.js")
const app = express()
app.use(express.json())
PORT= process.env.PORT
app.use("/user",userRoutes)
app.listen(PORT,()=>{
    console.log(`Server started on port: ${PORT}`);  
})