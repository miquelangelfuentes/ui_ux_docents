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
 try{
  const values=JSON.parse(localStorage.revisio19||'[]')
  checks.forEach((c,i)=>c.checked=c.checked||values[i]===true)
 }catch{}
 function updateChecks(){
  try{localStorage.revisio19=JSON.stringify(checks.map(c=>c.checked))}catch{}
  const count=checks.filter(c=>c.checked).length
  document.querySelector('progress').value=count
  byId('total').textContent=count+' de '+checks.length+' aspectes revisats'
  byId('pending').disabled=count===checks.length
 }
 checks.forEach(c=>{c.onchange=updateChecks;c.disabled=false})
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
