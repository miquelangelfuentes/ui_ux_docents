const byId=id=>document.getElementById(id)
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
