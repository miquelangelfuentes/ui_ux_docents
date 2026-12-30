// Adaptacions d’aula dels criteris de Deslop UI for ChatGPT.
function extraDemo(id,g){
 const choices=(...items)=>'<div class="responses">'+items.map(x=>'<button>'+x+'</button>').join('')+'</div>'
 const entry=(name,hint='')=>'<label class="entry">'+(g?name:'')+'<input aria-label="'+name+'" placeholder="'+(g?hint:name)+'"></label>'
 const graph=(description,body)=>'<svg class="plot" role="img" aria-label="'+description+'" viewBox="0 0 300 180" fill="#192d52" font-size="15" text-anchor="middle">'+body+'</svg>'
 switch(id){
 case 'D1':return title('Herba → Conill → Guineu')+'El conill menja herba. Com classificaries el conill si els animals que mengen plantes són consumidors primaris?'+choices('Productor',g?'Consumidor primari':'Herbívor','Consumidor secundari')
 case 'D2':return title('Cursa de velocitat')+entry('Distància (m)')+entry('Temps (s)')+choices('Calcula la velocitat')
 case 'D3':return title('Fragments de ràdio')+choices('A 29,8 s','B 30,2 s','C 28,9 s')
 case 'D4':return title('Escala de do major')+choices('Do','Re','Mi','Fa','Sol','La','Si')
 case 'D5':{
 const hint='Descompta l’aportació de l’escola i divideix l’import pendent entre els 20 alumnes.'
 return title('Sortida al museu')+'L’autocar costa 240 €. L’escola hi aporta 60 €. Quant ha de pagar cadascun dels 20 alumnes?'+'<details'+(g?'':' open')+'><summary>Pista</summary>'+hint+'</details>'+choices('9 €','12 €','15 €')}
 case 'D6':{
 const context='<p>Els mapes representen el territori a una mida reduïda. Els primers cartògrafs dibuixaven les costes i els camins a partir de les descripcions dels viatgers. Amb el temps, els instruments de mesura van permetre fer mapes més precisos.</p>'
 const task=title('Dos pobles a 4 cm al mapa')+'Cada centímetre representa 500 metres. Quants quilòmetres separen els pobles?'+choices('0,2 km','2 km','20 km')
 return '<div class="sheet" tabindex="0" aria-label="Full de cartografia">'+(g?task+context:context+task)+'</div>'}
 case 'D7':return title('Fitxer de fonts')+'<label class="fixedLabel">Tipus de font<select aria-label="Tipus de font"><option>Llibre</option><option>Web</option></select></label>'+['Editorial','Adreça web'].map(x=>'<label class="entry">'+x+'<input></label>').join('')
 case 'D8':return title('Cens del pati')+'<label class="fixedLabel">Grup animal<select aria-label="Grup animal"><option>Tots els grups</option><option>Amfibis</option><option>Ocells</option></select></label><div class="census"></div>'
 case 'D9':return title('Forma una pregunta')+'<div class="pieces">'+['el','On','llibre','és'].map(x=>g?'<button>'+x+'</button>':'<span>'+x+'</span>').join('')+'</div><p class="sentence" aria-live="polite">____ ?</p>'+choices('Desfés')
 case 'DA':return title('Les orenetes ___ sobre el pati.')+'<div class="responses"><button>vola</button><div class="clue"></div><button>volen</button></div>'
 case 'DB':return title('Peces de construcció per grup')+graph('El grup A té 100 peces i el grup B en té 110. L’escala va de '+(g?0:90)+' a 120.',[0,1,2,3].map(i=>'<path stroke="#b8c5d8" d="M40 '+(140-i*40)+'h240"/><text x="19" y="'+(145-i*40)+'">'+(g?i*40:90+i*10)+'</text>').join('')+[100,110].map((n,i)=>{const h=g?n:4*(n-90),x=100+i*110;return '<rect x="'+(x-30)+'" y="'+(140-h)+'" width="60" height="'+h+'" fill="#2650bc"/><text x="'+x+'" y="'+(134-h)+'">'+n+'</text><text x="'+x+'" y="165">'+(i?'B':'A')+'</text>'}).join(''))+choices('10 peces','50 peces','100 peces')
 case 'DC':return title('Temperatura (°C)')+graph(g?'El sensor registra 10 °C a les 8 h i 12 °C a les 9 h. A les 11 h marca 16 °C. A les 13 h baixa a 12 °C i a les 14 h arriba a 10 °C. Falten les lectures de les 10 h i les 12 h.':'La línia puja de 10 a 16 graus i torna a baixar fins als 10 graus. No es distingeixen les lectures reals.',[10,12,14,16].map((v,i)=>'<path d="M32 '+(130-i*35)+'h250" stroke="#c7d2e2"/><text x="15" y="'+(135-i*35)+'">'+v+'</text>').join('')+'<path d="M36 130L76 95'+(g?'M236 95':'L156 25L236 95')+'L276 130" stroke="#244ac4" stroke-width="4" fill="none"/>'+[130,95,null,25,null,95,130].map((y,i)=>'<text x="'+(36+40*i)+'" y="161">'+(8+i)+' h</text>'+(g&&y?'<circle cx="'+(36+40*i)+'" cy="'+y+'" r="6" fill="#143795"/>':'')).join(''))+choices('14 °C','16 °C','Sense registre')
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
 case 'D1':pick(1,'El conill és un consumidor primari perquè s’alimenta de plantes.','El productor és l’herba. Busca qui se la menja.');break
 case 'D2':one('button').onclick=()=>{
  const [d,t]=all('input').map(e=>Number(e.value.replace(',','.')))
  say(d===60&&t===12?'60 m ÷ 12 s = 5 m/s.':d!==60?'Revisa la distància en metres.':'Revisa el temps en segons.')
 };break
 case 'D3':pick(0,'El fragment A deixa 0,2 segons lliures.','B supera el límit. Compara els dos fragments que hi caben.');break
 case 'D4':pick(2,'Do, re, mi. La tercera nota és mi.','Compta des del do, que és la primera nota.');break
 case 'D5':pick(0,'Queden 180 € per repartir. Cada alumne paga 9 €.','Descompta els 60 € que paga l’escola.');break
 case 'D6':pick(1,'4 × 500 = 2 000 metres, que són 2 km.','Un centímetre al mapa representa 500 metres.');break
 case 'D7':{
  const s=one('select')
  const update=()=>all('.entry').forEach((l,i)=>l.hidden=g&&i!==s.selectedIndex)
  update();s.onchange=()=>{update();say(all('input')[s.selectedIndex].value?'S’ha conservat la dada que havies escrit.':'Encara no has introduït cap dada per a aquesta font.')};break}
 case 'D8':{
  const s=one('select'),c=one('.census')
  function show(){
   c.innerHTML=s.selectedIndex===1?(g?'<p>No s’han registrat amfibis al pati.</p><button>Treu el filtre</button>':''):row('Pardals','5')+row('Merles','2')+(s.selectedIndex?'':row('Formigues','18'))
   if(one('button'))one('button').onclick=()=>{s.selectedIndex=0;show();s.focus()}
   say('')
  }
  s.onchange=show;show();break}
 case 'D9':{
  const used=[]
  function paint(){
   const text=used.map(el=>el.textContent).join(' ')
   one('.sentence').textContent=(text||'____')+'?'
   say(used.length<4?'':text==='On és el llibre'?'La pregunta comença amb "On" perquè demana un lloc.':'Comença amb "On" i després posa el verb.')
  }
  all('.pieces>*').forEach(el=>el.onclick=()=>{
   if(used.includes(el))return
   used.push(el);el.classList.add('used');if(g)el.setAttribute('aria-disabled','true');paint()
  })
  one('.responses button').onclick=()=>{const last=used.pop();last?.classList.remove('used');last?.removeAttribute('aria-disabled');paint()};break}
 case 'DA':all('button').forEach((b,i)=>b.onclick=()=>{
  all('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));one('.clue').textContent=i?'':'El subjecte és plural.'
  say(i?'Les orenetes volen sobre el pati. El verb concorda amb el subjecte.':'L’altra forma del verb concorda amb el subjecte?')
 });break
 case 'DB':pick(0,'El grup B té 10 peces més perquè 110 − 100 = 10.','Compara les xifres de les barres. Resta les dues quantitats.');break
 case 'DC':pick(1,'El sensor va registrar 16 °C a les 11 h. Falten les lectures de les 10 h i les 12 h.','A les 10 h i a les 12 h falten lectures. Revisa el valor de les 11 h.');break
 }
}


Object.assign(icons,{"BookA":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/><path d=\"m8 13 4-7 4 7\"/><path d=\"M9.1 11h5.7\"/></svg>","TextCursorInput":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6\"/><path d=\"M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7\"/><path d=\"M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1\"/><path d=\"M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1\"/><path d=\"M9 6v12\"/></svg>","Contrast":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 18a6 6 0 0 0 0-12v12z\"/></svg>","Scan":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/></svg>","PanelTopOpen":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"m15 14-3 3-3-3\"/></svg>","MonitorSmartphone":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8\"/><path d=\"M10 19v-3.96 3.15\"/><path d=\"M7 19h5\"/><rect width=\"6\" height=\"10\" x=\"16\" y=\"12\" rx=\"2\"/></svg>","ListFilter":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 5h20\"/><path d=\"M6 12h12\"/><path d=\"M9 19h6\"/></svg>","SearchX":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/></svg>","Keyboard":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/></svg>","Anchor":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6v16\"/><path d=\"m19 13 2-1a9 9 0 0 1-18 0l2 1\"/><path d=\"M9 11h6\"/><circle cx=\"12\" cy=\"4\" r=\"2\"/></svg>","ChartBar":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16h8\"/><path d=\"M7 11h12\"/><path d=\"M7 6h3\"/></svg>","ChartNoAxesCombined":"<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/></svg>"})
lessons.push(...[
  [
    "D1",
    "1",
    "Mantenir el mateix nom per a cada concepte",
    "Si un concepte canvia de nom entre la consigna i la resposta, pot semblar que es tracta de dues idees diferents. La coherència del vocabulari evita aquest dubte.",
    "La pregunta parla de consumidors primaris, però l’opció diu \"Herbívor\". Per encertar-la, l’alumnat ha de relacionar els dos termes a més d’entendre la cadena alimentària.",
    "Quan la categoria té el mateix nom a la pregunta i a les opcions, l’alumnat pot centrar-se en què menja el conill per classificar-lo.",
    "Crea una activitat web de classificació. Fes servir els mateixos noms de categoria al llarg de tota l’activitat, també al solucionari."
  ],
  [
    "D2",
    "1",
    "Mantenir visibles les etiquetes dels camps",
    "Quan el nom del camp desapareix en començar a escriure, és fàcil oblidar què s’hi demanava. Les etiquetes i les unitats han de continuar visibles mentre es revisa la resposta.",
    "Un cop escrits els nombres, ja no es veu quina casella correspon als metres. Si l’alumnat intercanvia la distància i el temps, li costarà detectar-ho.",
    "Les unitats al costat dels camps plens permeten comprovar què representa cada valor abans de calcular la velocitat.",
    "Dissenya un registre web d’observacions. Situa les etiquetes fora de les caselles i deixa les unitats visibles al costat de cada mesura mentre l’alumnat hi escriu."
  ],
  [
    "D3",
    "2",
    "Assegurar el contrast a la pantalla de l’aula",
    "La projecció pot atenuar els colors. Des del fons de l’aula s’han de poder llegir les xifres més petites i distingir els botons.",
    "Amb poc contrast, la coma decimal es pot confondre amb el fons. Llegir malament les dècimes pot fer triar un fragment que supera els 30 segons.",
    "Les dècimes es distingeixen bé i l’alumnat pot comparar les durades amb el límit de temps, fins i tot quan la diferència és petita.",
    "Prepara una pàgina web amb una pregunta i les dades necessàries per respondre-la. Tria colors que permetin distingir del fons fins i tot les xifres petites quan es projecti."
  ],
  [
    "D4",
    "2",
    "Distingir el focus del teclat de la resposta triada",
    "El focus indica quin control s’activarà amb el teclat. Ha de tenir un aspecte diferent del de la resposta seleccionada perquè moure’s entre opcions no sembli un canvi de resposta.",
    "Si es perd de vista el contorn mentre es prem el tabulador, es pot activar una nota diferent de la que s’havia identificat a l’escala.",
    "El contorn permet seguir el desplaçament del teclat i confirmar que s’ha arribat a la nota desitjada abans de prémer Retorn.",
    "Programa una pregunta interactiva amb diverses opcions. Indica amb un contorn on és el focus del teclat i amb una marca de verificació quina resposta s’ha seleccionat."
  ],
  [
    "D5",
    "3",
    "Oferir pistes sense tapar la pregunta",
    "Una pista opcional permet intentar la tasca sense ajuda. Quan s’obre, la pregunta ha de continuar a la vista perquè es puguin relacionar totes dues.",
    "Veure el procediment d’entrada permet seguir els passos sense decidir què s’ha de restar. Una resposta correcta pot amagar que l’alumnat encara no sap plantejar el problema.",
    "Amb la pista tancada, l’alumnat pot decidir com repartir el cost. Si s’encalla, pot consultar el primer pas sense perdre de vista les dades.",
    "Crea un repte web amb dues pistes que es puguin obrir per separat. Fes que la primera orienti l’atenció i la segona suggereixi com començar. Mantén la pregunta visible."
  ],
  [
    "D6",
    "3",
    "Mostrar la tasca a la primera pantalla",
    "La primera pantalla ha de permetre entendre la tasca i localitzar les dades imprescindibles. Quan falta espai, la informació complementària pot anar més avall sense reduir la lletra.",
    "Com que la pregunta queda fora de la primera pantalla, l’alumnat pot llegir tota la història dels mapes sense saber quina informació necessita per calcular la distància.",
    "En obrir la pàgina, l’alumnat veu la pregunta i l’escala abans del text històric. Pot començar el càlcul sense desplaçar la pàgina per trobar les dades.",
    "Dissenya una activitat web que es pugui començar sense desplaçar la pantalla. Posa les dades imprescindibles al costat de la pregunta i deixa l’ajuda en un apartat desplegable."
  ],
  [
    "D7",
    "3",
    "Mostrar només els camps de l’opció triada",
    "Un camp visible pot semblar obligatori. Si només apareixen els camps que corresponen a l’opció triada, queda més clar quina informació cal donar.",
    "El camp de l’editorial pot fer pensar que cal omplir-lo també per a una pàgina web. L’alumnat pot perdre temps buscant una dada que no se li demana.",
    "En triar el tipus de font, només queden els camps pertinents. Això ajuda a identificar quina informació cal recollir per poder-la tornar a consultar.",
    "Prepara un formulari web amb diverses maneres de presentar el treball. Mostra només els camps necessaris per a l’opció triada i conserva les respostes si se’n tria una altra."
  ],
  [
    "D8",
    "4",
    "Oferir una sortida quan la cerca no dona resultats",
    "Quan una cerca no dona resultats, saber quins filtres hi ha actius ajuda a entendre el motiu. Una opció per retirar-los permet reprendre la tasca.",
    "Una llista buida no permet distingir si la cerca ha fallat o si no hi ha registres. L’alumnat podria concloure que al pati no hi ha amfibis.",
    "L’avís aclareix que el cens no recull observacions d’amfibis. Treure el filtre permet consultar la resta de registres i interpretar què s’ha observat realment.",
    "Prepara un catàleg web amb filtres. Quan una combinació no doni resultats, indica quins filtres s’han aplicat i permet treure’n un sense perdre els altres."
  ],
  [
    "D9",
    "4",
    "Permetre resoldre l’activitat amb el teclat",
    "Poder resoldre i corregir l’activitat només amb el teclat exigeix que tots els controls siguin accessibles i que el focus els recorri en un ordre lògic.",
    "Qui necessita el teclat no pot seleccionar les paraules. Encara que sàpiga construir la pregunta, no té manera de demostrar-ho.",
    "Amb el tabulador i la tecla de retorn es pot triar cada paraula. L’opció de desfer permet corregir l’ordre sense haver de començar de nou.",
    "Crea una activitat web per ordenar quatre elements amb el teclat. Indica la posició de cada element després de moure’l. Permet desfer qualsevol canvi abans de comprovar l’ordre."
  ],
  [
    "DA",
    "4",
    "Evitar que les pistes desplacin els botons",
    "Si una pista o un missatge d’error desplaça les opcions, l’alumnat pot prémer una resposta per equivocació. Reservar espai per al missatge manté els controls al seu lloc.",
    "Quan apareix la pista, la segona opció es desplaça. Qui va a corregir el verb pot prémer un espai buit i pensar que la resposta no funciona.",
    "L’espai reservat a la pista manté el verb al mateix lloc. L’alumnat pot rellegir el subjecte i corregir la concordança sense tornar a buscar l’opció.",
    "Prepara una pregunta de tria múltiple al web amb una pista. Reserva espai per a les explicacions perquè cap botó canviï de lloc quan aparegui la pista o la correcció."
  ],
  [
    "DB",
    "5",
    "Fer començar a zero l’eix del gràfic de barres",
    "En un gràfic de barres, la llargada de cada barra indica una quantitat. Si l’eix no comença a zero, una diferència petita pot semblar molt gran. Per interpretar-la, cal conèixer l’escala i les unitats.",
    "L’eix comença a 90. Per això la barra de 110 peces sembla el doble de llarga que la de 100 i pot fer pensar que un grup té el doble de peces.",
    "Amb l’eix a zero, la llargada de les barres respecta la proporció entre els grups. L’alumnat pot contrastar la petita diferència que veu amb les 10 peces que obté restant.",
    "Construeix al web un gràfic de barres amb quatre quantitats properes. Fes servir una escala que comenci a zero i tingui intervals iguals. Indica la unitat a l’eix perquè l’alumnat pugui expressar la diferència entre el valor més alt i el més baix."
  ],
  [
    "DC",
    "5",
    "Mostrar quan falten dades en un gràfic",
    "Un buit al gràfic indica que falta una mesura. Unir els punts a banda i banda podria suggerir que sabem què va passar entremig. Les estimacions s’han de distingir de les dades observades.",
    "La línia travessa hores en què el sensor no va registrar cap valor. L’alumnat pot interpretar com a temperatures mesurades les que només podria estimar.",
    "Els buits separen la lectura de les 11 h de les hores sense registre. Així es pot identificar el valor de 16 °C sense suposar què va passar abans o després.",
    "Representa al web set moments en un gràfic. Deixa dues mesures sense registrar i un punt aïllat entre els dos buits. Demana què es pot saber del gràfic i què només es pot estimar."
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
    "Llegeix la cadena i assigna al conill el paper que li correspon. Compara els noms de les opcions."
  ],
  "D2": [
    "6è de primària",
    "Educació física",
    "Anota una cursa de 60 metres en 12 segons i comprova la velocitat mitjana. Les unitats han de quedar visibles després d’escriure els valors."
  ],
  "D3": [
    "6è de primària",
    "Música",
    "Tria el fragment més llarg que càpiga en un espai de 30 segons. Les durades s’expressen en segons."
  ],
  "D4": [
    "6è de primària",
    "Música",
    "Prem el tabulador fins a arribar a la tercera nota de l’escala de do major. Confirma-la amb Retorn. Amb pantalla tàctil, toca la nota."
  ],
  "D5": [
    "5è de primària",
    "Matemàtiques",
    "Calcula quant ha de pagar cadascú per la sortida. La pista es pot consultar en cas de dubte."
  ],
  "D6": [
    "6è de primària",
    "Geografia",
    "Desplaça el full si cal i calcula la distància real entre els dos pobles. Compara on trobes l’escala."
  ],
  "D7": [
    "6è de primària",
    "Biblioteca escolar",
    "Tria una font web i introdueix-ne l’adreça. Passa a llibre i torna a web. Comprova si es conserva el valor."
  ],
  "D8": [
    "4t de primària",
    "Medi natural",
    "Cerca amfibis al cens del pati. Torna a veure totes les observacions sense reiniciar el consell."
  ],
  "D9": [
    "6è de primària",
    "Llengua catalana",
    "Forma una pregunta amb les quatre peces. Compara l’ús del teclat amb la selecció tàctil."
  ],
  "DA": [
    "3r de primària",
    "Català",
    "Prem la primera opció i observa què passa amb la segona. Després corregeix la frase."
  ],
  "DB": [
    "6è de primària",
    "Matemàtiques",
    "Quantes peces més té el grup B que el grup A? Dades simulades."
  ],
  "DC": [
    "6è de primària",
    "Medi natural",
    "El sensor ha fallat dues vegades. Quina temperatura va registrar a les 11 h? Compara què es pot afirmar a partir de cada gràfic. Dades simulades."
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
 const more=wcag[id]?'<a href="https://www.w3.org/WAI/WCAG22/Understanding/'+wcag[id]+'.html" target="_blank" rel="noopener noreferrer">W3C, WCAG 2.2</a>':id==='DB'?'<a href="https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines" target="_blank" rel="noopener noreferrer">Office for National Statistics, Axes and gridlines</a>':''
 return 'Font: <a href="https://github.com/gwevans/skills/blob/0215c2b578d84263fdcf993e3200d635beeb04e6/skills/deslop-ui/SKILL.md" target="_blank" rel="noopener noreferrer">Grant Evans</a>.'+(more?' Criteri complementari de '+more+'.':'')
}
