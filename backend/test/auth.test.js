const {after, before, mock, test}=require('node:test')
const assert=require('node:assert/strict')
const express=require('express')
const jwt=require('jsonwebtoken')
const Admin=require('../src/models/Admin')

process.env.ADMIN_EMAIL='admin@example.test'
process.env.ADMIN_PASSWORD='test-admin-password'
process.env.JWT_SECRET='test-jwt-secret'

const authRoutes=require('../src/routes/auth')
const app=express()
app.use(express.json())
app.use('/api/auth',authRoutes)

let server
let baseUrl
let admin

before(async()=>{
  admin=new Admin({
    name:'TRINORD Administrator',
    email:'admin@example.test',
    passwordHash:await Admin.hashPassword('seeded-password')
  })
  mock.method(Admin.collection,'findOne',async({email})=>email===admin.email?admin.toObject():null)
  await new Promise(resolve=>{
    server=app.listen(0,'127.0.0.1',resolve)
  })
  baseUrl=`http://127.0.0.1:${server.address().port}/api/auth/login`
})

after(async()=>{
  mock.restoreAll()
  await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()))
})

function login(email,password){
  return fetch(baseUrl,{
    method:'POST',
    headers:{'content-type':'application/json'},
    body:JSON.stringify({email,password})
  })
}

test('authenticates with the seeded account and signs its database ID',async()=>{
  const response=await login(' ADMIN@example.test ','seeded-password')
  const result=await response.json()

  assert.equal(response.status,200)
  assert.deepEqual(result.admin,{name:admin.name,email:admin.email})
  assert.equal(jwt.verify(result.token,process.env.JWT_SECRET).sub,admin.id)
})

test('rejects a different password even if it matches the environment',async()=>{
  const response=await login(process.env.ADMIN_EMAIL,process.env.ADMIN_PASSWORD)
  assert.equal(response.status,401)
})

test('rejects an email with no seeded account',async()=>{
  const response=await login('missing@example.test','seeded-password')
  assert.equal(response.status,401)
})

test('rejects invalid passwords without echoing them',async()=>{
  const response=await login(admin.email,'x'.repeat(73))
  assert.equal(response.status,400)
  assert.deepEqual(await response.json(),{message:'Invalid credentials'})
})
