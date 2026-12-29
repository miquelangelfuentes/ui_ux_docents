;(()=>{
const {materials,readDraft,openSheet,remove}=window.sheetStore
const search=document.querySelector('#findSheet')
const results=document.querySelector('#results')
const count=document.querySelector('#countSheets')
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('’',"'")
const keys=Object.keys(materials).filter(id=>id!=='intro').concat('intro-open','intro-precise')
const editor=document.querySelector('#editor')
let active
function render(focusKey){
 const words=normalize(search.value.trim()).split(/\s+/)
 const all=[]
 for(const key of keys){
  const data=readDraft(key)
  if(!data)continue
  const id=key.startsWith('intro-')?'intro':key
  const [name]=materials[id]
  const source=id==='intro'?(key==='intro-open'?'Introducció (pregunta oberta)':'Introducció (comparació de dos dies)'):id.startsWith('P')?'Bones pràctiques':'Consells'
  const title=data[0].trim()||'Fitxa sense títol'
  all.push({id,key,title,source,name,data})
 }
 document.querySelector("#backupOut").disabled=!all.length
 const matches=all.filter(({source,name,data})=>{
  const text=normalize([source,name,...data].join(' '))
  return words.every(w=>text.includes(w))
 }).sort((a,b)=>a.title.localeCompare(b.title,'ca'))
 results.replaceChildren()
 count.textContent=matches.length===1?'1 fitxa':matches.length+' fitxes'
 if(!all.length){
  try{localStorage.getItem('ui-ux-docents:fitxa:v1:settings')}catch{
   count.textContent='El navegador no permet accedir als esborranys. Reviseu els permisos del lloc.';return
  }
  results.innerHTML='<div class="blank"><h2>Encara no heu desat cap fitxa</h2><p>Obriu un consell i trieu "Adapteu la fitxa". Quan hi feu un canvi, la trobareu aquí.</p><a href="consells.html">Exploreu els consells</a></div>'
 }else if(!matches.length){
  results.innerHTML='<div class="blank"><p>Cap fitxa coincideix amb la cerca.</p><button>Esborreu la cerca</button></div>'
  results.querySelector('button').onclick=()=>{search.value='';render();search.focus()}
 }
 let next
 for(const {id,key,title,source,name,data} of matches){
  const row=document.querySelector('#sheetRow').content.firstElementChild.cloneNode(true)
  row.querySelector('small').textContent=source+(name!==title?' / '+name:'')
  row.querySelector('h2').textContent=title
  row.querySelector('p').textContent=data[2]||data[1]
  for(const button of row.querySelectorAll('button')){
   const op=button.dataset.op
   button.setAttribute('aria-label',button.textContent+' la fitxa "'+title+'" ('+source+')')
   if(key===focusKey&&op==='edit')next=button
   button.onclick=()=>{
    if(op==='delete'){
     if(!confirm('Voleu eliminar l’esborrany "'+title+'"? No el podreu recuperar. La fitxa original continuarà disponible a la guia.'))return
     try{remove(key)}catch{count.textContent='No s’ha pogut eliminar l’esborrany.';return}
     render();search.focus();return
    }
    active=key
    openSheet(id,key,op)
   }
  }
  results.append(row)
 }
 if(focusKey)(next||search).focus({preventScroll:true})
}
setupBackup(keys,()=>{search.value='';render()})
search.oninput=()=>render()
editor.addEventListener('close',()=>render(active))
window.addEventListener('storage',()=>{if(!editor.open)render()})
window.addEventListener('pageshow',()=>{if(!editor.open)render()})
render()
})()
