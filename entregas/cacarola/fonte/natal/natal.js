// Ceia de Natal — Caçarola × Yellow Cake. Cardápio de vendas para celular, com pedido pelo WhatsApp.
const fs = require('fs');
const path = require('path');
const { fontFaces, logo, pot, RED, INK } = require('./common');

const CORAL = '#FF6974';
const GOLD = '#C9A24A';
const PF = (w, s = 'normal') => fs.readFileSync(path.join(__dirname, `node_modules/@fontsource/playfair-display/files/playfair-display-latin-${w}-${s}.woff2`)).toString('base64');
const playfair = [[400, 'normal'], [600, 'normal'], [400, 'italic']].map(([w, s]) => `@font-face{font-family:"Playfair Display";font-style:${s};font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${PF(w, s)}) format("woff2")}`).join('\n');
const IMG = (k) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, '../natal/img', k + '.jpg')).toString('base64');
const waIconPath = fs.readFileSync(__dirname + '/web.js', 'utf8').match(/<path fill="\$\{c\}" d="([^"]+)"/)[1];
const WA_NUM = '5511988550641';
const WHATS = '(11) 98855-0641';
const brl = (n) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

// ——— Cardápio (valores enviados pela Mariana em 08/12) ———
// Atenção: "o pavê vai ter uma alteração, o valor dele vai ser 210" — aplicado ao Pavê de morango cravejado (confirmar).
const MENU = [
  { id: 'carnes', nome: 'Carnes', marca: 'cacarola', itens: [
    { id: 'peru', n: 'Peru recheado', peso: '~4 kg', p: 450, d: 'O clássico da ceia: peru assado lentamente, dourado por fora e suculento por dentro, com recheio especial e aroma de ervas.' },
    { id: 'tender', n: 'Tender glaceado', peso: '~2,5 kg', p: 380, d: 'Tender assado com glaçado brilhante e agridoce, perfumado e irresistível no centro da mesa.' },
    { id: 'lombo', n: 'Lombo suíno recheado', peso: '~3 kg', p: 410, d: 'Lombo macio e suculento, recheado e assado até dourar, com sabor marcante e caseiro.' },
  ] },
  { id: 'quentes', nome: 'Pratos quentes', marca: 'cacarola', itens: [
    { id: 'fricasse', n: 'Fricassê de frango', p: 150, d: 'Frango desfiado em creme aveludado, gratinado por cima: puro conforto em forma de travessa.' },
    { id: 'lasanha', n: 'Lasanha natalina de pernil', p: 180, d: 'Camadas de massa com pernil desfiado e molho encorpado, gratinadas: a lasanha que vira tradição.' },
    { id: 'maminha', n: 'Maminha ao molho madeira', peso: '~2,5 kg', p: 480, d: 'Maminha macia, fatiada e servida com molho madeira encorpado e brilhante.' },
  ] },
  { id: 'acomp', nome: 'Acompanhamentos', marca: 'cacarola', kg: true, nota: 'Valores por quilo.', itens: [
    { id: 'arroz', n: 'Arroz natalino', p: 130, d: 'Arroz soltinho e festivo, colorido e perfumado, para acompanhar todas as carnes.' },
    { id: 'salpicao', n: 'Salpicão de frango', p: 140, d: 'Frango desfiado com legumes e maionese cremosa: fresco, leve e crocante.' },
    { id: 'maionese', n: 'Maionese de batata tradicional', nh: '<span class="nb">Maionese de</span> batata tradicional', obs: 'sem bacon', p: 110, d: 'Batatas macias envolvidas em maionese cremosa, do jeitinho tradicional.' },
  ] },
  { id: 'farofa', nome: 'Farofa', marca: 'cacarola', kg: true, nota: 'Valor por quilo.', itens: [
    { id: 'farofa', n: 'Farofa vegana de castanhas', p: 100, d: 'Farofa dourada com castanhas tostadas, crocante e 100% vegetal.' },
  ] },
  { id: 'tortas', nome: 'Tortas salgadas', marca: 'cacarola', itens: [
    { id: 'tfrango', n: 'Torta de frango com requeijão', p: 135, d: 'Massa dourada e recheio generoso de frango cremoso com requeijão.' },
    { id: 'tespinafre', n: 'Torta de espinafre com ricota e nozes', p: 145, d: 'Recheio leve de espinafre e ricota, com o toque crocante das nozes.' },
    { id: 'tperu', n: 'Torta de peru com cream cheese', p: 155, d: 'O sabor do Natal em forma de torta: peru desfiado com cream cheese sobre massa dourada.' },
    { id: 'quiche', n: 'Quiche de alho-poró e queijo', p: 125, d: 'Massa crocante e recheio cremoso de alho-poró e queijo, delicado e aromático.' },
  ] },
  { id: 'doces', nome: 'Sobremesas', marca: 'yellow', itens: [
    { id: 'manjar', n: 'Manjar de coco com calda de ameixa', p: 110, img: 'manjar', d: 'A delicadeza do tradicional manjar de coco, com textura cremosa e aveludada, finalizado com uma irresistível calda de ameixas. Um clássico que traz o verdadeiro sabor das celebrações de Natal.' },
    { id: 'limao', n: 'Travessa de torta de limão', p: 110, img: 'limao', d: 'Uma combinação deliciosa de cremosidade e frescor! Creme suave de limão, com aquele equilíbrio perfeito entre o doce e o cítrico, coberto com merengue tostado: um toque especial em uma sobremesa leve e irresistível.' },
    { id: 'banoffee', n: 'Travessa de banoffee', p: 110, img: 'banoffee', d: 'Uma combinação simplesmente apaixonante de banana, doce de leite cremoso e chantilly, sobre uma deliciosa base crocante. Uma sobremesa que conquista a cada colherada!' },
    { id: 'nozes', n: 'Pavê crocante de nozes', p: 170, img: 'nozes', d: 'Sofisticação em cada camada! Um delicioso pavê com creme aveludado de doce de leite e o sabor irresistível das nozes caramelizadas, numa combinação de texturas com um toque clássico e elegante que combina perfeitamente com o Natal.' },
    { id: 'kinder', n: 'Pavê Kinder Bueno', p: 190, img: 'kinder', d: 'Uma tentação para os amantes de chocolate! Camadas de cremosidade com o irresistível sabor de chocolate e avelã, inspiradas no famoso Kinder Bueno. Uma sobremesa marcante e cheia de sabor.' },
    { id: 'morango', n: 'Pavê de morango cravejado', nh: '<span class="nb">Pavê de</span> morango cravejado', p: 210, img: 'morango', d: 'Uma sobremesa linda e deliciosa, inspirada na tendência dos morangos cravejados! Camadas de creme aveludado de baunilha e chocolate branco, biscoitos champagne e morangos frescos, finalizadas com cobertura crocante de chocolate branco, pedaços de caramelo e morangos cravejados: uma verdadeira estrela da mesa de Natal!' },
  ] },
];
const COMBOS = [
  { id: 'combo1', n: 'Combo 1', sym: '❤', p: 220, a: 'Torta de frango com requeijão', b: 'Travessa de torta de limão', sep: 135 + 110 },
  { id: 'combo2', n: 'Combo 2', sym: '✦', p: 240, a: 'Torta de peru com cream cheese', b: 'Manjar de coco com calda de ameixas', sep: 155 + 110 },
  { id: 'combo3', n: 'Combo 3', sym: '✶', p: 265, a: 'Quiche de alho-poró e queijo', b: 'Pavê crocante de nozes', sep: 125 + 170 },
];
const ALL = [...MENU.flatMap((s) => s.itens.map((i) => ({ ...i, kg: !!s.kg, sec: s.id }))), ...COMBOS.map((c) => ({ id: c.id, n: `${c.n}: ${c.a} + ${c.b}`, p: c.p, sec: 'combos' }))];

// ——— Ícones ———
const I = {
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  car: '<path d="M5 16V11.5L7 7h10l2 4.5V16"/><path d="M3.5 16h17v2.5h-17z"/><circle cx="7.5" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.5h4"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1"/><path d="M2.5 9h19M12 9v11.5M12 9c-1.5-3.5-6-4-6-1.5S10 9 12 9zM12 9c1.5-3.5 6-4 6-1.5S14 9 12 9z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
};
const ic = (k, c = RED, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const star = (c, s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path fill="${c}" d="M12 1.5l1.9 7.6 7.6 1.9-7.6 1.9L12 20.5l-1.9-7.6L2.5 11l7.6-1.9z"/></svg>`;
const wa = (c, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" style="color:${c}"><use href="#wa"/></svg>`;

// ——— Peças ———
const stepper = (it, kg) => `<div class="step" data-id="${it.id}" data-p="${it.p}" data-kg="${kg ? 1 : 0}" data-n="${it.n}${it.obs ? ` (${it.obs})` : ''}${it.peso ? ` (${it.peso})` : ''}">
  <button type="button" class="st-m" aria-label="Diminuir ${it.n}">−</button><output class="st-q" aria-live="polite">0</output><span class="st-u">${kg ? 'kg' : 'un.'}</span><button type="button" class="st-p" aria-label="Adicionar ${it.n}">+</button></div>`;
const salgado = (it, kg, i) => `<article class="item rv" style="--i:${i % 4}">
  <div class="it-top"><h4>${it.nh || it.n}</h4><b class="price">${brl(it.p)}${kg ? '<small>/kg</small>' : ''}</b></div>
  ${it.peso ? `<span class="peso">${it.peso}</span>` : ''}${it.obs ? `<span class="peso">${it.obs}</span>` : ''}
  <p>${it.d}</p>
  ${stepper(it, kg)}
</article>`;
const doce = (it, i) => `<article class="dessert rv" style="--i:${i % 2}">
  <div class="ds-img"><img src="${IMG(it.img)}" alt="${it.n}" decoding="async"><span class="ds-price">${brl(it.p)}</span></div>
  <div class="ds-body"><h4>${it.nh || it.n}</h4><p>${it.d}</p>${stepper(it, false)}</div>
</article>`;
const section = (s, k) => {
  if (s.marca === 'yellow') return `
<section class="sec yc" id="${s.id}">
  ${star('rgba(255,255,255,.5)', 12).replace('<svg', '<svg class="o o1"')}${star('rgba(255,255,255,.35)', 8).replace('<svg', '<svg class="o o2"')}
  <div class="wrap">
    <div class="yc-head rv"><span class="yc-mark">Yellow<br>Cake</span><span class="yc-by">sobremesas assinadas pela<br>Yellow Cake Confeitaria</span></div>
    <h3 class="sec-t rv">Sobremesas</h3>
    <div class="desserts">${s.itens.map(doce).join('')}</div>
  </div>
</section>`;
  return `
<section class="sec" id="${s.id}"><div class="wrap">
  <div class="kicker rv"><b>${String(k + 1).padStart(2, '0')}</b><span class="rule"></span><span>Caçarola Gastronomia</span></div>
  <h3 class="sec-t rv">${s.nome}</h3>
  ${s.nota ? `<p class="sec-note rv">${s.nota}</p>` : ''}
  <div class="items">${s.itens.map((it, i) => salgado(it, s.kg, i)).join('')}</div>
</div></section>`;
};

const WA_GENERIC = `https://wa.me/${WA_NUM}?text=` + encodeURIComponent('Olá! Vi o cardápio da Ceia de Natal Caçarola & Yellow Cake e gostaria de fazer uma encomenda.');

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="${RED}">
<meta name="color-scheme" content="light">
<meta name="format-detection" content="telephone=no">
<title>Ceia de Natal — Caçarola & Yellow Cake</title>
<meta name="description" content="Ceia de Natal Caçarola Gastronomia & Yellow Cake Confeitaria: carnes, pratos quentes, acompanhamentos, tortas e sobremesas. Pedidos até 20/12; entregas em 24/12.">
<link rel="icon" href="${pot.red}">
<style>
${fontFaces}
${playfair}
:root{--red:${RED};--coral:${CORAL};--gold:${GOLD};--ink:${INK};--body:#3A3230;--muted:#6F6562;--line:#EFE8E6;--blush:#FBF3F2;--cream:#FFF8F4;--g:clamp(20px,5.6vw,40px)}
*{box-sizing:border-box;margin:0;padding:0;hyphens:manual;-webkit-hyphens:manual}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;scroll-padding-top:64px}
body{font-family:"Advent Pro",system-ui,sans-serif;color:var(--ink);background:#fff;font-size:17px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow-x:hidden;font-feature-settings:"lnum","kern"}
em{font-style:normal;color:var(--red)}
.nb{white-space:nowrap}
.wrap{max-width:640px;margin:0 auto;padding:0 var(--g);position:relative}
.serif{font-family:"Playfair Display",Georgia,serif}

/* ——— capa ——— */
.hero{position:relative;min-height:100vh;min-height:100svh;color:#fff;overflow:hidden;display:flex;flex-direction:column;background:linear-gradient(160deg,var(--red) 0%,var(--red) 52%,var(--coral) 52.1%,var(--coral) 100%)}
.hero:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 60% at 50% 0%,rgba(255,255,255,.12),transparent 60%);pointer-events:none}
.snow{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.snow i{position:absolute;top:-10px;width:var(--s);height:var(--s);background:#fff;border-radius:50%;opacity:var(--o);animation:fall var(--t) linear var(--d) infinite}
@keyframes fall{to{transform:translate3d(var(--x),110vh,0)}}
.hero-in{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:max(36px,env(safe-area-inset-top)) var(--g) 28px}
.logos{display:flex;align-items:center;justify-content:center;gap:18px;margin-bottom:34px}
.logos img{width:min(36vw,170px)}
.logos .x{font-size:20px;font-weight:300;opacity:.9}
.yc-word{text-transform:uppercase;font-family:"Playfair Display",serif;font-weight:400;letter-spacing:.32em;text-align:center;line-height:1.05;font-size:clamp(17px,4.6vw,24px);padding-left:.32em}
.yc-word b{display:block;font-weight:600;font-size:1.32em;letter-spacing:.36em;padding-left:.04em}
.hero .eyebrow{font-size:12px;letter-spacing:.34em;text-transform:uppercase;font-weight:600;margin-bottom:12px;display:flex;align-items:center;gap:10px}
.hero h1{font-family:"Playfair Display",serif;font-weight:400;font-size:clamp(50px,15vw,92px);line-height:.98;letter-spacing:-.01em}
.hero h1 i{font-style:italic;display:block}
.hero .lead{font-size:clamp(18px,4.8vw,21px);margin-top:18px;max-width:22em;opacity:.97}
.hero .meta{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:26px}
.chip{display:inline-flex;align-items:center;gap:7px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;padding:8px 13px;border:1px solid rgba(255,255,255,.55);border-radius:999px;background:rgba(255,255,255,.1);backdrop-filter:blur(4px)}
.cta{display:inline-flex;align-items:center;gap:10px;margin-top:30px;background:#fff;color:var(--red);text-decoration:none;font-weight:600;font-size:13px;letter-spacing:.2em;text-transform:uppercase;padding:15px 26px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.15)}
.cue{position:relative;text-align:center;padding-bottom:max(20px,env(safe-area-inset-bottom));font-size:11px;letter-spacing:.28em;text-transform:uppercase;font-weight:500;opacity:.9}
.cue i{display:block;width:1px;height:26px;background:#fff;margin:8px auto 0;animation:cue 2.2s ease-in-out infinite;transform-origin:top}
@keyframes cue{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(0);transform-origin:bottom}}

/* ——— história ——— */
.story{padding:clamp(64px,14vw,110px) 0 20px;position:relative}
.kicker{display:flex;align-items:center;gap:10px;font-size:11px;letter-spacing:.26em;text-transform:uppercase;font-weight:600;margin-bottom:14px;color:var(--ink)}
.kicker b{color:var(--red)}.kicker .rule{width:24px;height:1px;background:var(--red)}
.story h2{font-family:"Playfair Display",serif;font-weight:400;font-size:clamp(29px,8.8vw,52px);line-height:1.08;margin-bottom:22px}
.story h2 em{font-style:italic;color:var(--coral)}
.story p{font-size:18.5px;line-height:1.6;color:var(--body);margin-bottom:16px}
.story p b{color:var(--ink);font-weight:600}
.story .sig3{margin-top:28px;border-top:1px solid var(--ink);padding-top:18px;display:grid;gap:6px}
.story .sig3 span{font-family:"Playfair Display",serif;font-style:italic;font-size:21px;line-height:1.3}
.story .sig3 span:nth-child(2){color:var(--red)}.story .sig3 span:nth-child(3){color:var(--coral)}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:30px}
.duo div{padding:16px 14px;color:#fff;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:120px}
.duo .d1{background:var(--red)}.duo .d2{background:var(--coral)}
.duo img{width:96px}.duo small{font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;opacity:.95}
.duo .yc-word{font-size:15px}

/* ——— faixa de informações ——— */
.facts{display:grid;grid-template-columns:1fr;gap:0;margin:40px 0 0;border-top:1px solid var(--line)}
.facts div{display:flex;align-items:center;gap:14px;padding:13px 0;border-bottom:1px solid var(--line)}
.facts .ico{flex:none;width:42px;height:42px;border-radius:50%;background:var(--blush);display:flex;align-items:center;justify-content:center}
.facts strong{display:block;font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;color:var(--red)}
.facts span{font-size:17.5px;font-weight:500;line-height:1.3}

/* ——— navegação por categoria ——— */
.catnav{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.94);backdrop-filter:saturate(1.4) blur(12px);-webkit-backdrop-filter:saturate(1.4) blur(12px);border-bottom:1px solid var(--line);margin-top:48px}
.catnav .wrap{display:flex;gap:8px;overflow-x:auto;padding-top:10px;padding-bottom:10px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.catnav .wrap::-webkit-scrollbar{display:none}
.catnav a{flex:none;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:var(--ink);text-decoration:none;padding:9px 14px;border:1px solid var(--line);border-radius:999px;white-space:nowrap;transition:background .25s,color .25s,border-color .25s}
.catnav a.on{background:var(--red);color:#fff;border-color:var(--red)}
.catnav a.yc-l.on{background:var(--coral);border-color:var(--coral)}

/* ——— seções do cardápio ——— */
.sec{padding:clamp(48px,11vw,80px) 0 8px;position:relative}
.sec-t{font-family:"Playfair Display",serif;font-weight:400;font-size:clamp(34px,9.6vw,50px);line-height:1.05;margin-bottom:8px}
.sec-note{font-size:15.5px;color:var(--muted);margin-bottom:6px}
.items{margin-top:14px;border-top:1px solid var(--ink)}
.item{padding:18px 0;border-bottom:1px solid var(--line)}
.it-top{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
.item h4{font-size:21px;font-weight:600;line-height:1.2}
.obs{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:var(--muted);white-space:nowrap}
.price{flex:none;font-size:24px;font-weight:400;color:var(--red);white-space:nowrap}
.price small{font-size:14px;color:var(--muted);margin-left:2px}
.peso{display:inline-block;margin-top:4px;font-size:11.5px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:var(--ink);border:1px solid var(--line);padding:2px 8px;border-radius:999px}
.item p{font-size:16.5px;line-height:1.5;color:var(--body);margin-top:8px}
.step{display:none;align-items:center;gap:0;margin-top:12px;width:max-content;border:1px solid rgba(227,29,38,.35);border-radius:999px;overflow:hidden}
.js .step{display:inline-flex}
.step button{width:44px;height:40px;border:0;background:#fff;color:var(--red);font-size:22px;line-height:1;cursor:pointer;-webkit-tap-highlight-color:transparent;font-family:inherit}
.step button:active{background:var(--blush)}
.st-q{min-width:30px;text-align:center;font-size:18px;font-weight:600}
.st-u{font-size:12px;color:var(--muted);margin-right:6px}
.step.has{background:var(--red);border-color:var(--red)}
.step.has button{background:var(--red);color:#fff}.step.has .st-q,.step.has .st-u{color:#fff}

/* ——— sobremesas (Yellow Cake) ——— */
.yc{background:var(--coral);color:#fff;margin-top:56px;padding-bottom:48px;overflow:hidden}
.yc .o{position:absolute}.yc .o1{top:44px;right:12%}.yc .o2{top:120px;left:8%}
.yc-head{display:flex;align-items:center;gap:16px;margin-bottom:18px}
.yc-mark{font-family:"Playfair Display",serif;font-size:15px;letter-spacing:.32em;text-transform:uppercase;line-height:1.15;border:1px solid rgba(255,255,255,.7);padding:10px 12px 10px 16px}
.yc-by{font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;line-height:1.5;opacity:.95}
.yc .sec-t{color:#fff;font-style:italic}
.desserts{display:grid;gap:18px;margin-top:16px}
.dessert{background:#fff;color:var(--ink);overflow:hidden;box-shadow:0 18px 40px rgba(120,20,30,.18)}
.ds-img{position:relative;aspect-ratio:3/2;overflow:hidden;background:#f3e6e2}
.ds-img img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.001);transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}
.anim .dessert:not(.in) .ds-img img{transform:scale(1.12)}
.ds-price{position:absolute;right:12px;bottom:12px;background:#fff;color:var(--coral);font-weight:600;font-size:20px;padding:6px 14px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.15)}
.ds-body{padding:18px 18px 18px}
.ds-body h4{font-family:"Playfair Display",serif;font-weight:400;font-size:clamp(20px,5.9vw,25px);line-height:1.15;margin-bottom:8px}
.ds-body p{font-size:16.5px;line-height:1.5;color:var(--body)}
.dessert .step{border-color:rgba(255,105,116,.5)}.dessert .step button{color:var(--coral)}
.dessert .step.has{background:var(--coral);border-color:var(--coral)}.dessert .step.has button{background:var(--coral);color:#fff}

/* ——— combos ——— */
.combos{display:grid;gap:12px;margin-top:16px}
.combo{position:relative;border:1px solid #E6DCD9;padding:18px 18px 16px;background:#fff;overflow:hidden}
.combo:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(var(--red) 50%,var(--coral) 50%)}
.cb-top{display:flex;justify-content:space-between;align-items:baseline}
.cb-n{font-size:12px;letter-spacing:.24em;text-transform:uppercase;font-weight:600;color:var(--red)}
.cb-p{font-size:30px;font-weight:400;color:var(--red)}
.cb-it{margin-top:8px;font-size:18px;line-height:1.35;font-weight:500}
.cb-it>span{display:block}
.cb-it>span+span{color:var(--coral)}
.cb-it>span+span:before{content:"+ ";color:var(--muted)}
.cb-save{display:inline-block;margin-top:10px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:var(--muted)}
.cb-save s{color:var(--muted)}
.rend{margin-top:22px;padding:16px 18px;background:var(--cream);border-left:2px solid var(--red);font-size:16.5px;line-height:1.5;color:var(--body)}
.rend b{color:var(--ink)}

/* ——— como funciona ——— */
.how{display:grid;gap:0;margin-top:16px;border-top:1px solid var(--ink)}
.how>div{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid var(--line)}
.how .ico{flex:none;width:42px;height:42px;border-radius:50%;background:var(--blush);display:flex;align-items:center;justify-content:center}
.how strong{display:block;font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;margin-bottom:4px}
.how p{font-size:16.5px;line-height:1.5;color:var(--body)}
.how p+p{margin-top:4px}

/* ——— rodapé ——— */
.foot{margin-top:64px;padding:64px var(--g) calc(120px + env(safe-area-inset-bottom));color:#fff;text-align:center;background:linear-gradient(200deg,var(--coral) 0%,var(--coral) 46%,var(--red) 46.1%,var(--red) 100%);position:relative;overflow:hidden}
.foot .logos{margin-bottom:26px}
.foot h3{font-family:"Playfair Display",serif;font-weight:400;font-style:italic;font-size:clamp(28px,8vw,40px);line-height:1.15;max-width:12em;margin:0 auto}
.foot p{margin-top:14px;font-size:17px;opacity:.95}
.wa-light{display:inline-flex;align-items:center;gap:12px;margin-top:26px;padding:12px 24px 12px 18px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.12);border-radius:999px;color:#fff;text-decoration:none;font-size:20px;font-weight:600}
.wa-light span{display:flex;flex-direction:column;align-items:flex-start;line-height:1.15}
.wa-light small{font-size:10px;letter-spacing:.22em;text-transform:uppercase;opacity:.9}

/* ——— barra e painel do pedido ——— */
.bar{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px var(--g) max(10px,env(safe-area-inset-bottom));background:rgba(255,255,255,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid var(--line);transform:translateY(110%);transition:transform .4s cubic-bezier(.2,.7,.2,1)}
.bar.show{transform:none}
.bar button{width:100%;max-width:600px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;border:0;background:var(--red);color:#fff;padding:13px 18px;border-radius:999px;font-family:inherit;font-size:17px;font-weight:600;cursor:pointer}
.bar .b-l{display:flex;align-items:center;gap:10px}
.bar .b-c{background:#fff;color:var(--red);border-radius:999px;min-width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;font-size:15px;padding:0 8px}
.bar .b-r{font-size:12px;letter-spacing:.18em;text-transform:uppercase}
.sheet{position:fixed;inset:0;z-index:50;display:none}
.sheet.open{display:block}
.sheet .bg{position:absolute;inset:0;background:rgba(28,23,23,.45);animation:fade .3s ease}
.sheet .pn{position:absolute;left:0;right:0;bottom:0;max-height:92vh;max-height:92svh;background:#fff;border-radius:18px 18px 0 0;display:flex;flex-direction:column;animation:up .38s cubic-bezier(.2,.7,.2,1);max-width:640px;margin:0 auto}
@keyframes up{from{transform:translateY(100%)}to{transform:none}}@keyframes fade{from{opacity:0}}
.pn-h{display:flex;justify-content:space-between;align-items:center;padding:18px var(--g) 12px;border-bottom:1px solid var(--line)}
.pn-h h3{font-family:"Playfair Display",serif;font-weight:400;font-size:26px}
.pn-x{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:20px;cursor:pointer;color:var(--ink)}
.pn-b{overflow-y:auto;padding:6px var(--g) 16px;-webkit-overflow-scrolling:touch}
.ln{display:grid;grid-template-columns:1fr auto;gap:10px;padding:11px 0;border-bottom:1px solid var(--line);font-size:16px}
.ln small{display:block;color:var(--muted);font-size:13.5px}
.ln b{font-weight:600;white-space:nowrap}
.tot{margin-top:14px;background:var(--red);color:#fff;padding:16px 18px}
.tot .r{display:flex;justify-content:space-between;align-items:baseline}
.tot .r+.r{margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,.3);font-size:16px}
.tot .big{font-size:34px;font-weight:300}
.tot small{font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;opacity:.9}
.opts{margin-top:16px}
.opts legend{font-size:11px;letter-spacing:.22em;text-transform:uppercase;font-weight:600;color:var(--red);margin-bottom:8px}
.opts fieldset{border:0;margin-bottom:14px}
.rad{display:flex;gap:8px;flex-wrap:wrap}
.rad label{flex:1 1 140px;position:relative;cursor:pointer}
.rad input{position:absolute;opacity:0}
.rad span{display:block;border:1px solid #E3D8D5;padding:10px 12px;font-size:15.5px;font-weight:500;line-height:1.3}
.rad span small{display:block;font-size:12.5px;color:var(--muted);font-weight:400}
.rad input:checked+span{border-color:var(--red);background:var(--blush)}
.rad input:focus-visible+span{outline:2px solid var(--red);outline-offset:2px}
.opts input[type=text],.opts textarea{width:100%;border:1px solid #E3D8D5;padding:11px 12px;font:inherit;font-size:16px;color:var(--ink);background:#fff;border-radius:0}
.opts textarea{min-height:70px;resize:vertical}
.pn-f{padding:12px var(--g) max(14px,env(safe-area-inset-bottom));border-top:1px solid var(--line)}
.send{width:100%;display:flex;align-items:center;justify-content:center;gap:12px;border:0;background:var(--red);color:#fff;padding:14px 18px;border-radius:999px;font-family:inherit;font-size:17px;font-weight:600;cursor:pointer;text-decoration:none}
.send[aria-disabled=true]{opacity:.45;pointer-events:none}
.fine{font-size:13px;color:var(--muted);text-align:center;margin-top:8px;line-height:1.4}
.nojs-cta{display:flex;margin-top:20px}
.js .nojs-cta{display:none}

/* ——— animação (só esconde se o JavaScript confirmou) ——— */
.anim .rv{opacity:0;transform:translateY(18px);transition:opacity .9s cubic-bezier(.2,.7,.2,1) calc(var(--i,0)*80ms),transform .9s cubic-bezier(.2,.7,.2,1) calc(var(--i,0)*80ms)}
.anim .rv.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.anim .rv{opacity:1!important;transform:none!important;transition:none!important}.snow{display:none}.cue i{animation:none}html{scroll-behavior:auto}}
@media (max-width:340px){.item h4{font-size:18.5px}.price{font-size:21px}.cb-save{letter-spacing:.03em;font-size:11px}.foot h3{font-size:25px;max-width:none}.sec-t{font-size:30px}}
@media (min-width:760px){.desserts{grid-template-columns:1fr 1fr}.duo div{min-height:150px}}
@media print{.bar,.sheet,.catnav,.snow{display:none}.anim .rv{opacity:1!important;transform:none!important}}
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="wa" viewBox="0 0 24 24"><path fill="currentColor" d="${waIconPath}"/></symbol></svg>

<header class="hero" id="topo">
  <div class="snow" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => { const r = (n) => ((Math.sin(i * 97.13 + n * 13.7) + 1) / 2); return `<i style="left:${(r(1) * 100).toFixed(1)}%;--s:${(2 + r(2) * 4).toFixed(1)}px;--o:${(0.35 + r(3) * 0.5).toFixed(2)};--t:${(9 + r(4) * 10).toFixed(1)}s;--d:${(-r(5) * 18).toFixed(1)}s;--x:${((r(6) - 0.5) * 80).toFixed(0)}px"></i>`; }).join('')}</div>
  <div class="hero-in">
    <div class="logos rv" style="--i:0"><img src="${logo.white}" alt="Caçarola Personal Chef"><span class="x">&amp;</span><span class="yc-word" role="img" aria-label="Yellow Cake">Yellow<b>Cake</b></span></div>
    <div class="eyebrow rv" style="--i:1">${star('#fff', 10)} Uma collab especial ${star('#fff', 10)}</div>
    <h1 class="rv" style="--i:2">Ceia <i>de Natal</i></h1>
    <p class="lead rv" style="--i:3">Para deixar o seu Natal ainda mais saboroso.</p>
    <div class="meta rv" style="--i:4"><span class="chip">${ic('cal', '#fff', 15)} Pedidos até 20/12</span><span class="chip">${ic('gift', '#fff', 15)} Entrega em 24/12</span></div>
    <a class="cta rv" style="--i:5" href="#carnes">Ver o cardápio <span aria-hidden="true">↓</span></a>
  </div>
  <div class="cue" aria-hidden="true">Role para descobrir<i></i></div>
</header>

<main>
<section class="story"><div class="wrap">
  <div class="kicker rv"><b>${star(RED, 11)}</b><span class="rule"></span><span>Nossa história</span></div>
  <h2 class="rv">Um Natal,<br>duas histórias<br>e <em>o mesmo amor<br>pela gastronomia.</em></h2>
  <p class="rv">Depois de <b>mais de 15 anos de amizade</b>, encontros, experiências e caminhos que nos levaram a cidades diferentes, chegou a hora de unir novamente nossos talentos em um projeto muito especial.</p>
  <p class="rv">A <b>Yellow Cake Confeitaria</b> e a <b>Caçarola Gastronomia</b> se encontram para preparar uma ceia de Natal completa, com entradas, pratos quentes e sobremesas, tudo feito artesanalmente, com ingredientes selecionados, cuidado em cada detalhe e muito amor pelo que fazemos.</p>
  <p class="rv">Nosso desejo é levar até a sua mesa mais do que uma refeição: queremos proporcionar tranquilidade, sabor e a alegria de aproveitar o que realmente importa nesta época tão especial: <em>estar perto de quem amamos.</em></p>
  <p class="rv">Deixe os preparativos com a gente e reserve seu tempo para viver a magia do Natal.</p>
  <div class="sig3 rv"><span>Mais tempo para estar junto.</span><span>Mais sabor para celebrar.</span><span>Mais carinho em cada detalhe.</span></div>
  <div class="duo rv"><div class="d1"><img src="${logo.white}" alt="Caçarola Personal Chef"><small>Pratos salgados</small></div><div class="d2"><span class="yc-word" role="img" aria-label="Yellow Cake">Yellow<b>Cake</b></span><small>Sobremesas</small></div></div>
  <div class="facts">
    <div class="rv"><span class="ico">${ic('cal')}</span><span><strong>Encomendas</strong>Até 20/12, às 12h, ou enquanto houver disponibilidade</span></div>
    <div class="rv"><span class="ico">${ic('gift')}</span><span><strong>Entregas</strong>Em 24/12, até as 14h</span></div>
    <div class="rv"><span class="ico">${ic('users')}</span><span><strong>Rendimento</strong>Doces e salgados servem de 10 a 12 pessoas</span></div>
  </div>
</div></section>

<nav class="catnav" aria-label="Categorias do cardápio"><div class="wrap">
  ${MENU.map((s) => `<a href="#${s.id}" class="${s.marca === 'yellow' ? 'yc-l' : ''}">${s.nome}</a>`).join('')}<a href="#combos">Combos</a><a href="#como">Como funciona</a>
</div></nav>

${MENU.map(section).join('\n')}

<section class="sec" id="combos"><div class="wrap">
  <div class="kicker rv"><b>${star(RED, 11)}</b><span class="rule"></span><span>Caçarola &amp; Yellow Cake</span></div>
  <h3 class="sec-t rv">Combos especiais de Natal</h3>
  <p class="sec-note rv">Combinações para deixar sua ceia ainda mais completa, com condições especiais.</p>
  <div class="combos">
    ${COMBOS.map((c, i) => `<article class="combo rv" style="--i:${i}">
      <div class="cb-top"><span class="cb-n">${c.sym} ${c.n}</span><b class="cb-p">${brl(c.p)}</b></div>
      <div class="cb-it"><span>${c.a}</span><span>${c.b}</span></div>
      <span class="cb-save">Separados: <s>${brl(c.sep)}</s> · economia de ${brl(c.sep - c.p)}</span>
      ${stepper({ id: c.id, n: `${c.n}: ${c.a} + ${c.b}`, p: c.p }, false)}
    </article>`).join('')}
  </div>
  <p class="rend rv"><b>Rendimento:</b> todas as preparações doces e salgadas, inclusive as dos combos, servem de 10 a 12 pessoas. Os acompanhamentos (arroz, salpicão, maionese e farofa) são vendidos por quilo.</p>
</div></section>

<section class="sec" id="como"><div class="wrap">
  <div class="kicker rv"><b>${star(RED, 11)}</b><span class="rule"></span><span>Encomendas, pagamento e entrega</span></div>
  <h3 class="sec-t rv">Como pedir</h3>
  <div class="how">
    <div class="rv"><span class="ico">${ic('clock')}</span><div><strong>Encomendas</strong><p>Pedidos até <b>20/12, às 12h</b>, ou enquanto houver disponibilidade.</p></div></div>
    <div class="rv"><span class="ico">${ic('card')}</span><div><strong>Pagamento</strong><p>50% de sinal no ato do pedido e os 50% restantes na data da entrega.</p><p>Pix, cartão de crédito ou débito. Pagamentos com cartão têm acréscimo da taxa da operadora.</p></div></div>
    <div class="rv"><span class="ico">${ic('car')}</span><div><strong>Entregas · 24/12</strong><p>Entregas até as 14h.</p></div></div>
    <div class="rv"><span class="ico">${ic('pin')}</span><div><strong>Retirada ou envio</strong><p>Retirada no Bacacheri ou envio por Uber Flash, solicitado e pago pelo cliente.</p></div></div>
  </div>
  <a class="send nojs-cta" href="${WA_GENERIC}" target="_blank" rel="noopener">${wa('#fff')} Fazer meu pedido pelo WhatsApp</a>
</div></section>
</main>

<footer class="foot">
  <div class="logos"><img src="${logo.white}" alt="Caçarola Personal Chef"><span class="x">&amp;</span><span class="yc-word" role="img" aria-label="Yellow Cake">Yellow<b>Cake</b></span></div>
  <h3>Garanta sua encomenda com antecedência e celebre o Natal com muito sabor!</h3>
  <p>Caçarola Gastronomia &amp; Yellow Cake Confeitaria</p>
  <a class="wa-light" href="${WA_GENERIC}" target="_blank" rel="noopener">${wa('#fff')}<span><small>Encomendas pelo WhatsApp</small>${WHATS}</span></a>
</footer>

<div class="bar" id="bar"><button type="button" id="openSheet"><span class="b-l"><span class="b-c" id="bc">0</span><span id="bt">R$ 0</span></span><span class="b-r">Ver pedido →</span></button></div>
<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetT">
  <div class="bg" data-close></div>
  <div class="pn">
    <div class="pn-h"><h3 id="sheetT">Seu pedido</h3><button type="button" class="pn-x" data-close aria-label="Fechar">×</button></div>
    <div class="pn-b">
      <div id="lines"></div>
      <div class="tot"><div class="r"><small>Total</small><span class="big" id="tt">R$ 0</span></div><div class="r"><span>Sinal (50%) no pedido</span><b id="ts">R$ 0</b></div></div>
      <div class="opts">
        <fieldset><legend>Retirada ou envio · 24/12, até 14h</legend><div class="rad">
          <label><input type="radio" name="ent" value="Retirada no Bacacheri" checked><span>Retirada<small>No Bacacheri</small></span></label>
          <label><input type="radio" name="ent" value="Envio por Uber Flash (solicitado e pago pelo cliente)"><span>Uber Flash<small>Solicitado e pago por você</small></span></label>
        </div></fieldset>
        <fieldset><legend>Pagamento</legend><div class="rad">
          <label><input type="radio" name="pag" value="Pix" checked><span>Pix</span></label>
          <label><input type="radio" name="pag" value="Cartão de crédito ou débito (com taxa da operadora)"><span>Cartão<small>+ taxa da operadora</small></span></label>
        </div></fieldset>
        <fieldset><legend>Seu nome</legend><input type="text" id="nome" autocomplete="name" placeholder="Como devemos chamar você?"></fieldset>
        <fieldset><legend>Observações</legend><textarea id="obsx" placeholder="Opcional: restrições, endereço para o Uber Flash etc."></textarea></fieldset>
      </div>
    </div>
    <div class="pn-f"><a class="send" id="send" href="${WA_GENERIC}" target="_blank" rel="noopener" aria-disabled="true">${wa('#fff')} Enviar pedido pelo WhatsApp</a><p class="fine">Pedidos até 20/12, às 12h · sinal de 50% no ato do pedido</p></div>
  </div>
</div>

<script>
(function(){
  var d=document.documentElement;d.classList.add('js');
  var fmt=function(n){return 'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
  var qty={},steps=[].slice.call(document.querySelectorAll('.step'));
  var bar=document.getElementById('bar'),sheet=document.getElementById('sheet'),send=document.getElementById('send');
  function info(id){for(var i=0;i<steps.length;i++)if(steps[i].dataset.id===id)return steps[i].dataset;}
  function render(){
    var tot=0,n=0,html='',lines=[];
    steps.forEach(function(s){var q=qty[s.dataset.id]||0;s.querySelector('.st-q').textContent=q;s.classList.toggle('has',q>0)});
    Object.keys(qty).forEach(function(id){var q=qty[id];if(!q)return;var x=info(id),p=+x.p,kg=x.kg==='1',v=p*q;tot+=v;n+=1;
      var qs=kg?(q+' kg'):(q+' un.');
      html+='<div class="ln"><span>'+x.n+'<small>'+qs+' × '+fmt(p)+(kg?'/kg':'')+'</small></span><b>'+fmt(v)+'</b></div>';lines.push('• '+qs+' — '+x.n+': '+fmt(v))});
    document.getElementById('bc').textContent=n;document.getElementById('bt').textContent=fmt(tot);
    document.getElementById('lines').innerHTML=html||'<p class="fine" style="padding:18px 0">Seu pedido está vazio.</p>';
    document.getElementById('tt').textContent=fmt(tot);document.getElementById('ts').textContent=fmt(tot/2);
    bar.classList.toggle('show',n>0);
    var ent=document.querySelector('input[name=ent]:checked').value,pag=document.querySelector('input[name=pag]:checked').value,nome=document.getElementById('nome').value.trim(),obs=document.getElementById('obsx').value.trim();
    var msg='Olá! Quero encomendar da Ceia de Natal Caçarola & Yellow Cake 🎄'+(nome?'\\nNome: '+nome:'')+'\\n\\n'+lines.join('\\n')+'\\n\\nTotal: '+fmt(tot)+'\\nSinal (50%): '+fmt(tot/2)+'\\nEntrega (24/12, até 14h): '+ent+'\\nPagamento: '+pag+(obs?'\\nObservações: '+obs:'');
    send.href='https://wa.me/${WA_NUM}?text='+encodeURIComponent(msg);send.setAttribute('aria-disabled',n?'false':'true');
  }
  steps.forEach(function(s){
    s.querySelector('.st-p').addEventListener('click',function(){qty[s.dataset.id]=(qty[s.dataset.id]||0)+1;render()});
    s.querySelector('.st-m').addEventListener('click',function(){qty[s.dataset.id]=Math.max(0,(qty[s.dataset.id]||0)-1);render()});
  });
  document.getElementById('openSheet').addEventListener('click',function(){sheet.classList.add('open');document.body.style.overflow='hidden'});
  [].forEach.call(sheet.querySelectorAll('[data-close]'),function(b){b.addEventListener('click',function(){sheet.classList.remove('open');document.body.style.overflow=''})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet.classList.contains('open')){sheet.classList.remove('open');document.body.style.overflow=''}});
  [].forEach.call(sheet.querySelectorAll('input,textarea'),function(i){i.addEventListener('input',render);i.addEventListener('change',render)});
  render();
  // Categoria ativa na barra de navegação
  try{
    var links=[].slice.call(document.querySelectorAll('.catnav a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
    var on=function(){var y=window.innerHeight*0.3,cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<y)cur=i});links.forEach(function(a,i){var x=i===cur;if(x!==a.classList.contains('on')){a.classList.toggle('on',x);if(x)a.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}})};
    window.addEventListener('scroll',on,{passive:true});on();
  }catch(e){}
  // Animação de entrada — à prova de falhas
  try{
    if(!('IntersectionObserver' in window))return;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var els=document.querySelectorAll('.rv,.dessert');
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
    var vh=window.innerHeight||800;[].forEach.call(els,function(e){if(e.getBoundingClientRect().top<vh)e.classList.add('in');io.observe(e)});
    d.classList.add('anim');
    var all=function(){[].forEach.call(els,function(e){e.classList.add('in')})},t=setTimeout(all,3000);
    window.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(all,3000)},{passive:true});
    window.addEventListener('beforeprint',all);
  }catch(e){d.classList.remove('anim')}
})();
</script>
</body>
</html>`;

// ——— Sem linhas órfãs ———
const NB = ' ';
const fix = (t) => t
  .replace(/(\d)\s+(?=[^\s<])/g, '$1' + NB)
  .replace(/R\$\s+/g, 'R$' + NB)
  .replace(/\s+([–—·+×])\s+/g, NB + '$1 ')
  .replace(/(^|\s)([aeoàéAEO]|de|da|do|em|no|na|um|ao|os|as|e|à|com)\s+/g, (m, p, w) => p + w + NB);
const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
const fixed = parts.map((p) => (p.startsWith('<') ? p : fix(p)));
for (let i = 0; i < fixed.length - 1; i++) {
  const t = fixed[i];
  if (t.startsWith('<') || !/\S/.test(t)) continue;
  let k = i + 1; while (k < fixed.length && (fixed[k] === '' || /^<\/(em|b|i|span|s)>$/.test(fixed[k]))) k++;
  if (!/^<\/(p|strong|small|h[1-4]|li|dd|dt|div|span|a|aside|legend|figcaption|label|button)>$/.test(fixed[k] || '')) continue;
  const m = t.match(/^([\s\S]*\S)\s+(\S+\s*)$/);
  if (m && (m[1].split(/\s/).pop().length + m[2].length) <= 22) fixed[i] = m[1] + NB + m[2];
  else if (/^\s+\S+\s*$/.test(t) && /^<\/(i|b|em|span|strong)>$/.test(fixed[i - 1] || '')) fixed[i] = t.replace(/^\s+/, NB);
}
for (let i = 0; i < fixed.length; i++) { if (!fixed[i].startsWith('<')) fixed[i] = fixed[i].replace(/([\p{L}]+(?:-[\p{L}]+)+)/gu, '<span class="nb">$1</span>'); }
const out = fixed.join('');
fs.writeFileSync('Ceia_Natal_Cacarola_YellowCake.html', out);
console.log('ok', (out.length / 1024).toFixed(0) + 'KB', ALL.length, 'itens');
