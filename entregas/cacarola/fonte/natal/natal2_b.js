const { chromium } = require('playwright-core');
const F='file://'+process.cwd()+'/Ceia_Natal_Cacarola_YellowCake.html';
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
for(const js of [false,true]){const p=await (await b.newContext({viewport:{width:390,height:664},deviceScaleFactor:2,isMobile:true,hasTouch:true,javaScriptEnabled:js})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(F);await p.waitForTimeout(500);
const go=async id=>{await p.evaluate(id=>{const d=document.getElementById('deck');d.style.scrollBehavior='auto';d.scrollLeft=document.getElementById(id).offsetLeft},id);await p.waitForTimeout(900)};
if(!js){console.log('semJS: slides',await p.evaluate(()=>document.querySelectorAll('.slide').length),'| link pedido:',await p.evaluate(()=>getComputedStyle(document.getElementById('send')).display),errs);continue}
await go('carnes');await p.click('.step[data-id="peru"] .st-p');
await go('acomp');await p.click('.step[data-id="arroz"] .st-p');await p.click('.step[data-id="arroz"] .st-p');
await go('doce-morango');await p.click('.step[data-id="morango"] .st-p');
await go('combos');await p.click('.step[data-id="combo3"] .st-p');
console.log('chip:',await p.evaluate(()=>document.getElementById('cartchip').innerText));
await p.click('#cartchip');await p.waitForTimeout(1200);
console.log('slide após chip:',await p.evaluate(()=>{const d=document.getElementById('deck');return document.querySelectorAll('.slide')[Math.round(d.scrollLeft/d.clientWidth)].id}));
await p.fill('#nome','Ana');
console.log(await p.evaluate(()=>[document.getElementById('tt').textContent,document.getElementById('ts').textContent,decodeURIComponent(document.getElementById('send').href.split('text=')[1])]),errs);
await p.waitForTimeout(3500);console.log('escondidos no slide atual:',await p.evaluate(()=>{const d=document.getElementById('deck'),s=document.querySelectorAll('.slide')[Math.round(d.scrollLeft/d.clientWidth)];return [...s.querySelectorAll('.rv')].filter(e=>getComputedStyle(e).opacity<0.99).length}));
}
await b.close()})();
