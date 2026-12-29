const propostes={
 coherencia:'Prepara una pàgina web amb una pregunta que es resolgui relacionant un text i un esquema. Inclou només les dades i els detalls visuals que ajudin a trobar la resposta.',
 senyals:'Prepara una lectura guiada al web. Destaca una paraula que ajudi a entendre el primer paràgraf. Al següent, demana a l’alumnat que triï quina paraula destacaria i expliqui per què.',
 proximitat:'Crea un diagrama web adaptable que mostri com es relacionen les parts d’un conjunt. Posa el nom i una explicació breu al costat de cada part perquè es puguin llegir sense buscar una llegenda.',
 atencio:'Prepara una activitat web en què calgui seguir instruccions per interpretar una imatge. L’alumnat ha de poder consultar la imatge mentre escriu les respostes a la mateixa pàgina.',
 temps:'Programa una seqüència interactiva al web. Fes aparèixer cada explicació just quan es vegi el canvi corresponent. Permet aturar la seqüència per tornar a veure un pas.',
 redundancia:'Prepara una pàgina web per projectar durant una explicació oral. Deixa al costat de la imatge només les paraules necessàries per interpretar-la. Escriu el guió a les notes del docent i ofereix la transcripció a part.',
 model:'Crea un tutorial web que resolgui una tasca pas a pas i expliqui el perquè de cada decisió. Prepara una altra tasca semblant amb un pas per completar. Quan l’alumnat ja el domini, ofereix-li una versió sense pistes.'
}
for(const lesson of document.querySelectorAll('.lesson')){
 const host=document.createElement('section')
 lesson.querySelector('.principle').after(host)
 indicacionsIA.mount(host,propostes[lesson.id],'-'+lesson.id)
}
