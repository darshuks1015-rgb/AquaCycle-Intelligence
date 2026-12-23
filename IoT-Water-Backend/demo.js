const express = require('express')
const path = require('node:path')
const app = express()
const dist = path.resolve(__dirname, '../Iot-water-Frontend/dist')
const start = Date.now()
function readings() {
  const tick = Math.floor((Date.now()-start)/10000)
  return Array.from({length:60}, (_,index)=>{
    const i = tick + index - 59
    const time = new Date(start + i*10000)
    return {_id:String(i),createdAt:time,updatedAt:time,temperature:+(26+Math.sin(i/6)).toFixed(1),
      humidity:65+Math.round(4*Math.cos(i/8)),tds:250+Math.round(12*Math.sin(i/9)),ph:+(7.2+.15*Math.cos(i/5)).toFixed(2)}
  })
}
app.get('/healthz',(_,res)=>res.send('OK'))
app.get('/api/sensor/latest',(_,res)=>res.json({success:true,data:readings().at(-1)}))
app.get('/api/sensor/history',(_,res)=>res.json({success:true,count:60,data:readings()}))
app.use('/api',(_,res)=>res.status(503).json({success:false,message:'Read-only demo. AI, device writes and alerts are disabled.'}))
app.use(express.static(dist,{index:false}))
const html = require('node:fs').readFileSync(path.join(dist,'index.html'),'utf8').replace('<body>', '<body><div style="position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#083344;color:white;text-align:center;font:13px/22px sans-serif;pointer-events:none">Demo · Simulated readings · AI and alerts offline</div>')
app.get(/.*/,(_,res)=>res.send(html))
app.listen(process.env.PORT || 5000,'0.0.0.0')
