const propostes={
 coherencia:'Prepareu una fitxa d’una pàgina per a {curs} amb una pregunta que es pugui resoldre a partir d’un text breu i un esquema. Incloeu només les dades i els detalls visuals que l’alumnat necessiti per raonar la resposta. Deixeu espai per justificar-la. En un solucionari a part, indiqueu quina informació del text i de l’esquema cal relacionar.',
 senyals:'Elaboreu una lectura guiada per a {curs} que ajudi a distingir la idea principal dels detalls. Dividiu el text en tres paràgrafs curts. Destaqueu una paraula clau al primer i assenyaleu amb una fletxa la relació entre dues idees al segon. Deixeu el tercer sense marques perquè l’alumnat decideixi què destacaria i expliqui per què.',
 proximitat:'Dibuixeu una làmina per a {curs} que expliqui com es relacionen les parts d’un conjunt. Situeu el nom i una explicació breu al costat de cada part. Si cal, uniu-los amb una línia curta que no travessi altres etiquetes. Prepareu una segona versió amb dues etiquetes en blanc perquè l’alumnat les completi i expliqui quina funció té cada part.',
 atencio:'Dissenyeu una activitat per a {curs} en què calgui seguir tres instruccions per interpretar una imatge. Presenteu la imatge i les instruccions en una mateixa pàgina. Situeu al costat de cada pas l’espai on cal respondre. Assegureu-vos que es pugui consultar la imatge mentre s’escriu, sense girar full ni canviar de pantalla.',
 temps:'Creeu una presentació interactiva per a {curs} que mostri un procés en tres moments. Mantingueu el mateix dibuix de base. A cada pas, feu visible el canvi just quan aparegui la frase que l’explica. Afegiu controls per avançar, tornar enrere i repetir el pas. Abans de mostrar el canvi final, demaneu a l’alumnat que anticipi què passarà.',
 redundancia:'Prepareu tres diapositives per explicar un concepte a {curs}. Poseu a cada diapositiva una imatge informativa, un títol i només les paraules o xifres necessàries per interpretar-la. Escriviu a les notes del docent què dirà mentre la mostra, sense repetir el discurs a la pantalla. Oferiu la transcripció en un document separat i acabeu amb una pregunta sobre la imatge.',
 model:'Construïu una seqüència de tres problemes per a {curs} que es resolguin amb el mateix procediment. Resoleu el primer pas a pas i expliqueu per què preneu cada decisió. Al segon, deixeu un pas intermedi perquè l’alumnat el completi i el justifiqui. Al tercer, canvieu les dades i retireu les pistes. Poseu les solucions dels dos últims problemes en un full a part.'
}
for(const lesson of document.querySelectorAll('.lesson')){
 const host=document.createElement('section')
 lesson.querySelector('.principle').after(host)
 const course=lesson.querySelector('.context').firstChild.textContent.trim()
 indicacionsIA.mount(host,course,propostes[lesson.id],'-'+lesson.id)
}
