const { chromium } = require('playwright-core');
const F='file://'+process.cwd()+'/Ceia_Natal_Cacarola_YellowCake.html';
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
for(const js of [false,true]){const p=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,javaScriptEnabled:js})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(600);
const r=await p.evaluate(()=>[document.documentElement.scrollWidth,[...document.querySelectorAll('.rv')].filter(e=>getComputedStyle(e).opacity<0.99).length]);
console.log('js',js,'scrollW/hidden',r,errs);
if(js){
 await p.click('.step[data-id="peru"] .st-p');await p.click('.step[data-id="arroz"] .st-p');await p.click('.step[data-id="arroz"] .st-p');await p.click('.step[data-id="morango"] .st-p');await p.click('.step[data-id="combo3"] .st-p');
 await p.click('#openSheet');await p.fill('#nome','Ana');await p.click('input[value^="Envio"]+span');await p.waitForTimeout(300);
 console.log(await p.evaluate(()=>[document.getElementById('tt').textContent,document.getElementById('ts').textContent,decodeURIComponent(document.getElementById('send').href.split('text=')[1])]));
 await p.screenshot({path:'n_sheet.png'});
 await p.evaluate(()=>document.querySelector('[data-close]').click());
 await p.evaluate(()=>{window.scrollTo(0,document.body.scrollHeight)});await p.waitForTimeout(4000);
 console.log('hidden after idle',await p.evaluate(()=>[...document.querySelectorAll('.rv')].filter(e=>getComputedStyle(e).opacity<0.99).length));
 await p.evaluate(()=>document.querySelectorAll('.rv,.dessert').forEach(e=>e.classList.add('in')));await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(1500);
 await p.screenshot({path:'n_full.png',fullPage:true});
}}
await b.close()})();
