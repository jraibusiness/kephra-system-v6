head=open('laura_head.part').read().replace('// Proposta Ceia de Natal — Caçarola Personal Chef. HTML para celular com rolagem horizontal.','// Ceia de Natal — Caçarola & Yellow Cake. Cardápio de vendas, rolagem horizontal.')
content=open('natal3_content.part').read()
render=open('laura_render.part').read()
render=render.replace('<span class="lg ${red ? \'lg-w\' : \'lg-r\'}" role="img" aria-label="Caçarola Personal Chef"></span><span class="sh-r">Ceia de Natal · <b>','${s.cls.includes(\'yc-s\') ? \'<span class="yc-word sm hdr">Yellow<b>Cake</b></span>\' : `<span class="lg ${red ? \'lg-w\' : \'lg-r\'}" role="img" aria-label="Caçarola Personal Chef"></span>`}<span class="sh-r">Ceia de Natal · <b>')
assert 'yc-s' in render
render=render.replace('<section class="slide ${s.cls}" id="${s.id}"','<section class="slide ${s.cls}" id="${s.id}"${s.nav ? ` data-nav="${s.nav}"` : \'\'}')
assert 'data-nav' in render
tpl=open('laura_tpl.part').read()
tail=open('laura_tail.part').read().replace("Proposta_Cacarola_Ceia_de_Natal.html","Ceia_Natal_Cacarola_YellowCake.html").replace("|a|aside|legend)>$/","|a|aside|legend|figcaption|label|button)>$/")
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:70]); return s.replace(a,b)
import re
tpl=rep(tpl,'<title>Caçarola — Proposta Ceia de Natal · Tânia</title>','<title>Ceia de Natal — Caçarola &amp; Yellow Cake</title>')
tpl=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Ceia de Natal Caçarola Gastronomia &amp; Yellow Cake Confeitaria: carnes, pratos quentes, acompanhamentos, tortas e sobremesas. Pedidos até 20/12; entregas em 24/12.">',tpl,count=1)
tpl=rep(tpl,'aria-label="Proposta Ceia de Natal — deslize para o lado"','aria-label="Cardápio da Ceia de Natal — deslize para o lado"')
tpl=rep(tpl,'/* encerramento */',open('natal2_css.part').read()+'\n'+open('natal3_css.part').read()+'\n/* encerramento */')
tpl=rep(tpl,'<div class="progress" id="progress" aria-hidden="true"></div>','<div class="progress" id="progress" aria-hidden="true"></div>\n${topnav}\n<a class="cartchip" id="cartchip" href="#pedido" aria-label="Ver pedido"><b>0</b><span>R$ 0</span> · ver pedido →</a>')
a=tpl.index('  // Resumo calculado (reforço ao CSS, para navegadores sem :has)'); b=tpl.index('  // Animação de entrada por slide')
tpl=tpl[:a]+open('natal2_js.part').read()+open('natal3_js.part').read()+tpl[b:]
tpl=tpl.replace('.yc-s .sh-r','.yc-s .sh-r')
mid="\nconst N = slides.length;\nconst pad = (n) => String(n).padStart(2, '0');\n"
render_body=render.split("const pad = (n) => String(n).padStart(2, '0');\n",1)[1]
open('natal3.js','w').write(head+content+mid+render_body+'\nconst html = '+tpl.split('const html = ',1)[1]+tail)
print('natal3.js ok')
