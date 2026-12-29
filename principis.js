const propostes={
 coherencia:'Prepara una fitxa amb una pregunta que es resolgui relacionant un text i un esquema. Inclou només les dades i els detalls visuals que ajudin a trobar la resposta.',
 senyals:'Divideix una explicació en tres parts. Destaca la idea clau de la primera, assenyala una relació a la segona i deixa que l’alumnat decideixi què destacaria a la tercera.',
 proximitat:'Dibuixa una làmina que mostri com es relacionen les parts d’un conjunt. Posa el nom i una explicació breu al costat de cada part perquè es puguin llegir sense buscar una llegenda.',
 atencio:'Prepara una tasca que demani consultar una imatge mentre se segueixen tres instruccions. Situa les instruccions i els espais de resposta a la mateixa pàgina que la imatge.',
 temps:'Representa un procés en tres passos. Fes aparèixer cada explicació just quan es vegi el canvi corresponent. Permet fer una pausa i tornar a veure cada pas.',
 redundancia:'Crea tres diapositives per a una explicació oral. Deixa a la pantalla la imatge i les paraules imprescindibles per interpretar-la. Posa el guió a les notes del docent i ofereix la transcripció a part.',
 model:'Prepara tres tasques que es resolguin amb el mateix procediment. Explica cada pas de la primera, deixa un pas de la segona per completar i presenta la tercera sense pistes.'
}
for(const lesson of document.querySelectorAll('.lesson')){
 const host=document.createElement('section')
 lesson.querySelector('.principle').after(host)
 indicacionsIA.mount(host,propostes[lesson.id],'-'+lesson.id)
}
