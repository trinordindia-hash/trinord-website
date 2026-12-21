const router=require('express').Router()
const jwt=require('jsonwebtoken')
const {body,validationResult}=require('express-validator')
const Admin=require('../models/Admin')

router.post('/login',[
  body('email').isString().bail().trim().isEmail(),
  body('password').custom(Admin.isValidPassword)
],async(req,res,next)=>{
  try{
    if(!validationResult(req).isEmpty())return res.status(400).json({message:'Invalid credentials'})
    if(!process.env.JWT_SECRET)return res.status(503).json({message:'Admin authentication is not configured'})
    const email=req.body.email.toLowerCase()
    const admin=await Admin.findOne({email}).select('+passwordHash')
    if(!admin||!(await admin.comparePassword(req.body.password)))return res.status(401).json({message:'Invalid credentials'})
    const token=jwt.sign({sub:admin.id,role:admin.role},process.env.JWT_SECRET,{expiresIn:'8h'})
    res.json({token,admin:{name:admin.name,email:admin.email}})
  }catch(error){next(error)}
})
module.exports=router
