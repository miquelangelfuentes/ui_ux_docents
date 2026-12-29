;(()=>{
const editIcon="<svg aria-hidden=\"true\" class=\"l\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z\"/><path d=\"M14.487 7.858A1 1 0 0 1 14 7V2\"/><path d=\"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516\"/><path d=\"M8 18h1\"/></svg>"
const materials={
  "11": [
    "Textures en un collage",
    "triar una tècnica per representar textures",
    "Disposeu de llapis, retalls de paper i fang.",
    "Feu el retrat d’una persona amb retalls. Trieu dues textures per representar els cabells i la roba. Expliqueu per què les heu triades."
  ],
  "12": [
    "Com és el gat?",
    "relacionar cada adjectiu amb el nom que descriu",
    "El gat gris dorm al coixí tou.",
    "Subratlleu els dos adjectius. Uniu cadascun amb el nom que descriu."
  ],
  "13": [
    "Com s’escriu plaça?",
    "revisar l’ús de la ce trencada",
    "En rellegir el dictat hi trobeu aquesta frase. \"La plasa és plena.\"",
    "Corregiu només la paraula mal escrita. Escriviu una altra paraula amb ç."
  ],
  "14": [
    "Els gremis medievals",
    "explicar què tenien en comú els membres d’un gremi",
    "A les ciutats medievals, els artesans d’un mateix ofici s’agrupaven en gremis.",
    "Un sabater, una teixidora i un altre sabater treballen al mateix carrer. Quins dos podrien pertànyer al mateix gremi? Justifiqueu-ho."
  ],
  "15": [
    "Un resum per a la biblioteca",
    "distingir la idea principal dels detalls",
    "La classe ha recollit llibres per a la biblioteca. Divendres, tres alumnes els han ordenat per temes i n’han fet un catàleg.",
    "Resumiu la notícia en una frase. Quin detall heu deixat fora? Expliqueu per què."
  ],
  "16": [
    "On té lloc la fotosíntesi?",
    "relacionar els orgànuls cel·lulars amb la seva funció",
    "En una cèl·lula d’una fulla hi ha nucli, cloroplasts i mitocondris.",
    "Indiqueu en quin orgànul té lloc la fotosíntesi. Què hi fa la clorofil·la?"
  ],
  "17": [
    "El paisatge del llac de Braies",
    "distingir elements naturals i construccions en un paisatge",
    "Observeu la fotografia del llac de Braies.",
    "Localitzeu una massa d’aigua, una zona de vegetació i una construcció. Què us indica que hi ha intervingut algú?"
  ],
  "18": [
    "Mar i cel",
    "identificar una obra teatral i el seu autor",
    "Mar i cel és una obra de teatre d’Àngel Guimerà. A la cartellera de l’institut hi falta la informació de l’obra.",
    "Redacteu una entrada per a la cartellera amb el títol, el gènere i l’autor. Com distingiríeu una acotació del diàleg?"
  ],
  "19": [
    "El bosc adormit",
    "ordenar dos fets d’una narració",
    "A la pàgina 3 la guineu treu el cap del cau. A la pàgina 4 un mussol obre els ulls.",
    "Quin animal apareix primer? Expliqueu què passa amb les paraules \"primer\" i \"després\"."
  ],
  "21": [
    "Doblem el resultat",
    "fer servir el doble per calcular un producte",
    "En tres files de vuit cadires hi caben 24 persones.",
    "Quantes persones caben en sis files iguals? Expliqueu com ho heu calculat a partir de 24."
  ],
  "22": [
    "El ritme del cor",
    "interpretar les pulsacions d’un compàs",
    "El cor assaja un fragment de quatre compassos de quatre per quatre. Cada negra dura una pulsació.",
    "Marqueu les pulsacions amb les mans i accentueu la primera de cada compàs. Quantes pulsacions heu fet?"
  ],
  "23": [
    "Què sabem del temps que fa al pati?",
    "valorar si una dada permet descriure la temperatura actual",
    "El termòmetre va marcar 18 °C el 12 de maig a les 10 h. Avui és 13 de maig.",
    "Podem afirmar que ara hi ha 18 °C? Indiqueu quina mesura falta i com n’anotaríeu la data i l’hora."
  ],
  "24": [
    "El secret de la Mina",
    "localitzar una informació explícita en un fragment",
    "La Mina va apartar el quadre i va trobar una porta secreta. Tenia la clau a la mà.",
    "Què amagava el quadre? Copieu les paraules que justifiquen la resposta."
  ],
  "25": [
    "Busquem els factors de 63",
    "trobar el factor desconegut d’una multiplicació",
    "Hi ha 63 cromos per repartir en grups de 7.",
    "Quants grups podeu fer? Completeu 7 × ___ = 63 i comproveu-ho amb la taula del set."
  ],
  "26": [
    "La taula del set",
    "resoldre una multiplicació i comprovar el resultat",
    "A cada taula hi ha 7 llapis. A l’aula hi ha 8 taules.",
    "Quants llapis hi ha en total? Comproveu el resultat sumant dues vegades el que hi ha en quatre taules."
  ],
  "27": [
    "La temperatura a la muntanya",
    "calcular la diferència entre una temperatura positiva i una de negativa",
    "Al gener es mesuren 4 °C a la vall i −3 °C al cim de la mateixa muntanya.",
    "Representeu les dues temperatures en una recta numèrica. Quants graus les separen?"
  ],
  "28": [
    "Un circuit per parelles",
    "planificar una seqüència d’exercicis amb el material disponible",
    "Cada parella té una corda i una pilota. Cal fer dues voltes al circuit.",
    "Proposeu un exercici amb cada objecte. Expliqueu en quin ordre els fareu i com repartireu els torns."
  ],
  "29": [
    "Què preferim llegir?",
    "calcular un percentatge a partir d’una votació",
    "En una votació simulada, dues persones han triat novel·la i una ha triat poesia.",
    "Calculeu el percentatge de vots de cada gènere. Expliqueu per què aquests tres vots no descriuen tota la classe."
  ],
  "31": [
    "Els raigs dels cràters lunars",
    "distingir una observació d’una interpretació",
    "Observeu la superfície de la Lluna a la fotografia.",
    "Localitzeu un cràter del qual surtin línies clares. Descriviu què veieu i formuleu una hipòtesi sobre com s’han format."
  ],
  "32": [
    "Una instrucció de taller",
    "traduir una instrucció sense alterar l’ordre de les accions",
    "Switch off the motor before cleaning the machine.",
    "Traduïu la frase al català. Quina acció cal fer primer? Subratlleu la paraula anglesa que indica l’ordre."
  ],
  "33": [
    "Control de la temperatura de l’aigua",
    "detectar una mesura fora de l’interval admès",
    "El protocol admet temperatures des de 7,5 °C fins a 8,5 °C, amb els dos límits inclosos.",
    "Marqueu el primer registre que cal revisar. Calculeu quantes dècimes de grau supera el límit."
  ],
  "34": [
    "Revisem el nus d’un conte",
    "relacionar el conflicte amb el desenllaç",
    "La Nora sent un soroll a les golfes. De sobte, surt corrents. Al final descobreix que era el gat.",
    "Reescriviu el nus del conte. Què veu o què sent la Nora perquè decideixi fugir?"
  ],
  "35": [
    "La reconstrucció d’una societat",
    "identificar una novel·la a partir de l’argument i situar-la dins d’un gènere",
    "A la novel·la de Manuel de Pedrolo, l’Alba i en Dídac sobreviuen a una catàstrofe. Podeu triar entre El petit príncep, Mecanoscrit del segon origen i Mar i cel.",
    "Identifiqueu l’obra. Quina pregunta sobre la reconstrucció de la societat plantejaríeu en un debat de classe?"
  ],
  "36": [
    "La Júlia i el pont",
    "deduir per què un personatge canvia de plans",
    "La Júlia va plegar el mapa. A l’altra banda del riu, el pont ja no hi era.",
    "Què li impedeix continuar el camí? Copieu la frase que us ha donat la pista i proposeu una altra ruta."
  ],
  "37": [
    "Sumem cinquens",
    "sumar fraccions amb el mateix denominador",
    "Una tira de paper té cinc parts iguals. En pintem dues de blau i una de verd.",
    "Dibuixeu la tira i escriviu la suma de les dues fraccions. Per què el denominador es manté?"
  ],
  "38": [
    "Del llac al refugi",
    "orientar un recorregut amb els punts cardinals",
    "En aquest plànol, el nord és a dalt.",
    "En quina direcció cal caminar per anar del llac al refugi? I per tornar a l’estació?"
  ],
  "39": [
    "Les parts d’una planta",
    "relacionar l’arrel, la tija i la fulla amb les seves funcions",
    "L’aigua entra a la planta per les arrels i arriba fins a les fulles a través de la tija.",
    "Dibuixeu una planta, escriviu el nom de cada part i marqueu amb fletxes el camí de l’aigua."
  ],
  "41": [
    "After the storm",
    "continuar una narració en anglès amb un verb en passat",
    "The sun came out after the storm.",
    "Afegiu una frase en anglès per explicar què va passar després. Subratlleu el verb en passat."
  ],
  "42": [
    "Multipliquem per nou",
    "calcular un producte a partir d’una desena",
    "En deu capses de sis retoladors hi ha 60 retoladors.",
    "Si traiem una capsa, quants retoladors queden? Expliqueu com heu calculat 9 × 6."
  ],
  "43": [
    "L’àrea del rectangle",
    "detectar una mesura impossible i calcular una àrea",
    "La base fa 5 cm. Al quadern hi consta una altura de −2 cm. En tornar-la a mesurar, obtenim 2 cm.",
    "Expliqueu per què cal descartar la primera mesura. Dibuixeu el rectangle i calculeu-ne l’àrea en centímetres quadrats."
  ],
  "44": [
    "La massa d’una mostra",
    "seleccionar una mostra tenint en compte la tolerància admesa",
    "La massa nominal és de 9,6 g i s’admet una tolerància de ±0,2 g.",
    "Calculeu els límits de l’interval admès. Quina mostra triaríeu? Justifiqueu-ho amb les mesures de la taula."
  ],
  "45": [
    "D’on prové l’energia de les plantes?",
    "distingir la font d’energia de les substàncies que utilitza la planta",
    "Una planta disposa d’aigua, diòxid de carboni i llum solar.",
    "Quin d’aquests tres elements aporta l’energia per fer la fotosíntesi? Expliqueu-ho amb una frase."
  ],
  "46": [
    "Qui troba la font?",
    "identificar a qui fa referència un pronom",
    "En Pol va deixar el mapa a la Berta. Ella va seguir el camí, va trobar la font i va tornar a casa just abans de ploure.",
    "Qui és la protagonista? Encercleu el nom que podríeu posar al lloc d’\"ella\"."
  ],
  "47": [
    "Què passaria al bosc?",
    "preveure un canvi en una cadena alimentària",
    "Les erugues mengen fulles i les mallerengues mengen erugues.",
    "Si hi ha menys mallerengues, quin animal tindrà menys depredadors? Què podria passar amb les fulles?"
  ],
  "48": [
    "Les ciutats d’Itàlia",
    "reconèixer la capital d’Itàlia i situar-la al mapa",
    "A l’atles hi trobareu Milà, Roma i Venècia.",
    "Quina ciutat és la capital? Cerqueu-la a l’atles i indiqueu si és al nord, al centre o al sud de la península Itàlica."
  ],
  "49": [
    "Construïm un rectangle",
    "triar els estris necessaris per dibuixar a escala",
    "Teniu un llapis, una goma i un regle.",
    "Dibuixeu un rectangle de 6 cm per 3 cm. Quins estris heu fet servir? Calia agafar-los en un ordre concret?"
  ],
  "51": [
    "Un eclipsi solar",
    "explicar la posició dels astres en un eclipsi solar",
    "L’esquema representa un eclipsi solar. Les distàncies i les mides no són a escala.",
    "Quin astre queda entre els altres dos? Assenyaleu l’ombra i expliqueu per què només es veu l’eclipsi des d’una part de la Terra."
  ],
  "52": [
    "Les capes del mar",
    "interpretar una secció del mar i reconèixer els límits del dibuix",
    "La secció diferencia tres zones del mar. No hi ha una escala numèrica de profunditat.",
    "Indiqueu quina zona travessa la sonda després de deixar la superfície. Podem saber a quants metres es troba? Justifiqueu-ho."
  ],
  "53": [
    "Animals del bosc i del mar",
    "classificar animals segons l’hàbitat",
    "En una sortida hem observat rastres de guineu al bosc. Des de la costa hem vist un dofí al mar.",
    "Agrupeu els animals segons l’hàbitat. Afegiu un altre exemple a cada grup i expliqueu per què l’hi heu posat."
  ],
  "54": [
    "Planifiquem el trajecte",
    "calcular l’hora d’arribada comptant una parada",
    "Sortim a les 8.05 h i fem una parada de 10 minuts en cada trajecte.",
    "Quina ruta permet arribar a les 9.00 h en punt? Anoteu l’hora d’arribada de les altres dues rutes."
  ],
  "55": [
    "Com es formen els núvols?",
    "distingir la condensació de l’evaporació i la precipitació",
    "Quan l’aire humit es refreda prou, el vapor d’aigua es converteix en gotetes.",
    "Quin procés forma les gotetes dels núvols? Trieu entre evaporació, condensació i precipitació. Expliqueu la tria."
  ],
  "56": [
    "Un experiment de germinació",
    "planificar una comparació en què només canviï una variable",
    "El primer grup de llavors rep 8 hores de llum i 20 ml d’aigua al dia. El segon grup rebrà 30 ml d’aigua al dia.",
    "Prepareu un segon grup per estudiar només l’efecte del reg. Quantes hores de llum ha de rebre? Justifiqueu-ho."
  ],
  "57": [
    "Què fa la Jana?",
    "identificar els verbs d’una frase",
    "La Jana corre pel parc i saluda els amics.",
    "Subratlleu els dos verbs. Com canviaria la frase si expliquéssiu què va passar ahir?"
  ],
  "58": [
    "El creixement de les mongeteres",
    "registrar les observacions de dues plantes sense confondre-les",
    "La mongetera A fa 8 cm i té 3 fulles. La B fa 12 cm i té 5 fulles.",
    "Anoteu les mesures de cada planta. Quina diferència d’alçària hi ha entre les dues?"
  ],
  "59": [
    "El paisatge sonor del pati",
    "descriure un so i identificar-ne la font",
    "Escolteu el pati durant un minut i trieu dos sons que es puguin distingir.",
    "Descriviu cada so i indiqueu què el produeix. Prepareu un guió breu per presentar els enregistraments."
  ],
  "1A": [
    "Com preparem el repàs?",
    "formular una pregunta de repàs i justificar-ne la resposta",
    "A llengua estudiem el verb. A ciències observem la germinació. A música treballem el compàs de quatre per quatre.",
    "Trieu una matèria. Redacteu una pregunta que es pugui respondre amb els apunts i prepareu-ne la solució per a una altra parella."
  ],
  "2A": [
    "Els rius i les poblacions",
    "relacionar el curs d’un riu amb la situació de les poblacions",
    "El mapa representa un territori fictici. La línia blava indica el curs del riu.",
    "Resseguiu el riu i identifiqueu la població més propera al curs d’aigua. Com ho heu comprovat?"
  ],
  "3A": [
    "Recomanem un llibre",
    "justificar una recomanació de lectura amb un exemple",
    "Penseu en l’últim llibre que heu llegit.",
    "Escriviu-ne el títol i recomaneu-lo a algú de classe. Trieu una escena que justifiqui la recomanació sense revelar el final."
  ],
  "4A": [
    "Emmarquem una fotografia",
    "calcular el radi interior d’un marc de gruix uniforme",
    "El marc de la fotografia fa 10 px de gruix. Les cantonades exteriors tenen un radi de 24 px.",
    "Quin radi han de tenir les cantonades de la fotografia? Dibuixeu-ne una i indiqueu les dues mides."
  ],
  "5A": [
    "On cercaríeu la informació?",
    "triar la font adequada per resoldre un dubte del projecte",
    "A Drive hi ha el guió, a YouTube hi ha una demostració i a Classroom hi ha els criteris d’avaluació.",
    "On comprovaríeu què s’avaluarà? On buscaríeu com es fa el procediment? Justifiqueu cada tria."
  ],
  "D1": [
    "La cadena alimentària",
    "classificar un consumidor primari segons la seva alimentació",
    "L’herba alimenta el conill i la guineu es menja el conill.",
    "Identifiqueu el productor i els dos consumidors. Per què el conill és un consumidor primari?"
  ],
  "D2": [
    "La cursa de seixanta metres",
    "calcular la velocitat mitjana i expressar-ne les unitats",
    "Una alumna recorre 60 metres en 12 segons.",
    "Anoteu la distància i el temps amb les unitats corresponents. Calculeu la velocitat mitjana en metres per segon."
  ],
  "D3": [
    "Muntem una falca de ràdio",
    "comparar durades amb precisió de dècimes de segon",
    "Disposeu de 30 segons. El fragment A dura 29,8 s, el B dura 30,2 s i el C dura 28,9 s.",
    "Quin és el fragment més llarg que hi cap sencer? Quant temps queda lliure?"
  ],
  "D4": [
    "L’escala de do major",
    "identificar la tercera nota d’una escala",
    "L’escala ascendent comença amb do, re, mi, fa, sol, la i si.",
    "Escriviu la tercera nota de l’escala. Canteu les tres primeres notes i indiqueu quina és la més aguda."
  ],
  "D5": [
    "El cost de la sortida",
    "repartir una despesa a parts iguals",
    "L’autocar costa 240 €. L’escola hi aporta 60 € i els 20 alumnes es reparteixen la resta.",
    "Quant ha de pagar cadascú? Escriviu les operacions i expliqueu què heu calculat primer."
  ],
  "D6": [
    "Dos pobles al mapa",
    "convertir una distància del mapa a quilòmetres",
    "Els dos pobles estan separats per 4 cm en un mapa a escala 1:50 000.",
    "Quina distància real els separa en quilòmetres? Mostreu com heu passat dels centímetres als quilòmetres."
  ],
  "D7": [
    "Documentem les fonts",
    "distingir les dades bibliogràfiques d’un llibre i d’un web",
    "Consulteu un llibre i una pàgina web que hàgiu utilitzat al treball de recerca.",
    "Anoteu l’autoria i el títol de cada font. Afegiu l’editorial del llibre i l’adreça del web. Quines dades comparteixen les dues fonts?"
  ],
  "D8": [
    "El cens del pati",
    "interpretar què significa l’absència d’observacions",
    "Al pati hem comptat 5 pardals, 2 merles i 18 formigues. No hi consta cap observació d’amfibis.",
    "Quants ocells hem observat? Podem assegurar que al pati no hi viu cap amfibi? Expliqueu per què."
  ],
  "D9": [
    "Una pregunta en anglès",
    "ordenar els elements d’una pregunta en anglès",
    "live / Where / you / do",
    "Ordeneu les quatre paraules per fer una pregunta i responeu-la en anglès amb un lloc inventat."
  ],
  "DA": [
    "Les orenetes",
    "fer concordar el verb amb el subjecte",
    "Les orenetes ___ sobre el pati.",
    "Completeu la frase amb \"vola\" o \"volen\". Com canvia el verb si escriviu \"L’oreneta\"?"
  ],
  "DB": [
    "La producció de dos torns",
    "calcular la variació percentual respecte del valor inicial",
    "En una simulació, el torn A produeix 100 peces i el torn B en produeix 110.",
    "Quantes peces més produeix el torn B? Quin percentatge representa l’augment respecte del torn A?"
  ],
  "DC": [
    "Quan falla el sensor",
    "distingir una mesura real d’una estimació",
    "El sensor ha registrat la temperatura cada hora, però hi ha dues lectures que falten. Les dades són simulades.",
    "Quina temperatura ha registrat a les 11 h? A quines hores falten dades? Expliqueu per què no podem posar un zero als buits."
  ],
  "P0": [
    "Quanta tanca ens cal?",
    "comparar perímetres de rectangles de la mateixa superfície",
    "L’hort A fa 6 m per 4 m i l’hort B fa 8 m per 3 m. Cal envoltar-los sense deixar obertures.",
    "Dibuixeu els dos horts. Calculeu quants metres de tanca necessita cadascun i expliqueu per què no coincideixen."
  ],
  "P1": [
    "Què fa la Jana?",
    "identificar el verb d’una frase",
    "La Jana recull fulles al parc. Els ocells petits canten cada matí.",
    "Subratlleu el verb de cada frase. Per a la primera, pregunteu-vos què fa la Jana. Proveu de resoldre la segona sense aquesta pista."
  ],
  "P2": [
    "El camí de l’aigua",
    "relacionar cada part de la planta amb la seva funció",
    "Observeu les parts de la planta i els noms que les identifiquen.",
    "Marqueu amb una fletxa el recorregut de l’aigua des de les arrels fins a les fulles. Quina part de la planta les comunica?"
  ],
  "P3": [
    "Where do you end up?",
    "seguir un itinerari a partir d’indicacions en anglès",
    "Start at the arrow. Go up two squares. Move one square to the right.",
    "Marqueu el recorregut al plànol i escriviu el nom del lloc on arribeu. Doneu indicacions en anglès per anar des del mateix punt fins al cafè."
  ],
  "P4": [
    "Quan s’encén la bombeta?",
    "relacionar el pas del corrent amb la posició de l’interruptor",
    "Observeu els dos circuits. En un, els contactes estan separats. En l’altre, es toquen.",
    "Resseguiu el camí del corrent i expliqueu per què s’encén la bombeta en un circuit i en l’altre no."
  ],
  "P5": [
    "La pluja de tardor",
    "calcular la part que representa la precipitació d’un mes respecte del trimestre",
    "El gràfic mostra dades simulades de tres mesos.",
    "Quin mes concentra la meitat de la pluja del trimestre? Justifiqueu la resposta amb un càlcul."
  ],
  "P6": [
    "Com canvia la variable total?",
    "seguir els canvis d’una variable en un bucle de Python",
    "En el primer exemple, total comença a zero. Si hi sumem 2, després 5 i finalment 1, els resultats parcials són 2, 7 i 8.",
    "Apliqueu el mateix procediment al codi següent. Anoteu el valor de total després de cada volta i expliqueu què passaria si poséssim total a zero dins del bucle."
  ],
  "intro": [
    "Els préstecs de la biblioteca",
    "comparar dues quantitats en un gràfic de barres",
    "El gràfic mostra quants llibres ha prestat la biblioteca cada dia. Les dades són simulades.",
    ""
  ]
}
const lookup=s=>document.querySelector(s)
const svg=(alt,h,body)=>'<svg viewBox="0 0 360 '+h+'" class="learningArt" role="img" aria-label="'+alt+'" font-family="Manrope, sans-serif" font-size="16" fill="#172747">'+body+'</svg>'
function bars(names,values,max,unit,direct=true){
 return svg(unit+'. '+names.map((n,i)=>n+' '+values[i]).join(', '),174,
 Array.from({length:max===24?7:5},(_,i)=>i*4/(max===24?6:4)).map(i=>'<path stroke="#bccadb" d="M'+(88+i*59)+' 12v130"/><text x="'+(88+i*59)+'" y="165" text-anchor="middle">'+Math.round(i*max/4)+'</text>').join('')+
 values.map((v,i)=>{const y=i*44+15,w=v/max*236
 return '<text x="0" y="'+(y+21)+'">'+names[i]+'</text><rect x="88" y="'+y+'" width="'+w+'" height="30" fill="#2851c4"/>'+(direct?'<text x="'+(80+w)+'" y="'+(y+21)+'" fill="white" text-anchor="end" font-weight="800">'+v+'</text>':'')}).join(''))
}
const prefix='ui-ux-docents:fitxa:v1:'
const temporary=new Map()
function readDraft(id){
 if(temporary.has(id))return temporary.get(id)
 try{
  const data=JSON.parse(localStorage.getItem(prefix+id))
  if(Array.isArray(data)&&data.length===3&&data.every(v=>typeof v==='string'))return data
 }catch{}
}
const library=lookup('#library')
const question=()=>lookup('#wording').checked?'Quants llibres més es van prestar dimarts que dilluns?':'Quina diferència hi ha entre els préstecs?'
const loans=direct=>bars(['Dilluns','Dimarts','Dimecres'],[12,20,16],24,'Llibres prestats',direct)
if(library){
 const feedback=lookup('#feedback'),answer=lookup('#answer')
 function refresh(change){
  const precise=lookup('#wording').checked,direct=lookup('#values').checked,help=lookup('#help').checked
  lookup('#question').textContent=question()
  lookup('#chart').innerHTML=loans(direct)
  lookup('#clue').hidden=!help
  if(!help)lookup('#clue').open=false
  const notes={
   wording:precise?['La pregunta especifica dilluns i dimarts.','Ara es pot saber quines dues barres cal comparar. Com ho explicaria l’alumnat?']:['La pregunta no diu quins dies cal comparar.','Si algú respon 4 i algú altre respon 8, poden tenir raó tots dos?'],
   values:direct?['Cada barra porta el nombre de llibres.','Es poden comparar les quantitats sense haver de llegir l’escala. Us interessa practicar la resta o la lectura de l’escala?']:['Els valors es llegeixen a l’eix del gràfic.','Com esbrina l’alumnat quants llibres es van prestar dilluns?'],
   help:help?['La pista es pot desplegar sota el gràfic.','L’alumnat pot intentar el càlcul abans de consultar l’ajuda. En quin moment la necessita?']:['La fitxa no inclou cap pista.','Observeu quina ajuda demana l’alumnat quan s’encalla.']
  }
  const [ui,ux]=notes[change]
  lookup('#interface').textContent=ui
  lookup('#experience').textContent=ux
  if(change==='wording')feedback.textContent=''
 }
 const controls=['wording','values','help'].map(id=>lookup('#'+id))
 try{
  const settings=JSON.parse(localStorage.getItem(prefix+'settings'))
  if(Array.isArray(settings)&&settings.length===3&&settings.every(v=>typeof v==='boolean'))controls.forEach((c,i)=>c.checked=settings[i])
 }catch{}
 lookup('#settings').onchange=e=>{
  refresh(e.target.id)
  try{localStorage.setItem(prefix+'settings',JSON.stringify(controls.map(c=>c.checked)))}catch{}
 }
 answer.oninput=()=>feedback.textContent=''
 library.onsubmit=e=>{
  e.preventDefault()
  const n=Number(answer.value.trim().replace(',','.'))
  const precise=lookup('#wording').checked
  feedback.textContent=!answer.value.trim()||!Number.isFinite(n)?'Escriviu la diferència amb xifres.':n===8?'Entre dilluns i dimarts hi ha 8 llibres de diferència. 20 − 12 = 8.':!precise&&n===4?'Entre dimarts i dimecres hi ha 4 llibres de diferència. La pregunta també admet altres respostes.':precise?'Dimarts se’n van prestar 20 i dilluns, 12. Quants en falten per passar de 12 a 20?':'Quins dies heu triat? Resteu el valor més petit del més gran.'
 }
 refresh('wording')
}
function table(rows){
 return '<table>'+rows.map((r,i)=>'<tr>'+r.map(v=>i?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')+'</table>'
}
function illustration(id){
 if(typeof recursosFitxes!=='undefined'&&Object.hasOwn(recursosFitxes,id))return recursosFitxes[id]
 if(id==='intro'&&!library){
  let settings=[]
  try{settings=JSON.parse(localStorage.getItem(prefix+'settings'))||[]}catch{}
  return loans(!!settings[1])+(settings[2]?'<p>Pista. Resteu la quantitat més petita de la més gran.</p>':'')
 }
 switch(id){
 case 'intro':return loans(lookup('#values').checked)+(lookup('#help').checked?'<p>Pista. Resteu la quantitat més petita de la més gran.</p>':'')
 case '58':return ['A','B'].map(n=>'<h3>Mongetera '+n+'</h3><p>Alçària (cm) _______　 Nombre de fulles _______</p>').join('')
 case '33':return table([['Dia de febrer','Temperatura'],['3','7,5 °C'],['4','8,0 °C'],['5','9,0 °C']])
 case '44':return table([['Mostra','Massa'],['Suro','9,5 g'],['Pedra calcària','10,0 g'],['Fusta','7,0 g']])
 case '54':return table([['Destinació','Mitjà','Temps'],['Olot','Bus','45 min'],['Barcelona','Tren','60 min'],['Vic','Cotxe','25 min']])
 case '2A':return mapLayers([true,true,true])
 case '51':return eclipse
 case '52':return depth(true)
 case '31':case '17':case '4A':return '<img src="'+(id==='31'?'lluna':'braies')+'.jpg" alt="'+(id==='31'?'Lluna plena amb cràters i ratlles clares':'Llac de Braies amb una cabana entre muntanyes')+'">'+credit(id)
 case '38':return svg('De nord a sud hi ha el refugi, el llac i l’estació.',205,'<rect width="360" height="205" fill="#eaf4e5"/><path d="M24 96Q83 53 198 88T305 121Q196 122 73 135Z" fill="#acddec"/><path d="M127 32V172" stroke="#516448" stroke-width="3" stroke-dasharray="6 4"/><path d="M113 28l14-13 14 13v13h-28Z" fill="#99512b"/><rect x="117" y="160" width="20" height="20" fill="#314e74"/><text x="150" y="36">Refugi</text><text x="150" y="107">Llac</text><text x="150" y="176">Estació</text><text x="308" y="33">N</text><path d="M314 70V40l-6 10m6-10 6 10" stroke="#16377a" stroke-width="3" fill="none"/>')
 case 'DB':case 'DC':return '<p>'+(id==='DB'?'Peces per torn':'Temperatura (°C) segons l’hora')+'</p>'+lookup('.good .plot').outerHTML
 case 'P2':return lookup('.plant svg').outerHTML.replace('</svg>','<g fill="#132443"><text x="12" y="53">Flor</text><text x="280" y="103">Fulla</text><text x="12" y="174">Tija</text><text x="280" y="238">Arrels</text></g></svg>')
 case 'P3':return '<div class="paperMap" lang="en">'+['Park','Museum','Library','Café','School','Shop','Bank','↑ Start','Pool'].map(w=>'<span>'+w+'</span>').join('')+'</div>'
 case 'P4':return [false,true].map(on=>svg(on?'Circuit tancat':'Circuit obert',112,'<g stroke="#172747" stroke-width="3" fill="none"><path d="M80 86H26V25H114L180 '+(on?25:5)+'M180 25H298V86H97M80 67v38M97 75v22"/><circle cx="298" cy="55" r="20" fill="'+(on?'#ffd43c':'white')+'"/><path d="M284 41l28 28m-28 0 28-28"/></g><text x="114" y="64">'+(on?'Contactes junts':'Contactes separats')+'</text>')).join('')
 case 'P5':return '<p>Precipitació mensual (mm)</p>'+bars(['Set.','Oct.','Nov.'],[35,90,55],100,'Pluja en mil·límetres')
 case 'P6':return '<pre lang="en">total = 0\nfor valor in [3, 6, 2]:\n    total += valor</pre>'
 default:return ''
 }
}
window.routeDrawing=()=>illustration('38')
const editor=document.createElement('dialog')
editor.id='editor'
editor.setAttribute('aria-labelledby','editorTitle')
editor.innerHTML=`<div class="editTop"><h2 id="editorTitle">Adapteu la fitxa</h2><button id="leave">Tanqueu</button></div>
<div class="editGrid">
<div class="editing">
<p id="goal"></p>
<label>Títol<input id="subject" maxlength="130"></label>
<label>Informació per a l’alumnat<textarea id="infoText" rows="4"></textarea></label>
<label>Consigna<textarea id="instruction" rows="4"></textarea></label>
<p id="draftState" role="status"></p>
<button type="button" id="restoreSheet">Restaureu la fitxa original</button>
<button class="primary" id="printSheet">Imprimiu o deseu en PDF</button></div>
<div class="paper"><h2></h2><p class="sourceText"></p><div class="resource"></div><p class="direction"></p><div class="space" aria-hidden="true"></div></div></div>`
document.body.append(editor)

function teacherRequest(id){
 const request=lookup('#request')
 if(!request||typeof lessons==='undefined')return
 const [name,objective,source,task]=materials[id]
 const [title,info,question]=readDraft(id)||[name,source,task]
 const guideline=lessons.find(l=>l[0]===id)[6]
 const asset=lookup('.good .plot, .good img, .good .art')||['38','44','54','33'].includes(id)
 request.textContent='Prepareu una activitat per al grup de '+tasks[id][0]+' amb el títol "'+title+'". Vull que l’alumnat aprengui a '+objective+'.\n\n'+info+'\n\nConsigna per a l’alumnat\n'+question+'\n\n'+guideline+(asset?' Feu servir les dades o la imatge de la fitxa. Si us falta algun element, demaneu-me’l.':'')
}
let editingId
const fields=['subject','infoText','instruction'].map(id=>lookup('#'+id))
const paper=editor.querySelector('.paper')
function preview(){
 const [name,info,task]=fields.map(el=>el.value)
 paper.querySelector('h2').textContent=name
 paper.querySelector('.sourceText').textContent=info
 paper.querySelector('.direction').textContent=task
 lookup('#printSheet').disabled=!name.trim()||!task.trim()
}
const restore=lookup('#restoreSheet')
const state=lookup('#draftState')
let original
function status(message){
 if(state.textContent!==message)state.textContent=message
}
function fill(values){
 fields.forEach((f,i)=>f.value=values[i])
 preview()
}
editor.oninput=()=>{
 const values=fields.map(el=>el.value)
 preview()
 restore.disabled=false
 try{
  localStorage.setItem(prefix+editingId,JSON.stringify(values))
  temporary.delete(editingId)
  status('Esborrany desat en aquest navegador.')
 }catch{
  temporary.set(editingId,values)
  status('No s’ha pogut desar l’esborrany. Si sortiu de la pàgina, perdreu els canvis.')
 }
}
restore.onclick=()=>{
 if(!confirm('Voleu recuperar el text original? S’esborraran els canvis d’aquesta fitxa.'))return
 try{
  localStorage.removeItem(prefix+editingId)
  temporary.delete(editingId)
  restore.disabled=true
  status('Heu recuperat la fitxa original.')
 }catch{
  temporary.set(editingId,null)
  status('S’ha recuperat el text original, però l’esborrany pot tornar a aparèixer quan obriu la pàgina.')
 }
 fill(original)
 fields[0].focus()
}
editor.onclose=()=>{if(typeof current!=='undefined'&&editingId===current)teacherRequest(current)}
lookup('#leave').onclick=()=>editor.close()
lookup('#printSheet').onclick=()=>{
 const printable=paper.cloneNode(true)
 printable.id='printable'
 document.body.append(printable)
 try{window.print()}finally{printable.remove()}
}
function openSheet(id,key,mode='edit'){
 editor.classList.toggle('viewOnly',mode==='view')
 lookup('#editorTitle').textContent=mode==='view'?'Vista prèvia':'Adapteu la fitxa'
 const [name,objective,source,task]=materials[id]
 editingId=key||(id==='intro'?id+(lookup('#wording').checked?'-precise':'-open'):id)
 lookup('#goal').textContent='L’objectiu és '+objective+'.'
 original=[name,source,id==='intro'?(editingId==='intro-precise'?'Quants llibres més es van prestar dimarts que dilluns?':'Quina diferència hi ha entre els préstecs?'):task]
 const saved=readDraft(editingId)
 fill(saved||original)
 restore.disabled=!saved
 status(temporary.has(editingId)?'Els canvis només es conserven en aquesta pàgina.':saved?'Heu recuperat l’esborrany desat en aquest navegador.':'Els canvis es desaran automàticament en aquest navegador.')
 paper.querySelector('.resource').innerHTML=illustration(id)
 paper.querySelector('.sourceText').lang=['32','41','P3'].includes(id)?'en':'ca'
 preview()
 if(mode==='print'){
  const img=paper.querySelector('img')
  if(img&&!img.complete)img.decode().catch(()=>{}).then(()=>lookup('#printSheet').click())
  else lookup('#printSheet').click()
  return
 }
 editor.showModal()
 editor.scrollTop=0
}
function action(container,id){
 const button=document.createElement('button')
 button.className='adaptButton'
 button.innerHTML=editIcon+'Adapteu la fitxa'
 button.onclick=()=>openSheet(id)
 container.append(button)
}
window.attachSheet=()=>{
 const id=current
 const host=lookup('#adapt')
 if(!id||!host)return
 const [name,objective,source,task]=materials[id]
 const goal=document.createElement('p')
 const title=document.createElement('strong')
 title.textContent=name+'. '
 goal.append(title,'L’objectiu és '+objective+'.')
 host.append(goal)
 action(host,id)
 teacherRequest(id)
}
if(lookup('#sheets')){
 window.sheetStore={prefix,temporary,materials,readDraft,openSheet,remove(key){
  localStorage.removeItem(prefix+key)
  temporary.delete(key)
 }}
}
if(library)action(lookup('#adapt'),'intro')
if(lookup('#reader'))window.attachSheet()
document.querySelectorAll('.lessons section.lesson').forEach((section,i)=>{
 const id='P'+i
 const host=document.createElement('div')
 host.className='principleSheet'
 const p=document.createElement('p')
 p.textContent='Prepareu una fitxa perquè l’alumnat pugui '+materials[id][1]+'.'
 host.append(p)
 action(host,id)
 section.querySelector('.experiment').before(host)
})
})()
