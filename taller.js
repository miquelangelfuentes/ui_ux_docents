const byId=id=>document.getElementById(id)
const delivery=byId('delivery')
if(delivery){
 const fields=delivery.querySelector('fieldset'),replay=byId('replay')
 function explain(ui,ux,message=''){
  byId('interface').textContent=ui
  byId('experience').textContent=ux
  byId('feedback').textContent=message
 }
 function start(){
  delivery.reset()
  fields.hidden=false
  byId('receipt').hidden=replay.hidden=true
  explain('Els noms i les extensions dels fitxers són visibles abans de triar.','Podeu identificar l’informe sense haver d’obrir cada fitxer?')
 }
 delivery.onchange=()=>explain('El cercle marcat indica quin fitxer heu triat. El botó permet lliurar-lo.','Un cop triat el fitxer, com sabeu si encara us falta fer algun pas?')
 delivery.onsubmit=e=>{
  e.preventDefault()
  const file=new FormData(delivery).get('file')
  if(file!=='report'){
   explain('Al costat de les opcions apareix un missatge que explica què cal corregir.','Podeu rectificar sense tornar a començar ni demanar ajuda?',file?'El fitxer triat és un document de Word. Trieu el PDF i torneu a prémer el botó.':'Trieu un fitxer abans de lliurar-lo.')
   delivery.querySelector('input[value=report]')?.focus()
   return
  }
  fields.hidden=true
  byId('receipt').hidden=replay.hidden=false
  explain('La confirmació mostra el nom del fitxer i l’estat del lliurament.','Què us confirma que el lliurament s’ha fet bé? Pregunteu a l’alumnat en què s’ha fixat.')
  byId('receipt').focus()
 }
 replay.onclick=()=>{start();delivery.querySelector('input').focus()}
 start()
}
if(document.querySelector('.lab nav')){
 const links=[...document.querySelectorAll('.lab nav a[href^="#"]')]
 function follow(){
  const id=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=110).pop()||links[0]
  links.forEach(a=>a.setAttribute('aria-current',a===id?'location':'false'))
 }
 addEventListener('scroll',follow,{passive:true})
 follow()
}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const text=b.previousElementSibling.innerText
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
 setTimeout(()=>{b.innerHTML=original;b.disabled=false},1600)
})
