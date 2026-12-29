const find=s=>document.querySelector(s)
const groups=[...document.querySelectorAll('.groups details')]
const inputs=[...document.querySelectorAll('.criterion input')]
const filter=find('#filter'),copy=find('#pending'),reset=find('#restart')
const key='aula.revisio69'
function restore(){
 try{
  const previous=['P0','P1','P2','P3','P4','P5','P6','D1','D2','D3','D4','D5','D6','D7','D8','D9','DA','DB','DC']
  const saved=localStorage.getItem(key)
  const ids=new Set(saved?JSON.parse(saved):JSON.parse(localStorage.revisio19||'[]').map((v,i)=>v&&previous[i]))
  inputs.forEach(c=>c.checked=ids.has(c.value))
 }catch{}
 update()
}
function update(){
 const marked=inputs.filter(c=>c.checked)
 try{localStorage.setItem(key,JSON.stringify(marked.map(c=>c.value)))}catch{find('#notice').textContent='Aquest navegador no permet desar les marques.'}
 find('progress').value=marked.length
 find('#total').textContent=marked.length+' de '+inputs.length+' punts revisats'
 copy.disabled=marked.length===inputs.length
 reset.disabled=!marked.length
 find('#done').hidden=!copy.disabled
 for(const block of groups){
  const boxes=[...block.querySelectorAll('input')]
  const count=boxes.filter(c=>c.checked).length
  block.querySelector('summary span').textContent=count+' / '+boxes.length
  block.hidden=filter.checked&&count===boxes.length
  boxes.forEach(c=>c.closest('.criterion').hidden=filter.checked&&c.checked)
 }
}
inputs.forEach(c=>c.onchange=()=>{
 const next=inputs.slice(inputs.indexOf(c)+1).find(x=>!x.checked&&x.closest('details').open)
 update()
 if(filter.checked)(next||filter).focus()
})
filter.onchange=()=>{update();if(filter.checked)groups.forEach(g=>g.open=!g.hidden)}
reset.onclick=()=>{
 if(!confirm('Voleu esborrar les marques i començar una altra revisió?'))return
 inputs.forEach(c=>c.checked=false)
 filter.checked=false
 update()
 groups[0].open=true
 groups[0].querySelector('summary').focus()
}
copy.onclick=async()=>{
 const parts=groups.map(g=>{
  const rows=[...g.querySelectorAll('input:not(:checked)')].map(c=>'- '+c.nextElementSibling.lastChild.textContent)
  return rows.length?g.querySelector('summary').childNodes[1].textContent+'\n'+rows.join('\n'):''
 })
 const text='Reviseu aquest material i proposeu una millora per a cada punt pendent que hi sigui aplicable.\n\n'+parts.filter(Boolean).join('\n\n')
 try{await navigator.clipboard.writeText(text)}
 catch{
  const area=document.createElement('textarea')
  area.value=text
  area.setAttribute('aria-label','Punts pendents')
  copy.after(area);area.select()
  if(!document.execCommand('copy')){find('#notice').textContent='Copieu el text seleccionat.';return}
  area.remove()
 }
 copy.lastChild.textContent='Pendents copiats'
 setTimeout(()=>copy.lastChild.textContent='Copieu els pendents',1800)
}
restore()
addEventListener('pageshow',e=>{if(e.persisted)restore()})
addEventListener('storage',e=>{if(e.key===key)restore()})

