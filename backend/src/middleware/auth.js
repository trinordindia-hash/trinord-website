const jwt=require('jsonwebtoken')

module.exports=function auth(req,res,next){
  const header=req.headers.authorization||''
  const token=header.startsWith('Bearer ')&&header.slice(7)
  if(!token)return res.status(401).json({message:'Authentication required'})
  if(!process.env.JWT_SECRET)return res.status(503).json({message:'Admin authentication is not configured'})
  try{
    req.admin=jwt.verify(token,process.env.JWT_SECRET)
    if(req.admin.role!=='admin'||!req.admin.sub)return res.status(403).json({message:'Administrator access required'})
    next()
  }catch{res.status(401).json({message:'Invalid or expired token'})}
}
