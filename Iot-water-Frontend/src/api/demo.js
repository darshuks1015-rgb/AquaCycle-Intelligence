const start = Date.now()
function readings() {
  const tick = Math.floor((Date.now()-start)/10000)
  return Array.from({length:60}, (_,index)=>{
    const i = tick + index - 59
    const time = new Date(start + i*10000).toISOString()
    return {_id:String(i),createdAt:time,updatedAt:time,temperature:+(26+Math.sin(i/6)).toFixed(1),
      humidity:65+Math.round(4*Math.cos(i/8)),tds:250+Math.round(12*Math.sin(i/9)),ph:+(7.2+.15*Math.cos(i/5)).toFixed(2)}
  })
}
export default async function demoAdapter(config) {
  const rows = readings()
  const latest = config.url === "/sensor/latest"
  if (!latest && config.url !== "/sensor/history") {
    const message = "AI and alerts are unavailable in this simulated demo."
    throw Object.assign(new Error(message), {response:{status:503,data:{message}}})
  }
  return {config,status:200,statusText:"OK",headers:{},data:{success:true,count:latest?1:rows.length,data:latest?rows.at(-1):rows}}
}
