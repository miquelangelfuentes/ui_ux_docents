// La versió canvia la presentació, sense reconstruir l’activitat ni esborrar la resposta.
function activity(i,question,content,labels){
 const board=document.getElementById('board'+i)
 board.setAttribute('role','group')
 board.setAttribute('aria-labelledby','question'+i)
 const controls=document.getElementById('controls'+i)
 board.before(controls)
 controls.setAttribute('role','group')
 controls.setAttribute('aria-label','Versions de l’activitat')
 controls.innerHTML=labels.map(label=>'<button type="button" aria-controls="board'+i+'">'+label+'</button>').join('')
 board.innerHTML='<strong id="question'+i+'">'+question+'</strong>'+content+'<div class="result" role="status"></div>'
 const find=s=>board.querySelector(s)
 function result(message,correct){
  const area=find('.result')
  area.className='result '+(correct?'right':'retry')
  area.textContent=message
 }
 function compare(render){
  function show(index){
   for(const [j,button] of [...controls.children].entries())button.setAttribute('aria-pressed',String(j===index))
   render(index===1)
  }
  Array.from(controls.children).forEach((button,j)=>button.onclick=()=>{
   if(button.getAttribute('aria-pressed')!=='true')show(j)
  })
  show(0)
 }
 return {board,find,compare,result}
}
function selectAnswer(board,group,fn){
 board.addEventListener('click',e=>{
  const selected=e.target.closest(group)
  if(!selected)return
  board.querySelectorAll(group).forEach(b=>b.setAttribute('aria-pressed',String(b===selected)))
  fn(selected)
 })
}
function activitySVG(label,h,body){
 return '<svg class="lessonArt" role="img" aria-label="'+label+'" viewBox="0 0 360 '+h+'" font-family="Manrope, sans-serif" font-size="16" font-weight="700" fill="#172747">'+body+'</svg>'
}
{
 const {board,find,compare,result}=activity(0,'Quants metres de tanca calen per envoltar l’hort?',
 '<div class="garden"></div><div class="answerRow"></div>',['Amb fotografia','Sense fotografia'])
 const w=6,h=4,x=180-16*w,y=100-16*h
 let cells=''
 for(let i=0;i<w;i++)for(let j=0;j<h;j++)cells+='<rect x="'+(x+i*32)+'" y="'+(y+j*32)+'" width="32" height="32" fill="#c6efda" fill-opacity=".85" stroke="#548070"/>'
 find('.garden').innerHTML=activitySVG('Hort rectangular de '+w+' metres per '+h+' metres. Cada quadrat fa un metre de costat.',215,cells+
   '<rect x="'+x+'" y="'+y+'" width="'+w*32+'" height="'+h*32+'" stroke="#064f40" stroke-width="4" fill="none"/><g text-anchor="middle" stroke="white" stroke-width="5" paint-order="stroke"><text x="180" y="'+(y-10)+'">'+w+' m</text><text x="'+(x-24)+'" y="106">'+h+' m</text><text x="180" y="202">Cada quadrat fa 1 m de costat</text></g>')
 find('.answerRow').innerHTML=[10,20,22,24].map(v=>'<button>'+v+' m</button>').join('')
 board.insertAdjacentHTML('afterend','<small>Fotografia de fons de <a href="https://unsplash.com/@lucabravo" target="_blank" rel="noopener noreferrer">Luca Bravo</a> a <a href="https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg" target="_blank" rel="noopener noreferrer">Unsplash</a> (<a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">llicència Unsplash</a>).</small>')
 compare(on=>find('.garden').classList.toggle('plainScene',on))
 selectAnswer(board,'.answerRow button',b=>{
  const v=parseInt(b.textContent)
  result(v===20?'La tanca ressegueix els quatre costats. Són 6 + 4 + 6 + 4 = 20 m.':v===24?'24 m² és la superfície. Per calcular el perímetre, suma les llargades dels quatre costats.':v===10?'Has comptat dos costats. Afegeix els dos costats oposats.':'Compta els trams d’un metre al llarg del contorn.',v===20)
 })
}
{
 const {board,find,compare,result}=activity(1,'Quin és el verb?',
 '<div class="words"></div>',['Sense ressalt','Amb ressalt'])
 find('.words').innerHTML='La Jana recull fulles al parc.'.split(' ').map((w,i)=>'<button data-word="'+i+'">'+w+'</button>').join('')
 compare(on=>board.classList.toggle('hinted',on))
 selectAnswer(board,'.words button',b=>{
  const ok=b.dataset.word==='2'
  result(ok?'El verb "recull" expressa l’acció de la Jana.':'Busca la paraula que explica què fa la Jana.',ok)
 })
}
{
 const {board,find,compare,result}=activity(2,'Quina part transporta l’aigua de les arrels a les fulles?',
 '<div class="plant">'+activitySVG('Planta amb una flor groga, fulles, tija verda i arrels sota terra.',276,`
 <rect y="195" width="360" height="81" rx="8" fill="#f3e2cc"/>
 <g stroke="#98613c" fill="none" stroke-width="4" stroke-linecap="round"><path d="M183 193q-6 28-45 47m46-39q2 34 31 52m-30-52-13 60m6-48-36 8m44-11 38 14m-51 8-20 21m43-29 34 17"/></g>
 <path d="M183 195Q178 118 181 65" stroke="#347740" stroke-width="9" fill="none"/>
 <path fill="#46995b" d="M180 144Q112 152 108 98 165 94 180 144M180 118Q181 66 242 78 235 123 180 118"/>
 <path d="M180 144 121 108M180 118 227 85" fill="none" stroke="#22663a" stroke-width="3"/>
 <g fill="#ffc950">${[0,60,120,180,240,300].map(a=>'<ellipse cx="181" cy="26" rx="14" ry="21" transform="rotate('+a+' 181 48)"/>').join('')}</g><circle cx="181" cy="48" r="17" fill="#a24b24"/>
 <g stroke="#283858" fill="none" stroke-width="2"><path d="M84 48H181M277 98H211M84 169H182M277 233H210"/></g>
 <circle cx="181" cy="48" r="4"/><circle cx="211" cy="98" r="4"/><circle cx="182" cy="169" r="4"/><circle cx="210" cy="233" r="4"/>`)+
 ['A','B','C','D'].map((l,i)=>'<button style="top:'+([48,98,169,233][i]/276*100)+'%;'+(i%2?'right':'left')+':0">'+l+'</button>').join('')+'</div><div class="key">A = Flor, B = Fulla, C = Tija, D = Arrels</div>',['Noms a la llegenda','Noms al dibuix'])
 const names=['Flor','Fulla','Tija','Arrels']
 compare(on=>{
  board.querySelectorAll('.plant button').forEach((b,i)=>b.textContent=on?names[i]:'ABCD'[i])
  find('.key').hidden=on
 })
 selectAnswer(board,'.plant button',b=>{
  const i=[...board.querySelectorAll('.plant button')].indexOf(b)
  result(i===2?'La tija transporta l’aigua de les arrels a les fulles.':'Has triat '+['la flor','la fulla','','les arrels'][i]+'. Busca la part verda que sosté la flor.',i===2)
 })
}
{
 const places=['Parc','Museu','Biblioteca','Cafè','Escola','Botiga','Banc','Inici','Piscina']
 const {board,find,compare,result}=activity(3,'On arribaràs?',
 '<p class="directions">Des de la fletxa, puja dues caselles i ves una casella a la dreta.</p><div class="town">'+places.map((s,i)=>i===7?'<b>↑ Inici</b>':'<button>'+s+'</button>').join('')+'</div><button class="turn"></button>',['En pantalles separades','A la mateixa pantalla'])
 board.querySelectorAll('.town>*').forEach((cell,i)=>cell.setAttribute('aria-label',cell.textContent+', fila '+(Math.floor(i/3)+1)+', columna '+(i%3+1)))
 let map=false,joined=false
 function paint(){
  find('.directions').hidden=!joined&&map
  find('.town').hidden=!joined&&!map
  find('.turn').hidden=joined
  find('.turn').textContent=map?'Torna a la consigna':'Passa al plànol'
 }
 find('.turn').onclick=()=>{map=!map;paint();if(map)find('.town button').focus()}
 compare(on=>{joined=on;if(on)map=true;paint()})
 selectAnswer(board,'.town button',b=>{
  const ok=b.textContent==='Biblioteca'
  result(ok?'Puges fins al museu passant per l’escola. A la dreta hi ha la biblioteca.':'Torna a la fletxa i compta les dues caselles cap amunt abans de girar.',ok)
 })
}
{
 const {find,compare}=activity(4,'Què passa quan es tanca l’interruptor?',
 '<div class="circuit"></div><button class="switchCircuit"></button><p class="phase" role="status"></p>',['Text amb dos segons de retard','Text sincronitzat'])
 let closed=false,delay=true,timer
 const button=find('.switchCircuit')
 function paint(){
  clearTimeout(timer)
  find('.circuit').innerHTML=activitySVG('El circuit està '+(closed?'tancat i la bombeta està encesa':'obert i la bombeta està apagada'),212,`
  <g stroke="${closed?'#1762ba':'#526177'}" stroke-linejoin="round" fill="none" stroke-width="5">
  <path d="M76 171H33V60H96M158 60H277V171H92M96 60 158 ${closed?60:26}"/>
  <path d="M76 149V193M92 159V183" stroke="#142549"/>
  <circle cx="96" cy="60" r="5" fill="white"/><circle cx="158" cy="60" r="5" fill="white"/></g>
  <circle cx="277" cy="114" r="30" fill="${closed?'#ffcd42':'white'}" stroke="#24304e" stroke-width="3"/>
  <path d="M256 93 298 135M256 135 298 93" stroke="#24304e" stroke-width="3"/>
  ${closed?'<path d="M229 114h-13m113 0h13M244 80l-9-9m73 74 9 9m-73-9-9 9m73-74 9-9" stroke="#b86b00" stroke-width="4"/>':''}
  <text x="128" y="94" text-anchor="middle">${closed?'Tancat':'Obert'}</text>
  <text x="58" y="151">+</text><text x="97" y="151">−</text><text x="115" y="197">Pila</text>
  <text x="277" y="32" text-anchor="middle">${closed?'Encesa':'Apagada'}</text>`)
  button.textContent=closed?'Obre el circuit':'Tanca el circuit'
  const note=closed?'Els contactes es toquen. El corrent circula i la bombeta s’encén.':'Els contactes estan separats. No hi circula corrent i la bombeta està apagada.'
  if(delay){
   find('.phase').textContent=''
   timer=setTimeout(()=>find('.phase').textContent=note,2000)
  }else find('.phase').textContent=note
 }
 button.onclick=()=>{closed=!closed;paint()}
 compare(on=>{delay=!on;paint()})
}
{
 const narration='A l’octubre va ploure més que al setembre. Al novembre va ploure menys que a l’octubre, però més que al setembre.'
 const {board,find,compare,result}=activity(5,'Quin mes concentra la meitat de la pluja del trimestre?',
 '<p>Precipitació mensual (mm)</p><div class="rain">'+[35,90,55].map((v,i)=>'<button style="--level:'+v+'%" aria-label="'+['Setembre','Octubre','Novembre'][i]+', '+v+' mil·límetres"><span>'+v+'</span><b>'+['Set.','Oct.','Nov.'][i]+'</b></button>').join('')+'</div><small>Dades fictícies per a l’activitat</small><p class="duplicate">'+narration+'</p>',['Amb el text repetit','Sense el text repetit'])
 board.insertAdjacentHTML('afterend','<details><summary>Guió per llegir en veu alta</summary>'+narration+'</details>')
 compare(on=>find('.duplicate').hidden=on)
 selectAnswer(board,'.rain button',b=>{const ok=b.textContent.startsWith('90');result(ok?'A l’octubre van caure 90 dels 180 mm del trimestre. 90 + 90 = 180.':'Suma els tres registres i divideix el total per dos.',ok)})
}
{
 const data=[2,5,1]
 const days=['Dilluns','Dimarts','Dimecres']
 const sum=n=>data.slice(0,n).reduce((a,b)=>a+b,0)
 const rows=days.map((day,i)=>'<tr><th scope="row">'+day+'</th><td>'+data[i]+'</td><td class="calculation">'+sum(i)+' + '+data[i]+' = '+sum(i+1)+'</td></tr>').join('')
 const {board,find,compare,result}=activity(6,'Recollida de llibres',
 '<div class="traceTable"><table><thead><tr><th>Dia</th><th>Llibres nous</th><th class="calculation">Recompte</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
 '<p class="explain">Cada dia sumem els llibres nous als que ja teníem. Dimarts partim dels 2 de dilluns. Dimecres partim dels 7 que ja hem recollit.</p>'+
 '<p><b>Al final de dimecres hi ha 8 llibres.</b></p><p>Dijous n’arriben 3 més. Quants llibres hi ha ara?</p>'+
 '<div class="answerRow"><button>4</button><button>11</button><button>18</button></div>',['Només el resultat','Amb els passos resolts'])
 compare(on=>board.querySelectorAll('.calculation,.explain').forEach(el=>el.hidden=!on))
 selectAnswer(board,'.answerRow button',b=>{
  const ok=b.textContent==='11'
  result(ok?'Als 8 llibres de dimecres hi afegim els 3 de dijous. Ara en tenim 11.':b.textContent==='4'?'Has sumat només els llibres nous dels dos darrers dies. Parteix del total acumulat fins dimecres.':'Els 8 llibres de dimecres ja inclouen els dels dies anteriors. Afegeix-hi només els de dijous.',ok)
 })
}
