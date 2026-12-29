const propostes={
 coherencia:'Prepareu una fitxa amb una pregunta que es resolgui relacionant un text i un esquema. Incloeu només les dades i els detalls visuals que ajudin a trobar la resposta.',
 senyals:'Dividiu una explicació en tres parts. Destaqueu la idea clau de la primera, assenyaleu una relació a la segona i deixeu que l’alumnat decideixi què destacaria a la tercera.',
 proximitat:'Dibuixeu una làmina que mostri com es relacionen les parts d’un conjunt. Poseu el nom i una explicació breu al costat de cada part perquè es puguin llegir sense buscar una llegenda.',
 atencio:'Prepareu una tasca que demani consultar una imatge mentre se segueixen tres instruccions. Situeu les instruccions i els espais de resposta a la mateixa pàgina que la imatge.',
 temps:'Representeu un procés en tres passos. Feu aparèixer cada explicació just quan es vegi el canvi corresponent. Permeteu fer una pausa i tornar a veure cada pas.',
 redundancia:'Creeu tres diapositives per a una explicació oral. Deixeu a la pantalla la imatge i les paraules imprescindibles per interpretar-la. Poseu el guió a les notes del docent i oferiu la transcripció a part.',
 model:'Prepareu tres tasques que es resolguin amb el mateix procediment. Expliqueu cada pas de la primera, deixeu un pas de la segona per completar i presenteu la tercera sense pistes.'
}
for(const lesson of document.querySelectorAll('.lesson')){
 const host=document.createElement('section')
 lesson.querySelector('.principle').after(host)
 indicacionsIA.mount(host,propostes[lesson.id],'-'+lesson.id)
}
