const express = require("express")
const router = express.Router()
const {check} = require('../middlewares/index.js')
const {signUp,logIn,me,update} = require("../controller/user.controller.js")

router.patch("/update",check,update)
router.get("/me",check,me)
router.post('/signup',signUp)
router.post("/login",logIn)
module.exports = router