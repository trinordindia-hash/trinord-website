const {test}=require('node:test')
const assert=require('node:assert/strict')
const mongoose=require('mongoose')
const Admin=require('../src/models/Admin')
const seedAdmin=require('../src/seed')

const env={
  MONGODB_URI:'mongodb://127.0.0.1/trinord_seed_test',
  ADMIN_EMAIL:' ADMIN@example.test ',
  ADMIN_PASSWORD:'test-admin-password'
}

test('rejects missing or invalid settings before connecting',async t=>{
  const connect=t.mock.method(mongoose,'connect',async()=>{})
  for(const [key,value] of [
    ['MONGODB_URI',''],['ADMIN_EMAIL','invalid'],['ADMIN_PASSWORD',''],
    ['ADMIN_PASSWORD','short'],['ADMIN_PASSWORD','é'.repeat(37)]
  ]){
    await assert.rejects(seedAdmin({...env,[key]:value}),new RegExp(key))
  }
  assert.equal(connect.mock.callCount(),0)
})

test('upserts a hashed password by normalized email and disconnects',async t=>{
  t.mock.method(mongoose,'connect',async uri=>assert.equal(uri,env.MONGODB_URI))
  const disconnect=t.mock.method(mongoose,'disconnect',async()=>{})
  t.mock.method(Admin,'init',async()=>{})
  const update=t.mock.method(Admin,'updateOne',async()=>({upsertedCount:1}))

  assert.equal(await seedAdmin(env),'Admin created')
  const [filter,changes,options]=update.mock.calls[0].arguments
  assert.deepEqual(filter,{email:'admin@example.test'})
  assert.equal(options.upsert,true)
  assert.equal(changes.$setOnInsert.role,'admin')
  assert.ok(!JSON.stringify(changes).includes(env.ADMIN_PASSWORD))
  assert.equal(await new Admin(changes.$set).comparePassword(env.ADMIN_PASSWORD),true)
  assert.equal(disconnect.mock.callCount(),1)
})

test('disconnects on database errors without exposing credentials',async t=>{
  t.mock.method(mongoose,'connect',async()=>{throw new Error(env.ADMIN_PASSWORD)})
  const disconnect=t.mock.method(mongoose,'disconnect',async()=>{})
  await assert.rejects(seedAdmin(env),error=>
    error.message.includes('MongoDB')&&!error.message.includes(env.ADMIN_PASSWORD))
  assert.equal(disconnect.mock.callCount(),1)
})
