function setupBackup(keys,refresh){
 const {prefix,materials,readDraft,temporary}=window.sheetStore
 const el=id=>document.getElementById(id)
 const picker=el('backupFile'),notice=el('backupNotice'),review=el('importReview')
 const rows=el('reviewRows'),apply=el('applyImport')
 const format='ui-ux-docents/fitxes'
 const valid=(data,type)=>Array.isArray(data)&&data.length===3&&data.every(value=>typeof value===type)
 const intro=key=>key.startsWith('intro-')
 let plan=[]
 el('backupOut').onclick=()=>{
  try{
   const drafts=[]
   for(const key of keys){
    const data=readDraft(key)
    if(data)drafts.push({key,data})
   }
   if(!drafts.length)throw Error()
   const backup={format,version:1,drafts}
   if(drafts.some(d=>intro(d.key))){
    const settings=JSON.parse(localStorage.getItem(prefix+'settings')||'null')
    backup.settings=valid(settings,'boolean')?settings:[false,false,false]
   }
   const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}))
   const link=document.createElement('a')
   link.href=url
   link.download='les-meves-fitxes-'+new Date().toISOString().slice(0,10)+'.json'
   document.body.append(link)
   link.click()
   link.remove()
   setTimeout(()=>URL.revokeObjectURL(url),60000)
   notice.textContent='Comproveu que teniu el fitxer a les baixades. Inclou '+(drafts.length===1?'un esborrany.':drafts.length+' esborranys.')
  }catch{notice.textContent='No s’ha pogut crear la còpia. Reviseu els permisos del navegador.'}
 }
 el('backupIn').onclick=()=>{picker.value='';picker.click()}
 el('cancelImport').onclick=()=>review.close()
 function update(){
  const n=plan.filter(item=>item.box.checked).length
  apply.disabled=!n
  apply.textContent=n?'Importeu ('+n+')':'Importeu'
 }
 function preview(backup){
  const entries=backup?.drafts
  if(backup?.format!==format||backup.version!==1||!Array.isArray(entries)||!entries.length||entries.length>keys.length)throw Error()
  const seen=new Set()
  for(const {key,data} of entries){
   if(!keys.includes(key)||seen.has(key)||!valid(data,'string')||data[0].length>130)throw Error()
   seen.add(key)
  }
  if(entries.some(d=>intro(d.key))&&!valid(backup.settings,'boolean'))throw Error()
  rows.replaceChildren()
  plan=[]
  let identical=0,conflicts=0
  for(const {key,data} of entries){
   const old=localStorage.getItem(prefix+key)
   const current=readDraft(key)
   const conflict=old!==null||!!current
   const same=JSON.stringify(current)===JSON.stringify(data)
   if(same){identical++;continue}
   if(conflict)conflicts++
   const label=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox'
   box.checked=!conflict
   box.onchange=update
   const variant=intro(key)?(key==='intro-open'?' (pregunta oberta)':' (comparació de dos dies)'):''
   const text=document.createElement('span')
   text.textContent=(data[0].trim()||'Fitxa sense títol')+variant
   const hint=document.createElement('small')
   hint.textContent=conflict?'Substitueix la versió local de "'+(current?.[0]||'Fitxa sense títol')+'"':'Fitxa nova'
   text.append(hint)
   label.append(box,text)
   rows.append(label)
   if(conflict){
    const detail=document.createElement('details'),summary=document.createElement('summary')
    summary.textContent='Compareu les versions'
    detail.append(summary)
    for(const [name,values] of [['En aquest navegador',current],['A la còpia',data]]){
     const heading=document.createElement('strong'),p=document.createElement('p')
     heading.textContent=name
     p.textContent=values?.join('\n')||'No es pot llegir la versió local.'
     detail.append(heading,p)
    }
    rows.append(detail)
   }
   plan.push({key,box,old,data,settings:backup.settings})
  }
  if(!plan.length){notice.textContent='Tots els esborranys de la còpia ja són en aquest navegador.';return}
  el('reviewInfo').textContent='Trieu les fitxes que voleu importar.'+(conflicts?' Marqueu les que ja teniu només si voleu substituir-les.':'')+(identical?' S’han omès les fitxes idèntiques ('+identical+').':'')
  notice.textContent=''
  update()
  review.showModal()
  review.scrollTop=0
 }
 picker.onchange=async()=>{
  const file=picker.files[0]
  if(!file)return
  try{
   if(file.size>64*1024*1024)throw Error()
   preview(JSON.parse(await file.text()))
  }catch{notice.textContent='No s’ha pogut llegir la còpia. Trieu un fitxer JSON exportat des de Les meves fitxes i comproveu els permisos del navegador.'}
 }
 apply.onclick=()=>{
  const selected=plan.filter(item=>item.box.checked)
  if(!selected.length)return
  const changes=[...selected],written=[]
  try{
   const first=selected.find(item=>intro(item.key))
   if(first&&!keys.some(key=>intro(key)&&readDraft(key)&&!selected.some(item=>item.key===key))){
    changes.push({key:'settings',data:first.settings,old:localStorage.getItem(prefix+'settings')})
   }
   if(changes.some(item=>localStorage.getItem(prefix+item.key)!==item.old)){
    review.close()
    notice.textContent='Una fitxa ha canviat en una altra pestanya. Torneu a obrir la còpia per revisar-la.'
    return
   }
   for(const item of changes){
    localStorage.setItem(prefix+item.key,JSON.stringify(item.data))
    written.push(item)
   }
  }catch{
   let failed=false
   for(const {key,old} of written.reverse()){
    try{if(old===null)localStorage.removeItem(prefix+key);else localStorage.setItem(prefix+key,old)}catch{failed=true}
   }
   review.close()
   notice.textContent=failed?'La importació ha quedat incompleta. Reviseu les fitxes.':'No s’ha importat cap fitxa. Comproveu l’espai disponible i els permisos del navegador.'
   refresh()
   return
  }
  selected.forEach(item=>temporary.delete(item.key))
  review.close()
  refresh()
  notice.textContent=selected.length===1?'S’ha importat una fitxa.':'S’han importat '+selected.length+' fitxes.'
 }
}
