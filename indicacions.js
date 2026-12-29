const indicacionsIA=(()=>{
 const context={course:'',subject:'',goal:''}
 const years=['1r','2n','3r','4t','5è','6è']
 function mount(host,course,template,suffix=''){
  const heading=suffix?'h3':'h2'
  host.className='prompt'
  host.innerHTML=`<div><${heading}>Indicació per a la IA</${heading}>
  <details class="promptOptions" id="promptOptions${suffix}"><summary>Personalitzeu el curs, el tema i l’objectiu</summary>
  <div class="promptFields">
  <label>Curs<select name="course"><option value="">Curs proposat (${course})</option>${years.map(y=>'<option>'+y+' de primària</option>').join('')}</select></label>
  <label>Tema<input name="subject" maxlength="160" autocomplete="off"></label>
  <label>Objectiu d’aprenentatge<input name="goal" maxlength="320" autocomplete="off"></label>
  </div><button class="resetPrompt" id="resetPrompt${suffix}">Restabliu la proposta inicial</button>
  </details><p class="request" id="request${suffix}"></p><span role="status" class="copyMessage"></span></div>
  <button id="copy${suffix}" class="primary copyPrompt" aria-live="polite">${icons.Copy}Copieu</button>`
  const fields=[...host.querySelectorAll('input,select')]
  const copy=host.querySelector('.copyPrompt'),message=host.querySelector('.copyMessage'),text=host.querySelector('.request')
  let timer
  function ready(){copy.innerHTML=icons.Copy+'Copieu'}
  function update(){
   for(const field of fields)if(field.value!==context[field.name])field.value=context[field.name]
   const subject=context.subject.trim(),goal=context.goal.trim()
   const lines=[template.replace('{curs}',context.course||course)]
   if(subject)lines.push('El tema que treballarem és "'+subject+'".')
   if(goal)lines.push('L’objectiu d’aprenentatge és "'+goal+'".')
   lines.push(subject?'Escriviu el material en català.':'Escriviu el material en català. Si falta el tema, demaneu-me’l abans de començar.')
   text.textContent=lines.join(' ')
   message.textContent=''
   if(timer){clearTimeout(timer);timer=null;ready()}
  }
  host.addEventListener('actualitzaIndicacio',update)
  function sync(){
   document.querySelectorAll('.prompt').forEach(node=>node.dispatchEvent(new Event('actualitzaIndicacio')))
  }
  for(const field of fields)field.oninput=()=>{context[field.name]=field.value;sync()}
  host.querySelector('.resetPrompt').onclick=()=>{
   for(const field of fields)context[field.name]=''
   sync()
   fields[0].focus()
  }
  copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(text.textContent)}
   catch{
    getSelection().selectAllChildren(text)
    if(!document.execCommand('copy')){message.textContent='Copieu el text seleccionat amb el menú del dispositiu.';return}
    getSelection().removeAllRanges()
   }
   clearTimeout(timer)
   copy.innerHTML=icons.Check+'Copiat'
   timer=setTimeout(ready,2000)
  }
  update()
 }
 return {mount}
})()
