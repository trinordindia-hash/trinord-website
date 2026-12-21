const router=require('express').Router()
const rateLimit=require('express-rate-limit')
const {body,validationResult}=require('express-validator')
const Enquiry=require('../models/ContactEnquiry')
const auth=require('../middleware/auth')

router.post('/',rateLimit({windowMs:15*60*1000,max:5,standardHeaders:true,legacyHeaders:false}),[
  body('name').trim().isLength({min:2,max:100}),
  body('phone').trim().matches(/^[0-9+\s()-]{7,20}$/),
  body('email').optional({checkFalsy:true}).isEmail().normalizeEmail(),
  body('subject').trim().isLength({min:2,max:180}),
  body('message').trim().isLength({min:10,max:3000})
],async(req,res,next)=>{
  try{
    const errors=validationResult(req)
    if(!errors.isEmpty())return res.status(400).json({message:'Please check the submitted fields',errors:errors.array()})
    const {name,phone,email,subject,message}=req.body
    const enquiry=await Enquiry.create({name,phone,email,subject,message})
    res.status(201).json({message:'Enquiry submitted',id:enquiry._id})
  }catch(error){next(error)}
})
router.get('/',auth,async(req,res)=>{
  if(!req.query.page)return res.json(await Enquiry.find().sort({createdAt:-1}).limit(200))
  const page=Math.max(1,Math.min(1000000,parseInt(req.query.page,10)||1))
  const limit=Math.max(1,Math.min(100,parseInt(req.query.limit,10)||10))
  const filter={}
  if(['read','unread'].includes(req.query.status))filter.isRead=req.query.status==='read'
  const search=String(req.query.q||'').trim().slice(0,100)
  if(search){
    const match=new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i')
    filter.$or=['name','email','subject','phone','message'].map(key=>({[key]:match}))
  }
  const [items,count,total,unread]=await Promise.all([
    Enquiry.find(filter).sort({createdAt:-1,_id:-1}).skip((page-1)*limit).limit(limit),
    Enquiry.countDocuments(filter),Enquiry.countDocuments(),Enquiry.countDocuments({isRead:false}),
  ])
  res.json({items,count,total,unread})
})
router.get('/:id',auth,async(req,res)=>{
  const item=await Enquiry.findById(req.params.id)
  if(!item)return res.status(404).json({message:'Enquiry not found'})
  res.json(item)
})
router.patch('/:id/read',auth,async(req,res)=>{
  if(typeof req.body?.isRead!=='boolean')return res.status(400).json({message:'Choose read or unread.'})
  const item=await Enquiry.findByIdAndUpdate(req.params.id,{isRead:req.body.isRead},{returnDocument:'after'})
  if(!item)return res.status(404).json({message:'Enquiry not found'})
  res.json(item)
})
router.delete('/:id',auth,async(req,res)=>{
  if(!await Enquiry.findByIdAndDelete(req.params.id))return res.status(404).json({message:'Enquiry not found'})
  res.sendStatus(204)
})
module.exports=router
