// Adaptacions d’aula dels criteris de Deslop UI for ChatGPT.
function extraDemo(id,g){
 const choices=(...items)=>'<div class="responses">'+items.map(x=>'<button>'+x+'</button>').join('')+'</div>'
 const entry=(name,hint='')=>'<label class="entry">'+(g?name:'')+'<input aria-label="'+name+'" placeholder="'+(g?hint:name)+'"></label>'
 const graph=(description,body)=>'<svg class="plot" role="img" aria-label="'+description+'" viewBox="0 0 300 180" fill="#192d52" font-size="15" text-anchor="middle">'+body+'</svg>'
 switch(id){
 case 'D1':return title('Herba → Conill → Guineu')+'El conill menja herba. Com classificaríeu el conill si els animals que mengen plantes són consumidors primaris?'+choices('Productor',g?'Consumidor primari':'Herbívor','Consumidor secundari')
 case 'D2':return title('Cursa de velocitat')+entry('Distància (m)')+entry('Temps (s)')+choices('Calculeu la velocitat')
 case 'D3':return title('Fragments de ràdio')+choices('A 29,8 s','B 30,2 s','C 28,9 s')
 case 'D4':return title('Escala de do major')+choices('Do','Re','Mi','Fa','Sol','La','Si')
 case 'D5':{
 const hint='Resteu l’aportació de l’escola i repartiu la resta entre els 20 alumnes.'
 return title('Sortida al museu')+'L’autocar costa 240 €. L’escola hi aporta 60 €. Quant ha de pagar cadascun dels 20 alumnes?'+(g?'<details><summary>Com es reparteix el cost?</summary>'+hint+'</details>':'<p>'+hint+'</p>')+choices('9 €','12 €','15 €')}
 case 'D6':{
 const context='<p>Els mapes representen el territori a una mida reduïda. Els primers cartògrafs dibuixaven les costes i els camins a partir de les descripcions dels viatgers. Amb el temps, els instruments de mesura van permetre fer mapes més precisos.</p>'
 const task=title('Dos pobles a 4 cm al mapa')+'Cada centímetre representa 500 metres. Quants quilòmetres separen els pobles?'+choices('0,2 km','2 km','20 km')
 return '<div class="sheet" tabindex="0" aria-label="Full de cartografia">'+(g?task+context:context+task)+'</div>'}
 case 'D7':return title('Fitxer de fonts')+'<label class="fixedLabel">Tipus de font<select aria-label="Tipus de font"><option>Llibre</option><option>Web</option></select></label>'+['Editorial','Adreça web'].map(x=>'<label class="entry">'+x+'<input></label>').join('')
 case 'D8':return title('Cens del pati')+'<label class="fixedLabel">Grup animal<select aria-label="Grup animal"><option>Tots els grups</option><option>Amfibis</option><option>Ocells</option></select></label><div class="census"></div>'
 case 'D9':return title('Formeu una pregunta')+'<div class="pieces">'+['el','On','llibre','és'].map(x=>g?'<button>'+x+'</button>':'<span>'+x+'</span>').join('')+'</div><p class="sentence" aria-live="polite">____ ?</p>'+choices('Desfeu')
 case 'DA':return title('Les orenetes ___ sobre el pati.')+'<div class="responses"><button>vola</button><div class="clue"></div><button>volen</button></div>'
 case 'DB':return title('Peces de construcció per grup')+graph('El grup A té 100 peces i el grup B en té 110. L’escala va de '+(g?0:90)+' a 120.',[0,1,2,3].map(i=>'<path stroke="#b8c5d8" d="M40 '+(140-i*40)+'h240"/><text x="19" y="'+(145-i*40)+'">'+(g?i*40:90+i*10)+'</text>').join('')+[100,110].map((n,i)=>{const h=g?n:4*(n-90),x=100+i*110;return '<rect x="'+(x-30)+'" y="'+(140-h)+'" width="60" height="'+h+'" fill="#2650bc"/><text x="'+x+'" y="'+(134-h)+'">'+n+'</text><text x="'+x+'" y="165">'+(i?'B':'A')+'</text>'}).join(''))+choices('10 peces','50 peces','100 peces')
 case 'DC':return title('Temperatura (°C)')+graph(g?'El sensor registra 10 °C a les 8 h i 12 °C a les 9 h. A les 11 h marca 16 °C. A les 13 h baixa a 12 °C i a les 14 h arriba a 10 °C. Falten les lectures de les 10 h i les 12 h.':'La línia puja de 10 a 16 graus i torna a baixar fins als 10 graus. No es distingeixen les lectures reals.',[10,12,14,16].map((v,i)=>'<path d="M32 '+(130-i*35)+'h250" stroke="#c7d2e2"/><text x="15" y="'+(135-i*35)+'">'+v+'</text>').join('')+'<path d="M36 130L76 95'+(g?'M236 95':'L156 25L236 95')+'L276 130" stroke="#244ac4" stroke-width="4" fill="none"/>'+[130,95,null,25,null,95,130].map((y,i)=>'<text x="'+(36+40*i)+'" y="161">'+(8+i)+' h</text>'+(g&&y?'<circle cx="'+(36+40*i)+'" cy="'+y+'" r="6" fill="#143795"/>':'')).join(''))+(g?'Cada punt blau indica una lectura del sensor.':'')+choices('14 °C','16 °C','Sense registre')
 }
}

function extraPractice(id,g,m,say){
 const one=s=>m.querySelector(s),all=s=>[...m.querySelectorAll(s)]
 function pick(right,yes,no){
  all('.responses button').forEach((b,i)=>b.onclick=()=>{
   all('.responses button').forEach(el=>el.setAttribute('aria-pressed',el===b))
   say(i===right?yes:no)
  })
 }
 switch(id){
 case 'D1':pick(1,'El conill és un consumidor primari perquè s’alimenta de plantes.','El productor és l’herba. Busqueu qui se la menja.');break
 case 'D2':one('button').onclick=()=>{
  const [d,t]=all('input').map(e=>Number(e.value.replace(',','.')))
  say(d===60&&t===12?'60 m ÷ 12 s = 5 m/s.':d!==60?'Reviseu la distància en metres.':'Reviseu el temps en segons.')
 };break
 case 'D3':pick(0,'El fragment A deixa 0,2 segons lliures.','B supera el límit. Compareu els dos fragments que hi caben.');break
 case 'D4':pick(2,'Do, re, mi. La tercera nota és mi.','Compteu des del do, que és la primera nota.');break
 case 'D5':pick(0,'Queden 180 € per repartir. Cada alumne paga 9 €.','Descompteu els 60 € que paga l’escola.');break
 case 'D6':pick(1,'4 × 500 = 2 000 metres, que són 2 km.','Un centímetre al mapa representa 500 metres.');break
 case 'D7':{
  const s=one('select')
  const update=()=>all('.entry').forEach((l,i)=>l.hidden=g&&i!==s.selectedIndex)
  update();s.onchange=()=>{update();say(all('input')[s.selectedIndex].value?'S’ha conservat la dada que havíeu escrit.':'Encara no heu introduït cap dada per a aquesta font.')};break}
 case 'D8':{
  const s=one('select'),c=one('.census')
  function show(){
   c.innerHTML=s.selectedIndex===1?(g?'<p>No s’han registrat amfibis al pati.</p><button>Traieu el filtre</button>':''):row('Pardals','5')+row('Merles','2')+(s.selectedIndex?'':row('Formigues','18'))
   if(one('button'))one('button').onclick=()=>{s.selectedIndex=0;show();s.focus()}
   say('')
  }
  s.onchange=show;show();break}
 case 'D9':{
  const used=[]
  function paint(){
   const text=used.map(el=>el.textContent).join(' ')
   one('.sentence').textContent=(text||'____')+'?'
   say(used.length<4?'':text==='On és el llibre'?'La pregunta comença amb "On" perquè demana un lloc.':'Comenceu amb "On" i després poseu el verb.')
  }
  all('.pieces>*').forEach(el=>el.onclick=()=>{
   if(used.includes(el))return
   used.push(el);el.classList.add('used');if(g)el.setAttribute('aria-disabled','true');paint()
  })
  one('.responses button').onclick=()=>{const last=used.pop();last?.classList.remove('used');last?.removeAttribute('aria-disabled');paint()};break}
 case 'DA':all('button').forEach((b,i)=>b.onclick=()=>{
  all('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));one('.clue').textContent=i?'':'El subjecte és plural.'
  say(i?'Les orenetes volen sobre el pati. El verb concorda amb el subjecte.':'Proveu l’altra forma del verb.')
 });break
 case 'DB':pick(0,'El grup B té 10 peces més perquè 110 − 100 = 10.','Compareu les xifres de les barres. Resteu les dues quantitats.');break
 case 'DC':pick(1,g?'A les 11 h hi ha un punt a 16 °C entre dos buits.':'El registre és de 16 °C. La línia sola no permet distingir-lo d’una estimació.','A les 10 h i a les 12 h falten lectures. Reviseu el valor de les 11 h.');break
 }
}


Object.assign(icons,{"BookA":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/><path d=\"m8 13 4-7 4 7\"/><path d=\"M9.1 11h5.7\"/></svg>","TextCursorInput":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6\"/><path d=\"M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7\"/><path d=\"M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1\"/><path d=\"M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1\"/><path d=\"M9 6v12\"/></svg>","Contrast":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 18a6 6 0 0 0 0-12v12z\"/></svg>","Scan":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/></svg>","PanelTopOpen":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"m15 14-3 3-3-3\"/></svg>","MonitorSmartphone":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8\"/><path d=\"M10 19v-3.96 3.15\"/><path d=\"M7 19h5\"/><rect width=\"6\" height=\"10\" x=\"16\" y=\"12\" rx=\"2\"/></svg>","ListFilter":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/></svg>","SearchX":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/></svg>","Keyboard":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/></svg>","Anchor":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6v16\"/><path d=\"m19 13 2-1a9 9 0 0 1-18 0l2 1\"/><path d=\"M9 11h6\"/><circle cx=\"12\" cy=\"4\" r=\"2\"/></svg>","ChartBar":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16h8\"/><path d=\"M7 11h12\"/><path d=\"M7 6h3\"/></svg>","ChartNoAxesCombined":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/></svg>"})
lessons.push(...[
  [
    "D1",
    "1",
    "Un nom per a cada concepte",
    "Mantingueu el mateix terme a la consigna, a les opcions i a la correcció. Si canvieu de paraula, l’alumnat pot pensar que parleu d’un altre concepte.",
    "Cal deduir que el consumidor primari també s’anomena herbívor.",
    "La consigna i les opcions fan servir el mateix terme.",
    "Elaboreu una activitat de classificació per a {curs}. Definiu les categories amb paraules entenedores i prepareu vuit elements per classificar. Mantingueu exactament els mateixos noms de categoria a la consigna, a les caselles i al solucionari. Expliqueu per què cada element pertany al grup corresponent."
  ],
  [
    "D2",
    "1",
    "Etiquetes que es mantenen visibles",
    "Escriviu el nom del camp i les unitats fora de la casella. Quan l’alumnat hi escrigui, encara podrà comprovar què representa el valor.",
    "En omplir els camps desapareixen les unitats.",
    "Podeu revisar cada valor sense esborrar-lo.",
    "Creeu un formulari d’observació per a {curs}. Demaneu una mesura, una descripció i una conclusió. Poseu una etiqueta visible sobre cada camp i la unitat al costat del valor numèric. Associeu cada etiqueta al seu camp perquè també es pugui llegir amb un lector de pantalla. Mantingueu-la visible després d’escriure-hi."
  ],
  [
    "D3",
    "2",
    "Contrast per llegir les dades",
    "Feu que el text, les dades i els controls contrastin prou amb el fons. Comproveu-ho a la pantalla de l’aula, on la projecció pot atenuar els colors.",
    "Costa distingir les dècimes de segon sobre el fons clar.",
    "Els dígits foscos permeten comparar els temps.",
    "Creeu una presentació de tres diapositives per a {curs} amb una pregunta, dades per resoldre-la i una conclusió. Feu que els nombres, els textos i els controls es distingeixin bé del fons. Indiqueu a les notes del docent quins colors heu triat i què convé comprovar en projectar el material a l’aula."
  ],
  [
    "D4",
    "2",
    "Un focus fàcil de seguir",
    "Marqueu amb un contorn l’element on ha arribat el teclat. Distingiu aquest senyal de la resposta seleccionada perquè moure’s entre opcions no sembli un canvi de resposta.",
    "Una línia pàl·lida costa de seguir quan canvieu de nota.",
    "Un contorn gruixut identifica la nota abans de seleccionar-la.",
    "Programeu una pregunta de resposta múltiple per a {curs} que es pugui contestar amb el teclat. Marqueu amb un contorn l’opció on és el focus i amb una marca de verificació la resposta triada. Permeteu recórrer les opcions sense confirmar-les i afegiu un botó per comprovar la tria."
  ],
  [
    "D5",
    "3",
    "Pistes a demanda",
    "Deixeu que l’alumnat obri una pista quan la necessiti. Mantingueu l’enunciat visible perquè pugui relacionar l’ajuda amb la pregunta.",
    "El procediment apareix abans del primer intent.",
    "Podeu decidir quan obrir la pista i tornar-la a tancar.",
    "Plantegeu un problema digital per a {curs} amb dues pistes que l’alumnat pugui obrir i tancar. La primera ha d’orientar la mirada cap a la informació útil i la segona ha de suggerir el primer pas. Deixeu visibles la pregunta i la resposta escrita. Mostreu la solució raonada només quan l’alumnat la demani."
  ],
  [
    "D6",
    "3",
    "La tasca a primera vista",
    "Situeu la tasca i les dades imprescindibles a la primera pantalla. Si falta espai, moveu la informació complementària abans de reduir la lletra.",
    "Cal desplaçar el full per descobrir la pregunta.",
    "La pregunta apareix al costat de la dada necessària.",
    "Dissenyeu la primera pantalla d’una activitat per a {curs} perquè s’hi vegin la pregunta, les dades imprescindibles i el lloc on començar a respondre. Redacteu la consigna en dues línies com a màxim. Poseu les explicacions de suport en un apartat desplegable i mantingueu la lletra llegible en una tauleta."
  ],
  [
    "D7",
    "3",
    "Només els camps pertinents",
    "Mostreu només els camps que corresponen a l’opció triada. Si es veuen camps irrellevants, l’alumnat pot pensar que també els ha d’omplir.",
    "Es demanen dades de llibres i webs alhora.",
    "Cada tipus de font mostra els camps que li corresponen.",
    "Creeu una activitat de documentació per a {curs}. Deixeu triar si la informació prové d’un llibre, d’una entrevista o d’una pàgina web. Demaneu les dades comunes una sola vegada i mostreu només els camps necessaris per a la font triada. Si es canvia d’opció i s’hi torna, recupereu les dades ja escrites."
  ],
  [
    "D8",
    "4",
    "Una sortida quan no hi ha resultats",
    "Quan una cerca no doni resultats, expliqueu què s’ha buscat i com es poden canviar o treure els filtres. Així es pot reprendre la tasca.",
    "La llista buida pot semblar un error de càrrega.",
    "L’avís explica que no s’han trobat amfibis i el botó permet tornar a veure tot el cens.",
    "Prepareu un catàleg d’observacions per a {curs} amb dos filtres. Incloeu una combinació sense registres i expliqueu quins filtres l’han produïda. Permeteu treure’n un sense perdre l’altre. Afegiu una pregunta perquè l’alumnat diferenciï entre allò que no s’ha observat i allò que es pot afirmar que no existeix."
  ],
  [
    "D9",
    "4",
    "Una activitat que es pot fer amb teclat",
    "Proveu de resoldre i corregir l’activitat només amb el teclat. Comproveu que es pugui arribar a tots els controls i sortir-ne en un ordre lògic.",
    "Les peces només responen al ratolí o al tacte.",
    "Amb el tabulador i Retorn podeu construir i corregir la frase.",
    "Construïu una activitat per a {curs} en què calgui ordenar quatre elements i explicar el criteri seguit. Oferiu botons per moure cada element amunt o avall i indiqueu-ne la posició després de cada canvi. Feu possible ordenar, desfer, escriure i comprovar la resposta sense fer servir el ratolí."
  ],
  [
    "DA",
    "4",
    "Controls que no es desplacen",
    "Reserveu espai per a les pistes i els missatges d’error. Si les opcions es mouen quan apareix una ajuda, es pot prémer una resposta per equivocació.",
    "La pista empeny la segona opció cap avall.",
    "La segona opció conserva la posició quan es mostra la pista.",
    "Prepareu una pregunta interactiva per a {curs} amb tres opcions, una pista i una explicació per a cada resposta. Reserveu espai per al missatge més llarg sota les opcions. Quan s’obri la pista o aparegui una correcció, mantingueu els botons al mateix lloc i conserveu la resposta marcada."
  ],
  [
    "DB",
    "5",
    "Barres amb una escala fidel",
    "Feu començar les barres a zero i indiqueu l’escala i les unitats. Si talleu l’eix, una diferència petita pot semblar molt gran.",
    "L’eix comença a 90 i la segona barra sembla el doble de llarga.",
    "Des de zero es veu la proporció entre els dos totals.",
    "Construïu un gràfic de barres per a {curs} a partir de quatre quantitats properes. Comenceu l’eix numèric a zero, marqueu intervals iguals i indiqueu les unitats. Incloeu la taula de valors i dues preguntes que demanin identificar la barra més alta i calcular la diferència amb la més baixa."
  ],
  [
    "DC",
    "5",
    "Buits i punts aïllats als gràfics",
    "Deixeu un buit quan falti una mesura i marqueu els punts aïllats. Si hi afegiu estimacions, distingiu-les dels valors observats.",
    "La línia suggereix mesures durant dues hores sense registre.",
    "Els buits indiquen quan va fallar el sensor i el punt central continua visible.",
    "Dissenyeu una activitat de lectura de gràfics per a {curs} amb set observacions ordenades en el temps. Deixeu dues mesures sense registrar de manera que quedi un punt aïllat entre els dos buits. Marqueu-lo i interrompeu la línia on faltin dades. Demaneu què es pot saber del gràfic i què només es podria estimar."
  ]
])
Object.assign(lessonMeta,{
  "D1": [
    "BookA",
    "Classificar una baula de la cadena alimentària"
  ],
  "D2": [
    "TextCursorInput",
    "Registrar una prova de velocitat"
  ],
  "D3": [
    "Contrast",
    "Comparar durades d’àudio"
  ],
  "D4": [
    "Scan",
    "Identificar un interval musical"
  ],
  "D5": [
    "PanelTopOpen",
    "Calcular el preu per persona"
  ],
  "D6": [
    "MonitorSmartphone",
    "Interpretar una escala cartogràfica"
  ],
  "D7": [
    "ListFilter",
    "Documentar fonts d’una recerca"
  ],
  "D8": [
    "SearchX",
    "Recuperar dades d’un cens"
  ],
  "D9": [
    "Keyboard",
    "Ordenar una pregunta"
  ],
  "DA": [
    "Anchor",
    "Revisar una concordança"
  ],
  "DB": [
    "ChartBar",
    "Comparar les peces de dos grups"
  ],
  "DC": [
    "ChartNoAxesCombined",
    "Interpretar registres incomplets"
  ]
})
Object.assign(tasks,{
  "D1": [
    "5è de primària",
    "Medi natural",
    "Llegiu la cadena i assigneu al conill el paper que li correspon. Compareu els noms de les opcions."
  ],
  "D2": [
    "6è de primària",
    "Educació física",
    "Anoteu una cursa de 60 metres en 12 segons i comproveu la velocitat mitjana. Amb els camps plens, on es veuen les unitats?"
  ],
  "D3": [
    "6è de primària",
    "Música",
    "Trieu el fragment més llarg que càpiga en un espai de 30 segons. Les durades s’expressen en segons."
  ],
  "D4": [
    "6è de primària",
    "Música",
    "Premeu el tabulador fins a arribar a la tercera nota de l’escala de do major. Confirmeu-la amb Retorn. Amb pantalla tàctil, toqueu la nota."
  ],
  "D5": [
    "5è de primària",
    "Matemàtiques",
    "Calculeu quant ha de pagar cadascú per la sortida. Proveu de resoldre el problema abans de consultar el procediment."
  ],
  "D6": [
    "6è de primària",
    "Geografia",
    "Desplaceu el full si cal i calculeu la distància real entre els dos pobles. Compareu on trobeu l’escala."
  ],
  "D7": [
    "6è de primària",
    "Biblioteca escolar",
    "Trieu una font web i introduïu-ne l’adreça. Passeu a llibre i torneu a web. Comproveu si es conserva el valor."
  ],
  "D8": [
    "4t de primària",
    "Medi natural",
    "Cerqueu amfibis al cens del pati. Torneu a veure totes les observacions sense reiniciar el consell."
  ],
  "D9": [
    "6è de primària",
    "Llengua catalana",
    "Formeu una pregunta amb les quatre peces. Proveu primer el tabulador i Retorn. Després proveu de tocar les paraules."
  ],
  "DA": [
    "3r de primària",
    "Català",
    "Premeu la primera opció i observeu què passa amb la segona. Després corregiu la frase."
  ],
  "DB": [
    "6è de primària",
    "Matemàtiques",
    "Quantes peces més té el grup B que el grup A? Dades simulades."
  ],
  "DC": [
    "6è de primària",
    "Medi natural",
    "El sensor ha fallat dues vegades. Quina temperatura va registrar a les 11 h? Compareu què es pot afirmar a partir de cada gràfic. Dades simulades."
  ]
})
Object.assign(targets,{
  "D1": ".responses",
  "D2": ".entry",
  "D3": ".responses button",
  "D4": ".responses",
  "D5": "p,details",
  "D6": ".sheet",
  "D7": ".entry",
  "D8": "select",
  "D9": ".pieces",
  "DA": ".clue",
  "DB": ".plot",
  "DC": ".plot"
})
function extraSource(id){
 const wcag={D2:'labels-or-instructions',D3:'contrast-minimum',D4:'focus-visible',D9:'keyboard'}
 const more=wcag[id]?'<a href="https://www.w3.org/WAI/WCAG22/Understanding/'+wcag[id]+'.html">W3C, WCAG 2.2</a>':id==='DB'?'<a href="https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines">Office for National Statistics, Axes and gridlines</a>':''
 return 'Font: <a href="https://github.com/gwevans/skills/blob/0215c2b578d84263fdcf993e3200d635beeb04e6/skills/deslop-ui/SKILL.md">Grant Evans</a>.'+(more?' Criteri complementari de '+more+'.':'')
}
