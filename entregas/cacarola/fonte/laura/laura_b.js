const { chromium } = require('playwright-core');
const F='file://'+process.cwd()+'/Proposta_Cacarola_Laura.html';
const vis=(p,sel)=>p.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null&&getComputedStyle(e).display!=='none').map(e=>e.innerText.replace(/\s+/g,' ').trim()),sel);
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
 for(const mode of ['semJS','comJS','comJS-sem-has']){
  const ctx=await b.newContext({viewport:{width:390,height:664},deviceScaleFactor:2,isMobile:true,hasTouch:true,javaScriptEnabled:mode!=='semJS'});
  if(mode==='comJS-sem-has')await ctx.addInitScript(()=>{const o=CSS.supports.bind(CSS);CSS.supports=function(a,b){if(String(a).includes(':has'))return false;return b===undefined?o(a):o(a,b)}});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(F);await p.waitForTimeout(500);
  for(let k=0;k<10;k++){await p.click('.slide:nth-child('+(k+1)+') .nav.next');await p.waitForTimeout(mode==='semJS'?150:650)}
  const at=await p.evaluate(()=>{const d=document.getElementById('deck');return document.querySelectorAll('.slide')[Math.round(d.scrollLeft/d.clientWidth)].id});
  const r0=await vis(p,'#resumo .tot');
  await p.click('label[for],label.pk.row:nth-child(2)').catch(()=>{});
  await p.click('#escolha label.pk.row:nth-of-type(2)');await p.click('#escolha .pick2 label.pk:nth-child(2)');
  const r1=[await vis(p,'#resumo .tot'),await vis(p,'#resumo .s-opt,#resumo .s-op,#resumo .s-noop')];
  await p.click('#escolha label.tg');
  const r2=[await vis(p,'#resumo .tot'),await vis(p,'#resumo .s-opt,#resumo .s-op,#resumo .s-noop')];
  const wa=await p.evaluate(()=>[...document.querySelectorAll('#resumo .wa-btn')].filter(e=>getComputedStyle(e).display!=='none').map(x=>decodeURIComponent(x.href.split('text=')[1]||'')));
  await p.click('#escolha label.pk.row:nth-of-type(1)');await p.click('#escolha .pick2 label.pk:nth-child(1)');
  const r3=await vis(p,'#resumo .tot');
  console.log(`\n[${mode}] após 10 toques:`,at,'| sem escolha:',r0,'\n cozinha+quinzenal:',JSON.stringify(r1),'\n +personal shopper:',JSON.stringify(r2),'\n WhatsApp:',JSON.stringify(wa),'\n residência+semanal+PS:',r3,'| erros:',errs);
  if(mode==='comJS'){await p.waitForTimeout(3000);console.log(' revelados:',await p.evaluate(()=>[...document.querySelectorAll('.slide')].map(s=>s.classList.contains('in')?1:0).join('')),'| escondidos no slide atual:',await p.evaluate(()=>{const d=document.getElementById('deck'),s=document.querySelectorAll('.slide')[Math.round(d.scrollLeft/d.clientWidth)];return [...s.querySelectorAll('.rv')].filter(e=>getComputedStyle(e).opacity<0.99).length}))}
 }
 await b.close()})();
