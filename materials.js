;(()=>{
const lookup=s=>document.querySelector(s)
const svg=(alt,h,body)=>'<svg viewBox="0 0 360 '+h+'" class="learningArt" role="img" aria-label="'+alt+'" font-family="Manrope, sans-serif" font-size="16" fill="#172747">'+body+'</svg>'
function bars(names,values,max,unit,direct=true){
 return svg(unit+'. '+names.map((n,i)=>n+' '+values[i]).join(', '),174,
 Array.from({length:max===24?7:5},(_,i)=>i*4/(max===24?6:4)).map(i=>'<path stroke="#bccadb" d="M'+(88+i*59)+' 12v130"/><text x="'+(88+i*59)+'" y="165" text-anchor="middle">'+Math.round(i*max/4)+'</text>').join('')+
 values.map((v,i)=>{const y=i*44+15,w=v/max*236
 return '<text x="0" y="'+(y+21)+'">'+names[i]+'</text><rect x="88" y="'+y+'" width="'+w+'" height="30" fill="#2851c4"/>'+(direct?'<text x="'+(80+w)+'" y="'+(y+21)+'" fill="white" text-anchor="end" font-weight="800">'+v+'</text>':'')}).join(''))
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
   wording:precise?['La pregunta especifica dilluns i dimarts.','Com que tothom compara els mateixos dies, es pot comprovar si l’alumnat sap calcular la diferència.']:['La pregunta no diu quins dies cal comparar.','Segons els dies triats, la diferència pot ser de 4 o de 8 llibres. Si només s’accepta el 8, es pot donar per errònia una resta ben feta.'],
   values:direct?['Cada barra porta el nombre de llibres.','Si l’objectiu és practicar la resta, tenir els valors a la vista permet centrar-se en el càlcul.']:['Els valors es llegeixen a l’eix del gràfic.','Si l’alumnat llegeix malament l’escala, pot obtenir un resultat incorrecte encara que sàpiga restar.'],
   help:help?['La pista es pot desplegar sota el gràfic.','Qui s’encalla pot consultar com començar el càlcul. Els altres alumnes poden decidir quina operació cal fer sense veure la pista.']:['La fitxa no inclou cap pista.','Qui entén el gràfic però no sap com començar el càlcul pot necessitar que algú li indiqui el primer pas.']
  }
  const [ui,ux]=notes[change]
  lookup('#interface').textContent=ui
  lookup('#experience').textContent=ux
  if(change==='wording')feedback.textContent=''
 }
 lookup('#settings').onchange=e=>refresh(e.target.id)
 answer.oninput=()=>feedback.textContent=''
 library.onsubmit=e=>{
  e.preventDefault()
  const n=Number(answer.value.trim().replace(',','.'))
  const precise=lookup('#wording').checked
  feedback.textContent=!answer.value.trim()||!Number.isFinite(n)?'Escriu la diferència amb xifres.':n===8?'Entre dilluns i dimarts hi ha 8 llibres de diferència. 20 − 12 = 8.':!precise&&n===4?'Entre dimarts i dimecres hi ha 4 llibres de diferència. La pregunta també admet altres respostes.':precise?'Dimarts se’n van prestar 20 i dilluns, 12. Calcula quants llibres falten per passar de 12 a 20.':'Fixa’t en els dos dies que has triat. Resta el valor més petit del més gran.'
 }
 refresh('wording')
}

window.routeDrawing=()=>svg('De nord a sud hi ha el refugi, el llac i l’estació.',205,'<rect width="360" height="205" fill="#eaf4e5"/><path d="M24 96Q83 53 198 88T305 121Q196 122 73 135Z" fill="#acddec"/><path d="M127 32V172" stroke="#516448" stroke-width="3" stroke-dasharray="6 4"/><path d="M113 28l14-13 14 13v13h-28Z" fill="#99512b"/><rect x="117" y="160" width="20" height="20" fill="#314e74"/><text x="150" y="36">Refugi</text><text x="150" y="107">Llac</text><text x="150" y="176">Estació</text><text x="308" y="33">N</text><path d="M314 70V40l-6 10m6-10 6 10" stroke="#16377a" stroke-width="3" fill="none"/>')
})()
