const path=require('node:path')
const mongoose=require('mongoose')
const isEmail=require('validator/lib/isEmail')
const Admin=require('./models/Admin')

async function seedAdmin(env){
  const uri=env.MONGODB_URI?.trim()
  const email=env.ADMIN_EMAIL?.trim().toLowerCase()
  const password=env.ADMIN_PASSWORD
  if(!uri)throw new Error('MONGODB_URI is required')
  if(!email||!isEmail(email))throw new Error('ADMIN_EMAIL must be a valid email address')
  if(!Admin.isValidPassword(password)){
    throw new Error('ADMIN_PASSWORD must be at least 8 characters and at most 72 bytes')
  }

  const passwordHash=await Admin.hashPassword(password)
  try{
    await mongoose.connect(uri,{serverSelectionTimeoutMS:10000})
    await Admin.init()
    const result=await Admin.updateOne(
      {email},
      {$set:{passwordHash},$setOnInsert:{name:'TRINORD Administrator',role:'admin'}},
      {upsert:true,runValidators:true}
    )
    return result.upsertedCount?'Admin created':'Admin password updated'
  }catch(error){
    throw new Error(`MongoDB operation failed (${error.name}). Check MONGODB_URI and database access.`)
  }finally{
    await mongoose.disconnect()
  }
}

if(require.main===module){
  require('dotenv').config({path:path.join(__dirname,'..','.env'),quiet:true})
  seedAdmin(process.env).then(message=>console.log(message)).catch(error=>{
    console.error('Admin seed failed:',error.message)
    process.exitCode=1
  })
}

module.exports=seedAdmin
