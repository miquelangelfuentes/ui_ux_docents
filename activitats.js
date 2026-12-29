// Cada activitat conserva la resposta quan es canvia la presentació.
function activity(i,question,content,actions){
 const board=document.getElementById('board'+i)
 board.setAttribute('role','group');board.setAttribute('aria-labelledby','question'+i)
 const controls=document.getElementById('controls'+i)
 board.before(controls)
 controls.innerHTML=actions.map((label,j)=>'<button type="button" class="'+(j?'':'primary')+'">'+label+'</button>').join('')
 board.innerHTML='<strong id="question'+i+'">'+question+'</strong>'+content+'<div class="result" role="status"></div>'
 const find=s=>board.querySelector(s)
 function result(message='',correct=false){
  const area=find('.result')
  area.className='result '+(correct?'right':'retry')
  area.textContent=message
 }
 return {board,find,buttons:controls.children,result}
}
function toggle(button,a,b,fn){
 let state=false
 button.onclick=()=>{
  state=!state
  button.textContent=state?b:a
  fn(state)
 }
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
 let second=false
 const {board,find,buttons,result}=activity(0,'', '<div class="garden"></div><small>Foto de <a href="https://unsplash.com/@lucabravo">Luca Bravo</a> a <a href="https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg">Unsplash</a> (<a href="https://unsplash.com/license">llicència Unsplash</a>).</small><div class="answerRow"></div>',['Traieu la fotografia','Proveu el segon hort'])
 function draw(){
  const [w,h]=second?[8,3]:[6,4],x=180-16*w,y=100-16*h
  find('strong').textContent='Quants metres de tanca calen per envoltar l’hort '+(second?'B':'A')+'?'
  let cells=''
  for(let i=0;i<w;i++)for(let j=0;j<h;j++)cells+='<rect x="'+(x+i*32)+'" y="'+(y+j*32)+'" width="32" height="32" fill="#c6efda" fill-opacity=".85" stroke="#548070"/>'
  find('.garden').innerHTML=activitySVG('Hort rectangular de '+w+' metres per '+h+' metres. Cada quadrat fa un metre de costat.',215,cells+
   '<rect x="'+x+'" y="'+y+'" width="'+w*32+'" height="'+h*32+'" stroke="#064f40" stroke-width="4" fill="none"/><g text-anchor="middle" stroke="white" stroke-width="5" paint-order="stroke"><text x="180" y="'+(y-10)+'">'+w+' m</text><text x="'+(x-24)+'" y="106">'+h+' m</text><text x="180" y="202">Cada quadrat fa 1 m de costat</text></g>')
  find('.answerRow').innerHTML=[w+h,20,22,24].map(v=>'<button>'+v+' m</button>').join('')
  buttons[1].textContent=second?'Torneu al primer hort':'Proveu el segon hort'
  result()
 }
 toggle(buttons[0],'Traieu la fotografia','Recupereu la fotografia',on=>{find('.garden').classList.toggle('plainScene',on);find('small').hidden=on})
 buttons[1].onclick=()=>{second=!second;draw()}
 selectAnswer(board,'.answerRow button',b=>{
  const v=parseInt(b.textContent),ok=v===(second?22:20)
  result(ok?(second?'8 + 3 + 8 + 3 = 22 m. Tots dos horts fan 24 m², però el segon necessita 2 m més de tanca.':'6 + 4 + 6 + 4 = 20 m. Ara compareu-ho amb el segon hort.'):v===24?'24 m² és la superfície. Per a la tanca cal sumar els quatre costats.':v<15?'Només heu comptat dos costats. I els dos oposats?':'Torneu a sumar les mides dels quatre costats d’aquest hort.',ok)
 })
 draw()
}
{
 const sentences=[['La Jana recull fulles al parc',2,'Què fa la Jana?'],['Els ocells petits canten cada matí',3,'Què fan els ocells?']]
 const {board,find,buttons,result}=activity(1,'Quin és el verb?','<div class="words"></div><p class="hint" hidden></p>',['Mostreu la pista','Canvieu de frase'])
 let n=0
 function paint(){
  const [sentence,verb,hint]=sentences[n]
  const words=sentence.split(' ')
  find('.words').innerHTML=words.map((w,i)=>'<button data-word="'+i+'">'+w+(i===words.length-1?'.':'')+'</button>').join('')
  find('.hint').textContent=hint+' Compareu les paraules "'+words[2]+'" i "'+words[3]+'".'
  find('.hint').hidden=true
  board.classList.remove('hinted')
  buttons[0].textContent='Mostreu la pista'
  result()
 }
 buttons[0].onclick=()=>{
  const on=board.classList.toggle('hinted')
  find('.hint').hidden=!on
  find('.hint').setAttribute('role','status')
  buttons[0].textContent=on?'Amagueu la pista':'Mostreu la pista'
 }
 buttons[1].onclick=()=>{n=1-n;paint()}
 selectAnswer(board,'.words button',b=>{
  const [text,i,hint]=sentences[n],ok=+b.dataset.word===i
  result(ok?'El verb "'+text.split(' ')[i]+'" expressa l’acció.':hint+' Busqueu la paraula que expressa l’acció.',ok)
 })
 paint()
}
{
 const {board,find,buttons,result}=activity(2,'Quina part transporta l’aigua de les arrels a les fulles?',
 '<div class="plant">'+activitySVG('Planta amb una flor groga, fulles, tija verda i arrels sota terra.',276,`
 <rect y="195" width="360" height="81" rx="8" fill="#f3e2cc"/>
 <g stroke="#98613c" fill="none" stroke-width="4" stroke-linecap="round"><path d="M183 193q-6 28-45 47m46-39q2 34 31 52m-30-52-13 60m6-48-36 8m44-11 38 14m-51 8-20 21m43-29 34 17"/></g>
 <path d="M183 195Q178 118 181 65" stroke="#347740" stroke-width="9" fill="none"/>
 <path fill="#46995b" d="M180 144Q112 152 108 98 165 94 180 144M180 118Q181 66 242 78 235 123 180 118"/>
 <path d="M180 144 121 108M180 118 227 85" fill="none" stroke="#22663a" stroke-width="3"/>
 <g fill="#ffc950">${[0,60,120,180,240,300].map(a=>'<ellipse cx="181" cy="26" rx="14" ry="21" transform="rotate('+a+' 181 48)"/>').join('')}</g><circle cx="181" cy="48" r="17" fill="#a24b24"/>
 <g stroke="#283858" fill="none" stroke-width="2"><path d="M84 48H181M277 98H211M84 169H182M277 233H210"/></g>
 <circle cx="181" cy="48" r="4"/><circle cx="211" cy="98" r="4"/><circle cx="182" cy="169" r="4"/><circle cx="210" cy="233" r="4"/>`)+
 ['A','B','C','D'].map((l,i)=>'<button style="top:'+([48,98,169,233][i]/276*100)+'%;'+(i%2?'right':'left')+':0">'+l+'</button>').join('')+'</div><div class="key">A = Flor, B = Fulla, C = Tija, D = Arrels</div>',['Acosteu els noms'])
 const names=['Flor','Fulla','Tija','Arrels']
 toggle(buttons[0],'Acosteu els noms','Separeu els noms',on=>{
  board.querySelectorAll('.plant button').forEach((b,i)=>b.textContent=on?names[i]:'ABCD'[i])
  find('.key').hidden=on
 })
 selectAnswer(board,'.plant button',b=>{
  const i=[...board.querySelectorAll('.plant button')].indexOf(b)
  result(i===2?'La tija sosté la planta i transporta l’aigua de les arrels a les fulles.':'Aquesta etiqueta correspon a '+['la flor','la fulla','','les arrels'][i]+'. Seguiu la línia que arriba a la part verda que sosté la flor.',i===2)
 })
}
{
 const {board,find,buttons,result}=activity(3,'Where do you end up?',
 '<p lang="en" class="directions"></p><div class="town" hidden lang="en">'+['Park','Museum','Library','Café','School','Shop','Bank','Start','Pool'].map((s,i)=>i===7?'<b>↑ Start</b>':'<button>'+s+'</button>').join('')+'</div><button class="turn">Passeu al plànol</button>',['Reuniu els fulls','Canvieu de ruta'])
 find('strong').lang='en'
 allTownLabels()
 function allTownLabels(){board.querySelectorAll('.town>*').forEach((cell,i)=>cell.setAttribute('aria-label',cell.textContent+', row '+(Math.floor(i/3)+1)+', column '+(i%3+1)))}
 let second=false,joined=false,map=false
 function paint(){
  find('.directions').textContent=second?'Start at the arrow. Go up one square. Move one square to the left.':'Start at the arrow. Go up two squares. Move one square to the right.'
  find('.directions').hidden=!joined&&map
  find('.town').hidden=!joined&&!map
  find('.turn').hidden=joined
  find('.turn').textContent=map?'Torneu a la consigna':'Passeu al plànol'
 }
 find('.turn').onclick=()=>{map=!map;paint();if(map)find('.town button').focus()}
 toggle(buttons[0],'Reuniu els fulls','Separeu els fulls',on=>{joined=on;map=false;paint()})
 buttons[1].onclick=()=>{second=!second;map=false;board.querySelectorAll('.town button').forEach(b=>b.removeAttribute('aria-pressed'));result();paint()}
 selectAnswer(board,'.town button',b=>{
  const ok=b.textContent===(second?'Café':'Library')
  result(ok?'Correcte! '+(second?'Start → School → Café':'Start → School → Museum → Library'):'Torneu a la fletxa i compteu les caselles cap amunt abans de girar.',ok)
 })
 paint()
}
{
 const {find,buttons}=activity(4,'Què passa quan es tanca l’interruptor?',
 '<div class="circuit"></div><p class="phase" role="status"></p>',['Tanqueu el circuit','Activeu el retard'])
 let closed=false,delay=false,timer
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
  buttons[0].textContent=closed?'Obriu el circuit':'Tanqueu el circuit'
  const note=closed?'Els contactes es toquen. El corrent circula i la bombeta s’encén.':'Els contactes estan separats. No hi circula corrent i la bombeta està apagada.'
  if(delay){
   find('.phase').textContent='L’explicació arribarà al cap de dos segons.'
   timer=setTimeout(()=>find('.phase').textContent=note,2000)
  }else find('.phase').textContent=note
 }
 buttons[0].onclick=()=>{closed=!closed;paint()}
 toggle(buttons[1],'Activeu el retard','Sincronitzeu el text',on=>{delay=on;paint()})
 paint()
}
{
 const narration='A l’octubre va ploure més que al setembre. Al novembre va ploure menys que a l’octubre, però més que al setembre.'
 const {board,find,buttons,result}=activity(5,'Quin mes concentra la meitat de la pluja del trimestre?',
 '<p>Precipitació mensual (mm)</p><div class="rain">'+[35,90,55].map((v,i)=>'<button style="--level:'+v+'%" aria-label="'+['Setembre','Octubre','Novembre'][i]+', '+v+' mil·límetres"><span>'+v+'</span><b>'+['Set.','Oct.','Nov.'][i]+'</b></button>').join('')+'</div><small>Dades fictícies per a l’activitat</small><p class="duplicate">'+narration+'</p>',['Amagueu el paràgraf'])
 board.insertAdjacentHTML('afterend','<details><summary>Text per llegir en veu alta</summary>'+narration+'</details>')
 toggle(buttons[0],'Amagueu el paràgraf','Mostreu el paràgraf',on=>find('.duplicate').hidden=on)
 selectAnswer(board,'.rain button',b=>{const ok=b.textContent.startsWith('90');result(ok?'A l’octubre van caure 90 dels 180 mm del trimestre. 90 ÷ 180 = 0,5.':'Sumeu els tres registres i dividiu el total per dos.',ok)})
}
{
 const {board,find,buttons,result}=activity(6,'Com canvia la variable total?',
 '<pre lang="en"><code></code></pre><div class="traceTable"></div><p class="explain" aria-live="polite"></p><div class="answerRow" hidden></div>',['Avanceu un pas','Proveu un altre cas'])
 let step=0,practice=false
 function paint(){
  const data=practice?[3,6,2]:[2,5,1]
  const lines=['total = 0','for valor in ['+data.join(', ')+']:','    total += valor']
  find('code').innerHTML=lines.map((l,i)=>'<span class="'+(!practice&&i===(step?2:0)?'activeLine':'')+'">'+l+'</span>').join('')
  const sum=n=>data.slice(0,n).reduce((a,b)=>a+b,0)
  find('.traceTable').innerHTML='<table><thead><tr><th>Volta</th><th>Valor</th><th>Total</th></tr></thead><tbody>'+data.map((v,i)=>'<tr><td>'+(i+1)+'</td><td>'+v+'</td><td>'+(i<step?sum(i)+' + '+v+' = '+sum(i+1):'?')+'</td></tr>').join('')+'</tbody></table>'
  find('.explain').textContent=practice?'Quin serà el total després de la tercera volta?':step?'Sumem '+data[step-1]+' al total anterior, que era '+sum(step-1)+'. Ara val '+sum(step)+'.':'Comencem amb un total de zero. Cada volta hi afegeix un valor de la llista.'
  buttons[0].textContent=step===3?'Torneu al principi':'Avanceu un pas'
  buttons[0].hidden=practice
  find('.answerRow').hidden=!practice
  find('.answerRow').innerHTML=[9,11,13].map(v=>'<button>'+v+'</button>').join('')
  result()
 }
 buttons[0].onclick=()=>{step=(step+1)%4;paint()}
 toggle(buttons[1],'Proveu un altre cas','Torneu al model',on=>{practice=on;step=on?1:0;paint()})
 selectAnswer(board,'.answerRow button',b=>{
  const ok=b.textContent==='11'
  if(ok){step=3;paint();find('.answerRow').hidden=true;find('.explain').textContent='El bucle ha recorregut els tres valors.';buttons[1].focus()}
  result(ok?'El total és 11 perquè 3 + 6 + 2 = 11.':b.textContent==='9'?'El total és 9 després de dues voltes. Encara falta l’última.':'Comproveu que només sumeu cada valor una vegada.',ok)
 })
 paint()
}

