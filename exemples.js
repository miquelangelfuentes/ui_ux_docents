const icon=n=>icons[n]
const btn=(text,kind='')=>'<span class="btn '+kind+'">'+text+'</span>'
const row=(a,b='')=>'<div class="row"><span>'+a+'</span><span>'+b+'</span></div>'
const title=s=>'<div class="title">'+s+'</div>'
const field=s=>'<div class="field">'+s+'</div>'
const tag=s=>'<span class="tag">'+s+'</span>'
const art=body=>'<svg class="art" viewBox="0 0 260 100" aria-hidden="true">'+body+'</svg>'
const landscape=art('<rect width="260" height="100" fill="#cfe6fd"/><circle cx="190" cy="30" r="20" fill="#ffbf52"/><path fill="#688bc6" d="M0 85 80 13 170 100H0"/><path d="M0 92Q80 48 170 78T260 54V100H0" fill="#259182"/><path d="M50 100Q180 42 260 85V100" fill="#186453"/>')
const earth=art('<rect width="260" height="100" fill="#000"/><circle cx="130" cy="50" r="46" fill="#3d7bd6"/><path d="M93 25l24 -12 12 23 -16 8 -6 21 -10 -10ZM131 40l23 -23 20 24 -13 14 -14 30 -9 -19Z" fill="#7cca93"/>')
const eclipse=art('<rect width="260" height="100" fill="#192645"/><circle cx="40" cy="42" r="30" fill="#ffca55"/><path d="M70 18 215 43 70 66" fill="#fff3ba" opacity=".4"/><circle cx="211" cy="42" r="19" fill="#76bfef"/><circle cx="139" cy="42" r="9" fill="#cecce1"/><path d="M139 33 202 42 139 51" fill="#0b132b"/><g fill="white" text-anchor="middle" font-size="12"><text x="40" y="91">Sol</text><text x="139" y="91">Lluna</text><text x="211" y="91">Terra</text></g>')
const list=(items,render)=>items.map(render).join('')
const subjects=['Llengua','Ciències','Música']
const times=['Avui','Demà','Divendres']
const books=['El petit príncep','Mecanoscrit','Mar i cel']
const changes={
'17':'Torna a carregar la imatge','48':'Reinicia la pregunta','39':'Canvia de pàgina','41':'Canvia d’activitat'}
function demo(id,g,alt=false){
const action=(a,k='')=>btn(a,g?k:'')
const arrow=icon('ChevronRight')
const file=icon('FileText')
const menu=(labels,ico)=>list(labels,(x,i)=>row(ico[i]+' '+x,arrow))
const lines=(left,right)=>list(left,(x,i)=>row(x,right[i]))
const options=['Missatges','Sortides','Recordatoris']
const toggle=(t,i)=>'<button role="switch" aria-label="'+t+'" aria-checked="'+(i!==1)+'"><span></span></button>'
const readings=()=>list(books,(b,i)=>{
let inner=file+' '+b
return id==='18'&&!g?row(inner,'<button data-read="'+i+'" aria-label="Obre '+b+'">'+arrow+'</button>'):'<button class="read '+(g?'highlight':'')+'" data-read="'+i+'">'+inner+arrow+'</button>'
})
switch(id){
case '36':return '<div class="doc">'+file+'Llengua catalana</div>'+title('Lliura la redacció')+'<div class="attachment">'+icon('FileType')+'<div>El viatge de la Júlia.pdf<small>PDF, 1,2 MB</small></div>'+icon('CircleCheck')+'</div><div class="actions">'+action('Cancel·la','bare')+action('Desa','muted')+btn('Lliura')+'</div>'
case '26':return title('Convida una docent')+'Correu electrònic'+field('anna@example.org')+btn(g?'Envia la invitació':'D’acord')
case '11':return title('Agenda')+lines(subjects,times)
case '58':return g?title('Alumne')+field('Nom i cognoms')+field('Grup')+title('Persona de contacte')+field('Nom i cognoms')+field('Telèfon'):field('Nom de l’alumne')+field('Nom del contacte')+field('Grup')+field('Telèfon')
case '43':return title('Lliura el treball')+row(file+' Mapa.pdf','8 MB')+'<div class="err">'+icon('CircleAlert')+(g?' El PDF supera el límit de 5 MB.':' S’ha produït un error.')+'</div>'+btn(g?'Tria un PDF més petit':'Torna-ho a provar')
case '34':return title('Lectures')+lines(books,times.map((t,i)=>i&&g?t:tag(t)))
case '33':return title('Notes sobre 10')+lines(g?['03/02','04/02','05/02']:['3 febr.','04-02','5 de febrer'],g?['7,5','8,0','9,0']:['7.5 punts','8/10','90 %'])
case '12':return title('Treball final')+(g?'PDF de fins a 5 MB':'Per adjuntar el treball final, fes clic al botó «Adjunta el PDF» que trobaràs aquí sota. El PDF pot ocupar fins a 5 MB.')+'<div>'+btn('Adjunta el PDF')+'</div>'
case '13':return (g?'':'<div class="stack">Opcions del document<div>Gestiona els esborranys</div></div>')+title('Vols eliminar l’esborrany?')+'No el podràs recuperar.<div>'+btn('Cancel·la','muted')+btn('Elimina','danger')+'</div>'
case '14':return title('Aula de català')+menu(['Agenda',g?'Apunts de classe':'El racó del saber','Qualificacions'],['','',''])
case '15':return title('Tasques')+(g?'':btn('Veure tasques','muted')+btn('Totes les tasques','muted'))+lines(['Resum del llibre','Dictat'],[arrow,arrow])
case '16':return title('Lliuraments')+lines(['Arnau','Júlia','Mar'],['Lliurat','Pendent','Lliurat'].map((x,i)=>g&&i!==1?x:tag(x)))
case '17':return title('El paisatge de muntanya')+'<div class="load">'+landscape+'</div>'+btn('Comença')
case '18':case '35':return title('Lectures')+readings()+'<div role="status"></div>'
case '19':return title('Biblioteca')+(g?menu(['Apunts','El relleu.pdf'],[icon('Folder'),file]):'Apunts'+field('Recurs seleccionat: El relleu.pdf')+btn('Inicia el recorregut'))
case '1A':return title('Lliuraments')+list(subjects,()=>row('<i class="bone"></i>',g?'<i class="bone short"></i>':icon('Loader')+' Carregant…'))
case '21':return title('Càlcul mental')+'Practica les multiplicacions.<div>'+btn('Comença el repte')+'</div>'
case '22':return title('El meu curs')+menu(['Lectures','Agenda','Exercicis'],g?['BookOpen','Calendar','Pencil'].map(icon):['📚','📅','✏️'])
case '23':return title('Tutoria de grup')+row(icon('Calendar')+' Dimecres','10 h')+(g?'':'<span style="color:#087044">● En directe</span>')
case '24':return (g?'':'<small>ACTIVITAT DE LECTURA</small>')+title('Lectura del capítol 3')+'Què descobreix la protagonista?<div>'+btn('Obre el llibre')+'</div>'
case '25':return title('Notes')+'<div class="scroll" tabindex="0" aria-label="Notes per matèria">'+lines([...subjects,'Història','Educació física','Anglès','Matemàtiques'],['8','7','9','8','6','7','10'])+'</div>'
case '27':return title('El relleu')+'<div>Observa la serralada.</div>'+title('El clima')+'<div>Compara les temperatures.</div>'
case '28':return title('Guia de treball')+menu(['Instruccions','Materials','Notes'],g?['','','']:['¶','§','†'])
case '29':return title('Enquesta del curs')+(g?icon('Inbox')+' Encara no hi ha respostes.':'<div class="chart">98 %</div>Valoracions positives')
case '2A':return title('Avisos')+list(options,(t,i)=>row(t,g||!i?toggle(t,i):i===1?'<input type="checkbox" aria-label="Sortides">':'<select aria-label="Recordatoris"><option>Sí</option><option>No</option></select>'))
case '31':return title('La Terra des de l’espai')+(g?'<img src="terra.jpg" alt="La Terra amb l’Àfrica al centre i bandes blanques de núvols" width="160" height="160">':earth)+'On veus núvols sobre l’Àfrica?'
case '32':return title('Eines de lectura')+menu(['Resumeix','Tradueix'],(g?['List','Languages']:['Sparkles','Sparkles']).map(icon))
case '37':return title('Fraccions')+(g?'Aprèn a sumar dues fraccions amb el mateix denominador.':'Descobreix el teu potencial i porta les matemàtiques al següent nivell.')+'<div>'+btn('Comença')+'</div>'
case '38':return '<section>'+title('Materials')+menu(['Mapa','Guia'],[icon('Map'),icon('BookOpen')])+'</section><section>'+title('Activitats')+row(icon('Pencil')+' Exercicis',arrow)+'</section>'
case '39':return '<div class="'+(alt?'changed':'')+'">'+row('Temari','Notes')+title(alt?'Notes':'Temari')+lines(subjects,alt?['8','7','9']:[arrow,arrow,arrow])+'</div>'
case '3A':return title('Nou grup')+'Nom del grup'+field('Primer B')+btn('Crea el grup')
case '41':return '<div class="'+(alt?'other':'')+'">'+title(alt?'Dictat':'Lectura')+(alt?'Escriu el que sentiràs.':'Llegeix el conte en veu alta.')+'<div>'+btn('Comença')+'</div></div>'
case '42':return title('Agenda')+row('Recordatoris',toggle('Recordatoris',1))+'<div role="status"></div>'
case '44':return title('Avaluació')+lines(['Projecte','Exposició oral','Diari'],['9,5','10,0','7,0'])
case '45':return title('Resposta curta')+field('La llum del Sol')+btn('Desa la resposta'+(g?'':' '+icon('ArrowRight')))
case '46':return title('Treball de recerca')+row(file+' Recerca.pdf',icon('Check'))+(g?'Hem rebut el treball. El docent encara l’ha de revisar.':'Tramesa registrada. Validació del receptor pendent.')
case '47':return title('Ecosistemes')+'Quins animals viuen al bosc?'+field('Escriu la resposta')
case '48':return title('Quina és la capital d’Itàlia?')+list(['Milà','Roma','Venècia'],x=>row(icon('Circle')+' '+x))
case '49':return title('Materials')+(g?'<ul>':'<ol>')+'<li>Llapis</li><li>Goma</li><li>Regle</li>'+(g?'</ul>':'</ol>')
case '4A':return '<div class="nested">'+landscape+'</div>'+title('Paisatges de muntanya')
case '51':return title('Eclipsi solar')+(g?eclipse:'El Sol, la Lluna i la Terra queden alineats. La Lluna se situa entre el Sol i la Terra.')+row('Observació a classe','15 min')
case '52':return title('Les capes del mar')+list(['Superfície','Zona intermèdia','Fons marí'],x=>'<div class="ocean">'+x+'</div>')
case '53':return '<div class="url">'+icon('Link')+' <span>materials.example/</span></div>'+title('Recursos de música')+'<select aria-label="Curs"><option value="">Tots els cursos</option><option value="3">3r</option><option value="4">4t</option></select><div class="results">'+row('Ritmes','3r')+row('Instruments','4t')+'</div>'
case '54':return title('Horari')+(g?'<table><tr><th>Matèria</th><th>Aula</th><th>Hora</th></tr>':'')+list(subjects,(x,i)=>{let cells=[x,['B2','A1','B3'][i],(9+i)+'.00'];return g?'<tr><td>'+cells.join('</td><td>')+'</td></tr>':row(cells.join(' | '))})+(g?'</table>':'')
case '55':return title('Privacitat')+'<div class="squeeze"><span>Qui pot escriure comentaris?</span>'+field('Només docents '+icon('ChevronDown'))+'</div>'
case '56':return title('Tutoria')+(g?'':btn('Canvia l’aula','muted')+btn('Canvia l’hora','muted'))+lines(['Aula 4','10.00 h'],g?[btn('Canvia l’aula','muted'),btn('Canvia l’hora','muted')]:['',''])
case '57':return (g?'':title('Bon dia, Laia!')+'Quina alegria tornar-te a veure!')+title('Tasques pendents')+lines(['Mapa físic','Comentari de text'],times)
case '59':return title('Matèries')+menu(subjects,(g?['BookOpen','Microscope','Music']:['Square','Square','Square']).map(icon))
case '5A':return title('Obre amb')+'<div class="logos">'+list(['Google Drive','YouTube','Google Classroom'],(x,i)=>'<span tabindex="0" role="img" aria-label="'+x+'" title="'+x+'"><svg viewBox="0 0 32 32">'+['<path fill="#159960" d="M11 3h10L9 25H0Z"/><path fill="#fabc05" d="M11 3h10l11 20H22Z"/><path fill="#3880ea" d="M0 22h32l-5 7H5Z"/>','<rect y="5" width="32" height="22" rx="6" fill="red"/><path d="M13 11v10l9-5" fill="white"/>','<rect y="3" width="32" height="26" fill="#ffc632"/><path fill="#108865" d="M3 6h26v20H3Z"/><circle fill="white" cx="16" cy="13" r="3"/><path fill="white" d="M10 21q6-10 12 0"/>'][i]+'</svg>'+(g?'<span>'+x+'</span>':x)+'</span>')+'</div>'
}
}
