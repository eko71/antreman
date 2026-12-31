(async()=>{const P=window.Capacitor&&Capacitor.Plugins;if(!P)return;
async function steps(){try{const d=new Date();d.setHours(0,0,0,0);
const r=await P.Health.readSamples({dataType:'steps',startDate:d.toISOString(),endDate:new Date().toISOString(),limit:10000});
s.st[today]=Math.round(r.samples.reduce((t,x)=>t+x.value,0));save();if(hist.at(-1)[0]=='home')render()}catch(e){console.log(e)}}
async function remind(){const N=P.LocalNotifications;if((await N.requestPermissions()).display!='granted')return;
const old=await N.getPending();if(old.notifications.length)await N.cancel(old);
const list=[];for(let i=0;list.length<60;i++){const at=new Date();at.setDate(at.getDate()+i);at.setHours(18,0,0,0);
if(at>new Date()&&[1,2,4,5].includes(at.getDay())&&!s.x[iso(at)])list.push({id:list.length+1,title:'Hadi antrenmana! 💪',body:GAZ[list.length%GAZ.length],schedule:{at}})}
await N.schedule({notifications:list})}
try{await P.Health.requestAuthorization({read:['steps'],write:[]})}catch(e){console.log(e)}
await steps();await remind();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){steps();remind()}})})();
