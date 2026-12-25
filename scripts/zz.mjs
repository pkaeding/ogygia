import { chromium } from '@playwright/test';
const S=process.env.OUT,[width,height]=(process.env.SIZE??'1280x800').split('x').map(Number);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});p.on('pageerror',e=>console.log(String(e.stack).slice(0,500)));
const steps=JSON.parse(process.env.STEPS);let cur='';
await p.goto(`http://localhost:4561/?q=${process.env.Q??'low'}#/place/lalibela/${steps[0][0]}`);
const ready=()=>p.waitForFunction(()=>window.__ogygia?.ready&&window.__ogygia.theatre.frames>2&&(window.__ogygia.theatre.stage?.settled??true),null,{timeout:90000});await ready();
let n=0;for(const [stop,toy,v,...more] of steps){ if(stop!==cur){await p.evaluate(h=>{location.hash=h},`#/place/lalibela/${stop}`);await p.waitForFunction(s=>window.__ogygia.stage?.stop===s,stop,{timeout:90000});await ready();cur=stop;}
 if(!process.env.WORDS)await p.evaluate(()=>{document.body.classList.add('bare');const s=window.__ogygia.stage;s.rig.aside=false;s.rig.resize();});
 if(toy){const r=await p.evaluate(([t,v])=>{const e=document.querySelector(`[data-toy="${t}"]`);if(!e)return 'none '+[...document.querySelectorAll('[data-toy]')].map(x=>x.dataset.toy);if(typeof v==='number'&&e.type==='range'){e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));}else for(let i=0;i<(v||1);i++)e.click();return e.closest('.toy')?.innerText},[toy,v??null]);console.log(n,toy,v,'|',r?.replace(/\n/g,' / '));}
 await p.waitForTimeout(+(process.env.WAIT??900));await ready();const i=await p.evaluate(()=>{const s=window.__ogygia,r=s.theatre.renderer?.info.render;const c=s.stage.rig.camera.position;return [r?.triangles,r?.calls,c.x.toFixed(1),c.y.toFixed(1),c.z.toFixed(1)].join(' ')});console.log(n,stop,i);await p.screenshot({path:`${S}/${String(n).padStart(2,'0')}.png`});n++;}
await b.close();
