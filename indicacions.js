const indicacionsIA=(()=>{
 function mount(host,template,suffix=''){
  const heading=suffix?'h3':'h2'
  host.className='prompt'
  host.innerHTML=`<div><${heading}>Exemple d’indicació per a la IA</${heading}>
  <p class="request" id="request${suffix}"></p><span role="status" class="copyMessage"></span></div>
  <button id="copy${suffix}" class="primary copyPrompt" aria-live="polite">${icons.Copy}Copia</button>`
  const copy=host.querySelector('.copyPrompt'),message=host.querySelector('.copyMessage'),text=host.querySelector('.request')
  let timer
  function ready(){copy.innerHTML=icons.Copy+'Copia'}
  text.textContent=template
  copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(text.textContent)}
   catch{
    getSelection().selectAllChildren(text)
    if(!document.execCommand('copy')){message.textContent='Copia el text seleccionat amb el menú del dispositiu.';return}
    getSelection().removeAllRanges()
   }
   clearTimeout(timer)
   copy.innerHTML=icons.Check+'Copiat'
   timer=setTimeout(ready,2000)
  }

 }
 return {mount}
})()
