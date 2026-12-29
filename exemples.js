const icon=n=>icons[n]
const btn=(text,kind='')=>'<span class="btn '+kind+'">'+text+'</span>'
const row=(a,b='')=>'<div class="row"><span>'+a+'</span><span>'+b+'</span></div>'
const title=s=>'<div class="title">'+s+'</div>'
const field=s=>'<div class="field">'+s+'</div>'
const tag=s=>'<span class="tag">'+s+'</span>'
const art=body=>'<svg class="art" viewBox="0 0 260 100" aria-hidden="true">'+body+'</svg>'
const landscape='<img class="art" src="braies.jpg" alt="Una cabana al llac de Braies, envoltat de bosc i muntanyes" width="640" height="427">'
const moon=art('<rect width="260" height="100" fill="black"/><circle cx="130" cy="50" r="44" fill="#dddfe6"/><g fill="#a2aab5"><circle cx="109" cy="39" r="10"/><circle cx="136" cy="74" r="8"/><circle cx="149" cy="38" r="14"/></g>')
const eclipse=art('<rect width="260" height="100" fill="#192645"/><circle cx="40" cy="42" r="30" fill="#ffca55"/><path d="M70 18 215 43 70 66" fill="#fff3ba" opacity=".4"/><circle cx="211" cy="42" r="19" fill="#76bfef"/><circle cx="139" cy="42" r="9" fill="#cecce1"/><path d="M139 33 202 42 139 51" fill="#0b132b"/><g fill="white" text-anchor="middle" font-size="12"><text x="40" y="91">Sol</text><text x="139" y="91">Lluna</text><text x="211" y="91">Terra</text></g>')
const list=(items,render)=>items.map(render).join('')
const subjects=['Llengua','Ciències','Música']
const times=['Avui','Demà','Divendres']
const books=['El petit príncep','Mecanoscrit','Mar i cel']
const changes={
'17':'Torneu a carregar la imatge','48':'Reinicieu la pregunta','39':'Canvieu de pàgina','41':'Canvieu d’activitat'}
function demo(id,g,alt=false){
const action=(a,k='')=>btn(a,g?k:'')
const arrow=icon('ChevronRight')
const file=icon('FileText')
const menu=(labels,ico)=>list(labels,(x,i)=>row(ico[i]+' '+x,arrow))
const lines=(left,right)=>list(left,(x,i)=>row(x,right[i]))
const options=['Relleu','Rius','Ciutats']
const toggle=(t,i)=>'<button role="switch" aria-label="'+t+'" aria-checked="'+(i!==1)+'"><span></span></button>'
const readings=()=>list(books,(b,i)=>{
let inner=file+' '+b
return id==='18'&&!g?row(inner,'<button data-read="'+i+'" aria-label="Obriu '+b+'">'+arrow+'</button>'):'<button class="read '+(g?'highlight':'')+'" data-read="'+i+'">'+inner+arrow+'</button>'
})
switch(id){
case '36':return title('El viatge de la Júlia')+'La Júlia va plegar el mapa. A l’altra banda del riu, el pont ja no hi era.<div class="actions">'+action('Torneu','bare')+action('Escolteu','muted')+btn('Responeu')+'</div>'
case '26':return title('Quant fan 7 × 8?')+field('56')+btn(g?'Comproveu la resposta':'D’acord')
case '11':return title('Taller de llengua')+lines(['Lectura','Dictat','Redacció'],['10 min','10 min','10 min'])
case '58':return g?title('Mongetera A')+field('Alçària (cm)')+field('Nombre de fulles')+title('Mongetera B')+field('Alçària (cm)')+field('Nombre de fulles'):field('Alçària A (cm)')+field('Alçària B (cm)')+field('Fulles A')+field('Fulles B')
case '43':return title('Dibuixeu un rectangle')+row('Base','5 cm')+row('Altura','−2 cm')+'<div class="err">'+icon('CircleAlert')+(g?' L’altura ha de ser més gran que zero.':' S’ha produït un error.')+'</div>'+btn(g?'Corregiu l’altura':'Torneu-ho a provar')
case '34':return title('Reviseu el conte')+lines(['Inici','Nus','Desenllaç'],['Fet','Reviseu','Fet'].map((t,i)=>i!==1&&g?t:tag(t)))
case '33':return title('Temperatura de l’aigua')+lines(g?['03/02','04/02','05/02']:['3 febr.','04-02','5 de febrer'],g?['7,5 °C','8,0 °C','9,0 °C']:['7.5 graus','8 °C','9,0 graus'])
case '12':return title('Els adjectius')+'El gat gris dorm al coixí tou.<p>'+(g?'Escriviu els dos adjectius.':'A la línia que trobareu a continuació, escriviu els dos adjectius de la frase anterior a l’espai de resposta indicat a sota.')+'</p><hr>'
case '13':return (g?'':'<div class="stack">Opcions del dictat<div>Reviseu la resposta</div></div>')+title('Voleu esborrar la resposta?')+'No la podreu recuperar.<div>'+btn('Cancel·leu','muted')+btn('Esborreu','danger')+'</div>'
case '14':return title('Quadern de català')+menu(['Lectures',g?'Apunts de classe':'El racó del saber','Exercicis'],['','',''])
case '15':return title('Tasques')+(g?'':btn('Veure tasques','muted')+btn('Totes les tasques','muted'))+lines(['Resum del llibre','Dictat'],[arrow,arrow])
case '16':return title('Repassa les respostes')+lines(['Pregunta 1','Pregunta 2','Pregunta 3'],['Feta','Pendent','Feta'].map((x,i)=>g&&i!==1?x:tag(x)))
case '17':return title('El paisatge de muntanya')+'<div class="load">'+landscape+'</div>'+btn('Comenceu')
case '18':case '35':return title('Lectures')+readings()+'<div role="status"></div>'
case '19':return title('El bosc adormit')+'La guineu va treure el cap del cau.'+row(g?'Anterior':'A','3 / 8')+btn(g?'Pàgina següent':'B')
case '1A':return title('Preguntes de repàs')+list(subjects,()=>row('<i class="bone"></i>',g?'<i class="bone short"></i>':icon('Loader')+' Carregant…'))
case '21':return title('Càlcul mental')+'Practiqueu les multiplicacions.<div>'+btn('Comenceu el repte')+'</div>'
case '22':return title('Dossier de català')+menu(['Lectures','Calendari lector','Exercicis'],g?['BookOpen','Calendar','Pencil'].map(icon):['📚','📅','✏️'])
case '23':return title('Temperatura del pati')+row('12 de maig, 10 h','18 °C')+(g?'':'<span style="color:#087044">● En directe</span>')
case '24':return (g?'':'<small>ACTIVITAT DE LECTURA</small>')+title('Lectura del capítol 3')+'Què descobreix la protagonista?<div>'+btn('Obriu el llibre')+'</div>'
case '25':return title('La taula del set')+'<div class="scroll" tabindex="0" aria-label="Taula del set">'+list([1,2,3,4,5,6,7,8,9,10],i=>row('7 × '+i,i*7))+'</div>'
case '27':return title('El relleu')+'<div>Observeu la serralada.</div>'+title('El clima')+'<div>Compareu les temperatures.</div>'
case '28':return title('Guia de treball')+menu(['Instruccions','Materials','Notes'],g?['','','']:['¶','§','†'])
case '29':return title('Què llegim a classe?')+(g?'Pregunteu a cada company quin gènere prefereix.'+field('Vots per a la novel·la: ____'):'<div class="chart">98 %</div>prefereix la novel·la')
case '2A':return title('Capes del mapa')+mapLayers([true,false,true])+list(options,(t,i)=>row(t,g||!i?toggle(t,i):i===1?'<input type="checkbox" aria-label="Rius">':'<select aria-label="Ciutats"><option>Sí</option><option>No</option></select>'))
case '31':return title('La Lluna plena')+(g?'<img src="lluna.jpg" alt="Lluna plena amb zones fosques irregulars i cràters amb línies clares al voltant" width="640" height="512">':moon)+'On veieu línies clares que surten d’un cràter?'
case '32':return title('Eines de lectura')+menu(['Resumiu','Traduïu'],(g?['List','Languages']:['Sparkles','Sparkles']).map(icon))
case '37':return title('Fraccions')+(g?'Apreneu a sumar dues fraccions amb el mateix denominador.':'Descobriu el vostre potencial i porteu les matemàtiques al següent nivell.')+'<div>'+btn('Comenceu')+'</div>'
case '38':return '<section>'+title('Materials')+menu(['Mapa','Guia'],[icon('Map'),icon('BookOpen')])+'</section><section>'+title('Activitats')+row(icon('Pencil')+' Exercicis',arrow)+'</section>'
case '39':return '<div class="'+(alt?'changed':'')+'">'+row('Índex','Unitat 2')+title(alt?'Exercicis':'Vocabulari')+lines(alt?['Relacioneu','Completeu','Escriviu']:['Arrel','Tija','Fulla'],[arrow,arrow,arrow])+'</div>'
case '3A':return title('Fitxa de lectura')+'Títol del llibre'+field('El petit príncep')+btn('Deseu la fitxa')
case '41':return '<div class="'+(alt?'other':'')+'">'+title(alt?'Dictat':'Lectura')+(alt?'Escriviu el que sentireu.':'Llegiu el conte en veu alta.')+'<div>'+btn('Comenceu')+'</div></div>'
case '42':return title('Quant fan 9 × 6?')+row('Mostreu una pista',toggle('Mostreu una pista',1))+'<div class="hint" hidden>Calculeu 10 × 6 i resteu-hi 6.</div><div role="status"></div>'
case '44':return title('Massa de les mostres')+lines(['Suro','Pedra calcària','Fusta'],['9,5 g','10,0 g','7,0 g'])
case '45':return title('Resposta curta')+field('La llum del Sol')+btn('Deseu la resposta'+(g?'':' '+icon('ArrowRight')))
case '46':return title('Comprensió lectora')+(g?'Qui és el protagonista del conte?':'Identifiqueu l’agent central de la narració.')+field('Escriviu el nom')
case '47':return title('Ecosistemes')+'Quins animals viuen al bosc?'+field('Escriviu la resposta')
case '48':return title('Quina és la capital d’Itàlia?')+list(['Milà','Roma','Venècia'],x=>row(icon('Circle')+' '+x))
case '49':return title('Materials')+(g?'<ul>':'<ol>')+'<li>Llapis</li><li>Goma</li><li>Regle</li>'+(g?'</ul>':'</ol>')
case '4A':return '<div class="nested">'+landscape+'</div>'+title('Paisatges de muntanya')
case '51':return title('Eclipsi solar')+(g?eclipse:'El Sol, la Lluna i la Terra queden alineats. La Lluna se situa entre el Sol i la Terra.')+row('Observació a classe','15 min')
case '52':return title('Les capes del mar')+list(['Superfície','Zona intermèdia','Fons marí'],x=>'<div class="ocean">'+x+'</div>')
case '53':return '<div class="url">'+icon('Link')+' <span>materials.example/</span></div>'+title('Animals i hàbitats')+'<select aria-label="Hàbitat"><option value="">Tots els hàbitats</option><option value="Bosc">Bosc</option><option value="Mar">Mar</option></select><div class="results">'+row('Guineu','Bosc')+row('Dofí','Mar')+'</div>'
case '54':return title('Quin trajecte dura més?')+(g?'<table><tr><th>Destí</th><th>Mitjà</th><th>Temps</th></tr>':'')+list(['Olot','Barcelona','Vic'],(x,i)=>{let cells=[x,['Bus','Tren','Cotxe'][i],[45,60,25][i]+' min'];return g?'<tr><td>'+cells.join('</td><td>')+'</td></tr>':row(cells.join(' | '))})+(g?'</table>':'')
case '55':return title('El cicle de l’aigua')+'<div class="squeeze"><span>Quin procés forma els núvols?</span>'+field('Condensació '+icon('ChevronDown'))+'</div>'
case '56':return title('Germinació')+(g?'':btn('Canvieu la llum','muted')+btn('Canvieu l’aigua','muted'))+lines(['8 h de llum','20 ml d’aigua'],g?[btn('Canvieu la llum','muted'),btn('Canvieu l’aigua','muted')]:['',''])
case '57':return (g?'':title('Bon dia, classe!')+'Quina alegria tornar-vos a veure!')+title('Subratlleu els verbs')+'La Jana corre pel parc i saluda els amics.'
case '59':return title('Projecte interdisciplinari')+menu(subjects,(g?['BookOpen','Microscope','Music']:['Square','Square','Square']).map(icon))
case '5A':return title('Recursos per al projecte')+'<div class="logos">'+list(['Google Drive','YouTube','Google Classroom'],(x,i)=>'<span tabindex="0" role="img" aria-label="'+x+'" title="'+x+'"><svg viewBox="0 0 32 32">'+['<path fill="#159960" d="M11 3h10L9 25H0Z"/><path fill="#fabc05" d="M11 3h10l11 20H22Z"/><path fill="#3880ea" d="M0 22h32l-5 7H5Z"/>','<rect y="5" width="32" height="22" rx="6" fill="red"/><path d="M13 11v10l9-5" fill="white"/>','<rect y="3" width="32" height="26" fill="#ffc632"/><path fill="#108865" d="M3 6h26v20H3Z"/><circle fill="white" cx="16" cy="13" r="3"/><path fill="white" d="M10 21q6-10 12 0"/>'][i]+'</svg>'+(g?'<span>'+x+'</span>':x)+'</span>')+'</div>'
}
}

function mapLayers([land,river,cities]){return art((land?'<path d="M0 94 60 14 114 66 182 6 260 95Z" fill="#abcf9d"/>':'')+(river?'<path d="M120 2Q200 40 95 59T140 98" fill="none" stroke="#1b65c4" stroke-width="6"/>':'')+(cities?'<circle cx="87" cy="51" r="6"/><circle cx="175" cy="72" r="6"/>':''))}
