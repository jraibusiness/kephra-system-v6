# Monta laura.js a partir das partes do gerador da Ceia + conteúdo da Laura.
import re
head=open('laura_head.part').read().replace('// Proposta Ceia de Natal — Caçarola Personal Chef. HTML para celular com rolagem horizontal.\n// Texto revisado a partir do PDF "Proposta de Serviço: Ceia de Natal".','// Proposta Laura (refeições personalizadas) — Caçarola Personal Chef. HTML para celular, rolagem horizontal.\n// Texto revisado a partir do PDF "Proposta de Serviço" (Laura). Pinturas: The Met Open Access (domínio público).')
content=open('laura_content.part').read()
render=open('laura_render.part').read().replace('Ceia de Natal · <b>','Proposta Laura · <b>')
tpl=open('laura_tpl.part').read()
tail=open('laura_tail.part').read().replace("Proposta_Cacarola_Ceia_de_Natal.html","Proposta_Cacarola_Laura.html")
tail=tail.replace("|a|aside|legend)>$/","|a|aside|legend|figcaption|label|button)>$/")
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
tpl=rep(tpl,'<title>Caçarola — Proposta Ceia de Natal · Tânia</title>','<title>Caçarola — Proposta de refeições personalizadas · Laura</title>')
tpl=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Proposta de serviço da Caçarola Personal Chef: preparo de refeições personalizadas para a Laura.">',tpl,count=1)
tpl=rep(tpl,'aria-label="Proposta Ceia de Natal — deslize para o lado"','aria-label="Proposta de refeições personalizadas — deslize para o lado"')
css=open('laura_css.part').read()
tpl=rep(tpl,'/* encerramento */',css+'\n/* encerramento */')
tpl=rep(tpl,"  .t-v{font-size:clamp(42px,12vw,56px)}.sum>div{padding:9px 0}\n}","  .t-v{font-size:clamp(42px,12vw,56px)}.sum>div{padding:9px 0}\n"+open('laura_css700.part').read()+"\n}")
tpl=rep(tpl,"  legend{margin-bottom:6px}fieldset{margin-bottom:10px}",open('laura_css580.part').read()+"\n  legend{margin-bottom:6px}fieldset{margin-bottom:10px}")
a=tpl.index('  // Resumo calculado (reforço ao CSS, para navegadores sem :has)'); b=tpl.index('  // Animação de entrada por slide')
tpl=tpl[:a]+open('laura_js.part').read()+tpl[b:]
mid="\nconst N = slides.length;\nconst pad = (n) => String(n).padStart(2, '0');\n"
render_body=render.split("const pad = (n) => String(n).padStart(2, '0');\n",1)[1]
open('laura.js','w').write(head+content+mid+render_body+'\nconst html = '+tpl.split('const html = ',1)[1]+tail)
print('laura.js ok')
