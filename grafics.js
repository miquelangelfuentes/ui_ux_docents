function diagram(label,height,content){
 return '<svg class="art" role="img" aria-label="'+label+'" viewBox="0 0 320 '+height+'" xmlns="http://www.w3.org/2000/svg" font-family="Manrope, sans-serif" font-size="15" font-weight="700">'+content+'</svg>'
}
const moon=diagram('Esquema simplificat de la Lluna amb tres cràters sense raigs',240,`
 <rect width="320" height="240" fill="#0d1930"/>
 <circle cx="160" cy="111" r="85" fill="#d9e1ef"/>
 <path fill="#abb8ce" d="M92 94Q93 58 124 59T153 95Q117 91 120 118Q91 123 92 94M170 58Q222 34 234 95L210 121 171 99Z"/>
 <g stroke="#98a8c0" fill="#b9c6d9" stroke-width="4"><circle cx="144" cy="160" r="13"/><circle cx="186" cy="84" r="18"/><circle cx="113" cy="121" r="8"/></g>
 <text x="160" y="221" text-anchor="middle" fill="white">Dibuix esquemàtic</text>`)
const eclipse=diagram('La Lluna, entre el Sol i la Terra, projecta una ombra sobre una part de la Terra.',196,`
 <rect width="320" height="196" fill="#152749"/>
 <path fill="#ffdd86" opacity=".22" d="M46 36 266 86V110L46 155Z"/>
 <g stroke="#ffd573" fill="none" stroke-width="1.5"><path d="M62 43 255 94M62 149 255 98"/><path d="M90 73h43l-7 -4m7 4-7 4M90 119h43l-7 -4m7 4-7 4"/></g>
 <circle cx="43" cy="96" r="54" fill="#ffb535"/><circle cx="43" cy="96" r="45" fill="#ffdb65"/>
 <circle cx="274" cy="96" r="35" fill="#62baff"/>
 <path d="M251 71q25-20 40 0l-9 12-17 1-3 15-12-9zm23 31 15-9 12 16-21 17Z" fill="#61d6a5"/>
 <path d="M274 61a35 35 0 0 1 0 70q24-35 0-70" fill="#224579"/>
 <path d="M175 83 246 90V102L175 109" fill="#091326"/>
 <circle cx="175" cy="96" r="14" fill="#b7c2d6"/><path d="M175 82a14 14 0 0 1 0 28q-8-14 0-28" fill="#657698"/>
 <path stroke="white" fill="none" d="M222 93V40h-21"/><g text-anchor="middle" fill="white"><text x="175" y="44">Ombra</text><text x="46" y="177">Sol</text><text x="175" y="177">Lluna</text><text x="273" y="177">Terra</text></g>`)
function mapLayers([land,river,cities]){
 return diagram('Mapa fictici. Capes visibles: '+(['Relleu','Rius','Ciutats'].filter((x,i)=>[land,river,cities][i]).join(', ')||'cap'),178,`
 <rect width="320" height="178" fill="#c4e6f9"/>
 <path fill="#f3f2db" d="M0 0H320V104Q262 91 228 134T147 155Q81 132 0 175Z"/>
 ${land?`<path fill="#afd2a5" d="M0 9Q38 81 110 21T266 5Q242 76 189 86T99 111T0 125ZM245 50Q282 65 320 22V87L256 88Z"/>
 <g fill="#739873" stroke="#487555" stroke-width="1"><path d="M12 80 46 28 75 80ZM51 81 81 47 103 81ZM143 60 167 20 192 60Z"/></g>
 <path fill="white" d="M30 53 46 28 60 54 46 46ZM156 39 167 20 179 40 167 35Z"/>
 <text x="15" y="100" fill="#23492e">Serra Alta</text>`:''}
 ${river?`<path d="M120 0Q99 59 142 71T175 125Q158 147 190 161" stroke="#176abc" stroke-width="5" fill="none"/><text x="185" y="108" fill="#104583">Riu Clar</text>`:''}
 ${cities?`<g stroke="white" stroke-width="3" fill="#142648"><circle cx="140" cy="111" r="6"/><circle cx="210" cy="64" r="6"/></g><g fill="#182c39" stroke="#fff" stroke-width="3" paint-order="stroke"><text x="70" y="132">Vallverd</text><text x="221" y="66">Puigalt</text></g>`:''}
 <path d="M294 44V23l-5 11 5-2 5 2-5-11" stroke="#1b3148" fill="#1b3148"/><text x="288" y="19">N</text>`)
}
function depth(g){
 const colors=g?['#bdeaff','#2773a9','#12375b']:['#efe1ca','#efe1ca','#efe1ca']
 return diagram('Secció del mar, des de la superfície fins al fons',214,`
 <path d="M0 12Q20 1 40 12T80 12T120 12T160 12T200 12T240 12T280 12T320 12V75H0Z" fill="${colors[0]}"/>
 <rect y="75" width="320" height="67" fill="${colors[1]}"/><rect y="142" width="320" height="72" fill="${colors[2]}"/>
 <path d="M0 198Q56 174 104 199T207 197T320 178V214H0" fill="${g?'#658592':'#c3ac89'}"/>
 <path d="M23 27V180m-7-10 7 11 7-11" fill="none" stroke="${g?'#fff':'#665445'}" stroke-width="3"/>
 <text x="43" y="49" fill="#123452">Superfície</text><g fill="${g?'white':'#123452'}"><text x="43" y="114">Zona intermèdia</text><text x="43" y="177">Fons marí</text></g>
 <g fill="${g?'#134567':'#907653'}"><path d="M192 42q19-16 38-1l13-8v19l-13-8q-19 14-38-2M248 28q12-10 22 0l10-6v13l-10-6q-12 9-22-1"/></g>`)
}
const targets={
 '36':['.actions .btn','.actions .btn:last-child'],'26':'.btn','11':'.row','58':['.field','.title'],'43':'.err','34':['.tag','.tag'],'33':'.row span:last-child','12':'p','13':['.stack','.title'],'14':'.row:nth-child(3)','15':['.btn','.row'],'16':'.tag','17':'.btn','18':['.row button','.read'],'19':'.btn','1A':'.row span:last-child',
 '21':'.btn','22':'.row span:first-child','23':['.mock>span','.row'],'24':['small','.title'],'25':'.scroll','27':'.title','28':'.row span:first-child','29':['.art','.field'],'2A':'.row span:last-child','31':['.art','img'],'32':'.row span:first-child','35':'.read:nth-child(3)','37':'.aim','38':'section','39':'.row:first-child','3A':'.title,.field,.btn',
 '41':'.btn','42':'[role=switch]','44':'.row span:last-child','45':'.btn','46':'.aim','47':'.title','48':'.row','49':'ol,ul','4A':'.nested img','51':['.aim','.art'],'52':'.art','53':'.url','54':['.row','td:last-child'],'55':'.squeeze span','56':'.btn','57':['.title:first-child','.title'],'59':'.row span:first-child','5A':'.logos'
}
function trace(){
 const pair=document.getElementById('pair')
 if(!pair)return
 const active=document.getElementById('trace')?.getAttribute('aria-pressed')==='true'
 pair.querySelectorAll('.callout').forEach(n=>n.remove())
 pair.querySelectorAll('.stage').forEach((stage,i)=>{
  if(!active)return
  const area=stage.getBoundingClientRect()
  if(!area.width)return
  const selector=targets[current]
  const boxes=[...stage.querySelectorAll(Array.isArray(selector)?selector[i]:selector)].map(n=>n.getBoundingClientRect())
  const paths=boxes.map(r=>{
   const x=r.left-area.left,y=r.top-area.top
   if(['11','44','3A','33','54'].includes(current)){
    const pos=x+(current==='11'||current==='3A'?0:r.width)
    return '<path d="M'+pos+' '+(y-5)+'v'+(r.height+10)+'" stroke-width="3" stroke-dasharray="5 3"/>'
   }
   return '<rect x="'+(x-3)+'" y="'+(y-3)+'" width="'+(r.width+6)+'" height="'+(r.height+6)+'" rx="'+(current==='4A'&&i?17:5)+'"/>'
  }).join('')
  stage.insertAdjacentHTML('beforeend','<svg class="callout" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 '+area.width+' '+area.height+'">'+paths+'</svg>')
 })
}
const dimension=diagram('Esquema d’un rectangle amb una base de cinc centímetres i una altura per determinar',134,`
 <rect x="48" y="12" width="154" height="82" rx="1" stroke="#264ebc" fill="#e1ecff" stroke-width="2.5" stroke-dasharray="6 3"/>
 <path d="M48 94H202M48 103V115M202 103V115M48 109H202" stroke="#1b3469" stroke-width="2"/>
 <path d="M215 12H227M221 12V94M215 94H227" stroke="#b2312b" stroke-width="2"/>
 <text x="125" y="130" fill="#18356b" text-anchor="middle">Base de 5 cm</text><text x="233" y="58" fill="#ac2626">Altura?</text>`)
const votes=diagram('Exemple de dada inventada: un 98 % de preferència per la novel·la',150,`
 <circle cx="160" cy="73" r="58" fill="none" stroke="#e1e6f4" stroke-width="21"/>
 <circle cx="160" cy="73" r="58" fill="none" stroke="#3454ca" stroke-width="21" pathLength="100" stroke-dasharray="98 2" transform="rotate(-90 160 73)"/>
 <text text-anchor="middle" x="160" y="81" font-size="24">98 %</text>`)
const traceObserver=new ResizeObserver(trace)
function watchExamples(){
 traceObserver.disconnect()
 document.querySelectorAll('.stage,.mock').forEach(n=>traceObserver.observe(n))
 const toggle=document.getElementById('trace')
 toggle.onclick=()=>{
  const on=toggle.getAttribute('aria-pressed')!=='true'
  toggle.setAttribute('aria-pressed',on)
  toggle.innerHTML=icon('Focus')+(on?'Amagueu les guies':'Mostreu les guies')
  trace()
 }
 trace()
}
