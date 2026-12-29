const byId=id=>document.getElementById(id)
function blocks(n,k,y){
 let cells=''
 for(let i=0;i<n;i++){
 const x=18+320*i/n
 cells+='<rect x="'+(x+1)+'" y="'+y+'" width="'+(320/n-2)+'" height="46" rx="3" fill="'+(i<k?'#2856d5':'#e0e6f3')+'"/>'
 }
 return cells
}
function diagram(h,label,svg){
 return '<svg class="fraction" viewBox="0 0 356 '+h+'" role="img" aria-label="'+label+'" font-family="Manrope, sans-serif" font-size="15" font-weight="750" fill="#192a4a" text-anchor="middle">'+svg+'</svg>'
}
function strip(n,k,labels=false){
 return diagram(labels?120:60,k+' parts blaves de '+n+' parts iguals',blocks(n,k,labels?38:7)+(labels?
 '<path d="M19 33v-7H177v7M19 89v7h318v-7" stroke="#264bb5" fill="none" stroke-width="2"/><text x="98" y="18">2 parts blaves</text><text x="178" y="115">4 parts iguals en total</text>':''))
}
function comparison(mode=''){
 const labels=mode==='labels',far=mode==='far',line=mode==='line'
 return diagram(176,'Una meitat i dos quarts ocupen la mateixa longitud.'+(line?' Una guia vertical en marca el límit.':''),
 blocks(2,1,25)+blocks(4,2,106)+
 (labels||far?'<text x="98" y="54" fill="white">'+(far?'A':'1/2')+'</text><text x="58" y="135" fill="white">'+(far?'B':'2/4')+'</text>':'')+
 (line?'<path stroke="#b14007" stroke-width="3" stroke-dasharray="5 3" d="M178 20V158"/><path fill="#b14007" d="M170 8h16l-8 12zm0 160h16l-8-12z"/><text x="178" y="94" fill="#963208" stroke="white" stroke-width="6" paint-order="stroke">Mateix límit</text>':''))
}
if(byId('exercise')){
 let better=true,checked=false
 const form=byId('exercise'),feedback=byId('feedback')
 function showExercise(){
  const v=new FormData(form).get('value')
  const correct=v==='2/4'
  byId('strip').innerHTML=strip(4,2,better&&checked&&!!v)
  byId('submitAnswer').textContent=better?'Comproveu la resposta':'D’acord'
  byId('takeaway').textContent=better?'El botó explica l’acció. La pista relaciona els nombres de la fracció amb el dibuix.':'El botó no diu què passarà. Si falleu, el missatge no indica què cal revisar.'
  feedback.textContent=!checked?'':!v?'Trieu una de les tres fraccions.':!better?correct?'Correcte.':'Incorrecte.':correct?'Correcte! Dues de les quatre parts són blaves. Juntes formen la meitat.':v==='1/4'?'Heu comptat un sol bloc blau. Mireu el bloc del costat i torneu-ho a provar.':'Hi ha dues parts grises. Compteu només les blaves i torneu-ho a provar.'
  feedback.className=checked&&v?(correct?'right':'retry'):''
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mode===Number(better)))
 }
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{better=b.dataset.mode==='1';showExercise()})
 form.onchange=()=>{checked=false;showExercise()}
 form.onsubmit=e=>{e.preventDefault();checked=true;showExercise()}
 showExercise()
}
const checks=[...document.querySelectorAll('.checklist input')]
if(checks.length){
 const narration='Quan dividim cadascuna de les dues meitats en dues parts iguals, obtenim quatre parts en total. Dues queden pintades de blau. La superfície pintada és la mateixa.'
 function lab(i,draw,labels){
  const area=byId('board'+i),controls=byId('controls'+i)
  let state=false
  const b=document.createElement('button')
  area.before(controls)
  b.className='primary'
  if(i===4)b.id='split'
  controls.append(b)
  function paint(){
   area.innerHTML=draw(state)
   b.textContent=labels[+state]
   if(i===3&&!state)area.querySelector('button').onclick=e=>{
    const f=area.querySelector('.sheet')
    f.hidden=!f.hidden
    area.querySelector('.otherSheet').hidden=!f.hidden
    e.target.textContent=f.hidden?'Torneu a la consigna':'Passeu al dibuix'
   }
   if(i===6&&state)area.querySelectorAll('button').forEach(answer=>answer.onclick=()=>{
    area.querySelector('[role=status]').innerHTML=answer.value==='2'?'Correcte! En dividir cada terç en dos, la part blava ocupa dos sisens.'+strip(6,2):'Cada terç es divideix en dues parts. Quantes parts blaves hi haurà si només pintem un terç?'
   })
  }
  b.onclick=()=>{state=!state;paint()}
  paint()
 }
 lab(0,on=>'<strong>Quina barra té més superfície blava?</strong>'+(on?'':'<div class="extra"><img src="braies.jpg" alt="Llac de muntanya" width="640" height="427"><b>Un repte d’altura!</b></div>')+comparison()+(on?'':'<small>Foto de <a href="https://unsplash.com/@lucabravo">Luca Bravo</a> a <a href="https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg">Unsplash</a> (<a href="https://unsplash.com/license">llicència Unsplash</a>).</small>'),['Traieu la decoració','Recupereu la decoració'])
 lab(1,on=>'<strong>On acaba la part blava?</strong>'+comparison(on?'line':'')+(on?'Les dues zones blaves arriben fins a la meitat.':''),['Mostreu la guia','Amagueu la guia'])
 lab(2,on=>comparison(on?'labels':'far')+(on?'':'<p>A = una meitat (1/2)<br>B = dos quarts (2/4)</p>'),['Acosteu les etiquetes','Separeu les etiquetes'])
 lab(3,on=>on?'<b>Quantes parts grises queden?</b>'+strip(4,2):'<div class="sheet"><small>Full 1 de 2</small><p>Quantes parts grises queden al dibuix del full següent?</p></div><div class="otherSheet" hidden><small>Full 2 de 2</small>'+strip(4,2)+'</div><button>Passeu al dibuix</button>',['Reuniu la pregunta i el dibuix','Separeu els fulls'])
 lab(4,on=>'<div id="phase">'+(on?strip(4,2):strip(2,1))+'</div><p aria-live="polite">'+(on?'"Dividim cada meitat en dos. Ara hi ha dos quarts blaus."':'"Pintem una de les dues meitats."')+'</p>',['Dividiu cada meitat en dos','Torneu a les dues meitats'])
 lab(5,on=>comparison('labels')+(on?'':'<p>'+narration+'</p>'),['Traieu el paràgraf de la diapositiva','Recupereu el paràgraf'])
 byId('board5').insertAdjacentHTML('afterend','<details><summary>Text de suport per a la narració</summary>'+narration+'</details>')
 lab(6,on=>on?'<strong>Quants sisens equivalen a un terç?</strong>'+strip(3,1)+'<div class="answerRow">'+[1,2,3].map(n=>'<button value="'+n+'">'+n+'/6</button>').join('')+'</div><div role="status"></div>':'<strong>Com passem de mitjos a quarts?</strong>'+comparison('labels')+'<p>Cada part es divideix en dos. Es dupliquen tant les parts blaves com el nombre total de parts.</p><strong>1/2 = (1 × 2)/(2 × 2) = 2/4</strong>',['Practiqueu amb terços','Torneu al model resolt'])
 function updateChecks(){
  const count=checks.filter(c=>c.checked).length
  document.querySelector('progress').value=count
  byId('total').textContent=count+' de 7 aspectes revisats'
  byId('pending').disabled=count===7
 }
 checks.forEach(c=>c.onchange=updateChecks)
 byId('restart').onclick=()=>{checks.forEach(c=>c.checked=false);updateChecks()}
 updateChecks()
 const links=[...document.querySelectorAll('.lab nav a')]
 function follow(){
  const id=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=110).pop()||links[0]
  links.forEach(a=>a.setAttribute('aria-current',a===id?'location':'false'))
 }
 addEventListener('scroll',follow,{passive:true})
 follow()
}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const text=b.id==='pending'?'Reviseu aquest material segons els criteris següents i proposeu una millora per a cada punt pendent.\n'+checks.filter(c=>!c.checked).map(c=>'- '+c.parentElement.textContent).join('\n'):b.previousElementSibling.innerText
 try{await navigator.clipboard.writeText(text)}
 catch{
  const area=document.createElement('textarea')
  area.value=text
  b.before(area)
  area.select()
  if(!document.execCommand('copy')){b.textContent='Copieu el text seleccionat';return}
  area.remove()
  b.focus()
 }
 const original=b.innerHTML
 b.textContent='Copiat'
 b.disabled=true
 setTimeout(()=>{b.innerHTML=original;b.disabled=!!checks.length&&checks.every(c=>c.checked)},1600)
})
