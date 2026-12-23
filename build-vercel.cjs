const live = Boolean(process.env.MONGODB_URI && process.env.GEMINI_API_KEY);
const args = ['run','build','--prefix','Iot-water-Frontend'];
if (!live) args.push('--','--mode','demo');
console.log(live ? 'Building live dashboard' : 'Building simulated demo');
require('node:child_process').execFileSync('npm',args,{stdio:'inherit'});
