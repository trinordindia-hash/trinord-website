const {test}=require('node:test')
const assert=require('node:assert/strict')
const {once}=require('node:events')
const {readFileSync}=require('node:fs')
const path=require('node:path')
const dotenv=require('dotenv')

test('login allows Trinord, Render and local development while rejecting other origins',async t=>{
  const example=dotenv.parse(readFileSync(path.join(__dirname,'..','.env.example')))
  process.env.CORS_ORIGINS=example.CORS_ORIGINS.replace('https://www.trinord.in',' https://www.trinord.in/ ')
  const {app}=require('../src/server')
  const server=app.listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>new Promise(resolve=>server.close(resolve)))
  const url=`http://127.0.0.1:${server.address().port}/api/auth/login`

  for(const origin of ['http://localhost:5173','http://localhost:5174','https://www.trinord.in','https://trinord.in','https://trinord-website.onrender.com']){
    const result=await fetch(url,{
      method:'OPTIONS',
      headers:{Origin:origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type,authorization'}
    })
    assert.equal(result.status,204)
    assert.equal(result.headers.get('access-control-allow-origin'),origin)
    assert.match(result.headers.get('access-control-allow-headers'),/authorization/i)
  }

  for(const origin of ['http://localhost:9000','https://unlisted.example','https://www.trinord.in.example']){
    const result=await fetch(url,{method:'POST',headers:{Origin:origin}})
    assert.equal(result.status,403)
    assert.equal(result.headers.get('access-control-allow-origin'),null)
  }
})
