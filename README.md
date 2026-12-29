# Disseny d’aula

Guia de disseny d’interfícies i experiència d’ús per a docents que preparen materials amb IA. Inclou 62 comparacions, demostracions interactives i indicacions en català per copiar al xat.

Obriu [la introducció](index.html), els [consells per categories](consells.html) o les [bones pràctiques](bones-practiques.html) directament. Els recursos són locals. L’adreça conserva els filtres i el consell seleccionat. Els desats només es conserven al navegador.

## Fonts i crèdits

La introducció parteix de la [Viquipèdia](https://ca.wikipedia.org/wiki/Interf%C3%ADcie_d%27usuari) i del [TERMCAT](https://tic.termcat.cat/ca/actualitat/apunts/termedelasetmana-experiencia-dusuari). Les bones pràctiques adapten els capítols 14–18 de la part IV de [The Cambridge Handbook of Multimedia Learning](https://doi.org/10.1017/9781108894333), editat per Richard E. Mayer i Logan Fiorella, Cambridge University Press, 3a edició, 2022.

12 consells inspirats en [Deslop UI](https://github.com/gwevans/skills/blob/0215c2b578d84263fdcf993e3200d635beeb04e6/skills/deslop-ui/SKILL.md) de Grant Evans ([MIT](LICENSE-Deslop.txt)), amb la versió 1.0.0 de Deslop UI for ChatGPT de Miquel Angel Fuentes. Les fitxes inclouen les fonts complementàries del W3C i de l’Office for National Statistics.

50 consells. Adaptació de *How to unslop your UI*, parts 1–5, de [Gokhan (@gkurttech)](https://x.com/gkurttech/). Cada consell indica la part i el número originals. Els casos d’aula són ficticis.

- Icones de [Lucide](LICENSE-Lucide.txt), inclosa PanelsTopLeft al favicon.
- Tipografia [Manrope](OFL.txt).
- [Llac de Braies](https://unsplash.com/photos/brown-house-near-body-of-water-zAjdgNXsMeg), de [Luca Bravo](https://unsplash.com/@lucabravo).
- [Lluna plena](https://unsplash.com/photos/full-moon-photography-uIf6H1or1nE), de [Mike Petrucci](https://unsplash.com/@mikepetrucci).

Les dues fotografies es distribueixen amb la [llicència Unsplash](https://unsplash.com/license).

- Els logotips de serveis de tercers s’utilitzen per il·lustrar el reconeixement de marques.

## Edició

Cada línia de `consells.js` conté set camps separats per barres verticals. Són l’identificador del vídeo i consell (A equival a 10), el tema, el títol, l’explicació, els dos peus d’exemple i la indicació per a la IA.

Les mostres són a `exemples.js`. La navegació i els controls es gestionen a `guia.js`. Els estils de les demostracions es distingeixen amb les classes `.bad` i `.good`.

## Disseny i activitats

Les cinc categories donen accés a un índex amb una icona i un cas d’aula per a cada consell. La correspondència és a `lessonMeta` dins de `consells.js`. Les guies superposades i els diagrames es generen a `grafics.js`. Les activitats de la introducció i els set principis del taller es gestionen a `taller.js`. Els estils compartits són a `estil.css` i `aula.css`.

La [llista de comprovació](llista.html) agrupa els 62 consells i els 7 principis. Les marques es desen al navegador amb els identificadors de les fitxes.

## Com preparar una fitxa

A la introducció, a cada consell i a cada principi podeu adaptar el títol, les dades i la consigna. La vista prèvia mostra el material per a l’alumnat. Els canvis es desen automàticament al navegador, per separat per a cada fitxa. A la introducció, cada versió de la pregunta té el seu esborrany. Per recuperar el text inicial, trieu "Restaureu la fitxa original" i confirmeu-ho. Si esborreu les dades del lloc, perdreu els esborranys. Podeu desar una còpia en PDF.

Consulteu la [revisió dels 69 criteris](AUDITORIA.md).
