# Septo sistólico en la apical enfocada del VD

En **Vistas → VD** y **Medir → VD 2D + basal**, la anatomía analítica ahora conserva más señal de tejido junto a la cara derecha del septo en sístole. El preset busca una sección completa del ventrículo en diástole y sístole. En Rodero se conservó la imagen previa como control. La comparación usa el contorno automático elegido como referencia docente. [Antes y después en el sano y en la hipertensión pulmonar](../../build/septo-vd/comparacion-septo.jpg)

## Causa y ajuste

En el sano analítico, a 2 mm del borde automático el mapa de tejidos ya mostraba miocardio septal. Sin embargo, con la sonda quieta el gris aumentaba lentamente hacia el interior del septo en sístole. El render aplicaba la orientación de las fibras del VI hasta el extremo del septo que limita con el VD. A incidencia rasante se atenuaba también la contribución difusa de esta cara. La mezcla con el retorno difuso de la pared derecha ahora aumenta suavemente a través de la mitad del espesor más próxima al VD. El término es previo a la formación de la imagen y conserva la textura del material, la incidencia y la dispersión del haz. La magnitud de la contribución es una aproximación del simulador. En aquella versión el render de Rodero carecía de una coordenada de profundidad a través del septo. La revisión posterior la obtiene de los perfiles de la TC. [Trazado del VD y resultados en Rodero](vd-trazable.md)

El segundo efecto estaba en el plano. El preset analítico partía de una dirección declarada. Un corte vecino podía perder una fracción importante del cuerpo del VD en sístole mientras la cavidad diastólica seguía pareciendo amplia. El enfoque compara la longitud y el área proyectadas en cada fase, incluidas las dos posiciones vecinas a 4°. Elige una sección con ambas inserciones y extensión mantenida al abanicar. Se mantiene el punto de apoyo. La selección usa el corte del volumen 3D, y la consola calcula después la FAC sobre el cine adquirido. En nueve de diez casos analíticos cambió la orientación inicial. El sano conservó la suya.

Se ajustó con el sano y la hipertensión pulmonar. El prolapso mitral se reservó hasta la comparación. Como referencia visual se examinaron los dos ejemplos públicos en movimiento de RVENet, de una persona sana y de un paciente con insuficiencia cardíaca. Se prestó atención al límite que mira a la sangre, a sus interrupciones locales y al cambio de la textura durante el latido. Son estudios de sujetos y equipos distintos. [Ejemplos de RVENet](https://rvenet.github.io/dataset/) · [Plano enfocado del VD en la guía de la ASE](https://www.asecho.org/guideline/right-heart-in-adults-pulmonary-hypertension/)

## Cine WebGL2 y borde docente

Se capturaron 4.344 imágenes por versión en WebGL2 físico sobre Metal en un Apple M5 Max, con el formador de red, un sector de 80° y 20 cm de profundidad. Cada uno de los 20 estudios incluye cuatro posiciones en el orden 0°, +4°, −4° y vuelta a 0°, con latidos completos y una adquisición paralela que mantiene inmóvil la sonda. En los 20 retornos, los ocho últimos cuadros coincidieron píxel a píxel en gris y en etiquetas con el cine fijo al mismo tiempo. La medición fue posible en 79 de 80 posiciones. En la estenosis mitral de Rodero a −4° la consola rechazó el contorno incompleto y se pudo medir de nuevo al volver. Una profundidad de 6 cm y un zoom que cortaba el ápex provocaron el rechazo en los 20 estudios. [Resultados por posición](../../build/septo-vd/posiciones.csv) · [Controles de retorno y encuadre](../../build/septo-vd/controles.csv)

Se midió el gris de 1,5 a 3,5 mm a cada lado del contorno, entre el 30 % y el 75 % de la altura del VD. Las secciones son paralelas al anillo. El contraste es la diferencia media entre el gris del tejido y el de la cavidad en una escala de 0 a 255. El desplazamiento aparente es la distancia entre el máximo gradiente del perfil suavizado y el borde automático. Estas son dos medidas de imagen en esta prueba.

| Mediana en los cuadros telesistólicos medidos | Antes | Ajustado |
|---|---:|---:|
| Contraste analítico, 40 posiciones | 10,9 | 19,1 |
| Distancia absoluta al máximo gradiente, analítica | 2,5 mm | 0,5 mm |
| Contraste Rodero, 39 posiciones | 32,3 | 32,3 |
| Distancia absoluta al máximo gradiente, Rodero | 0,5 mm | 0,5 mm |

El contraste aumentó en 39 de las 40 posiciones analíticas. En el retorno de la insuficiencia aórtica severa cambió de 11,6 a 10,9. Considerando todos los cuadros de eyección a sonda estable en los diez casos analíticos, la mediana pasó de 19,2 a 27,9. Con solo el ajuste acústico y el plano exactamente anterior, el contraste telesistólico pasó de 10,9 a 21,2 y se conservaron todos los mapas, áreas y vértices medidos en ambas anatomías. El plano nuevo también tiene un efecto en el aspecto. Se comprobó que los 4.344 cuadros de la fuente final empaquetada coincidieran con la versión suministrada al lector ciego. [Perfiles por cuadro](../../build/septo-vd/cuadros.csv) · [Control acústico y recaptura de entrega](../../build/septo-vd/aislamiento.json)

## FAC y cines de las diez patologías y controles

La tabla da la FAC automática en porcentaje, primero en neutro, luego a +4°, a −4° y al volver. En cada vídeo se ve arriba el sector gris previo y el ajustado. Debajo aparece el borde automático de cada versión en el mismo cuadro.

| Caso | Analítica, 0 / +4 / −4 / vuelta | Rodero, 0 / +4 / −4 / vuelta |
|---|---|---|
| Sano | [53,0 / 61,8 / 51,7 / 53,0](../../build/septo-vd/galeria/normal-excellent-window/analytic/cine.mp4) | [41,6 / 41,8 / 51,3 / 41,7](../../build/septo-vd/galeria/normal-excellent-window/rodero/cine.mp4) |
| Hipertensión pulmonar | [29,9 / 32,5 / 28,6 / 30,2](../../build/septo-vd/galeria/pulmonary-hypertension-rv/analytic/cine.mp4) | [33,6 / 33,1 / 41,1 / 33,7](../../build/septo-vd/galeria/pulmonary-hypertension-rv/rodero/cine.mp4) |
| Infarto inferior antiguo | [52,4 / 55,6 / 50,2 / 52,4](../../build/septo-vd/galeria/inferior-rwma/analytic/cine.mp4) | [35,7 / 36,2 / 40,0 / 35,7](../../build/septo-vd/galeria/inferior-rwma/rodero/cine.mp4) |
| Insuficiencia cardíaca con IM | [44,1 / 47,2 / 39,9 / 43,5](../../build/septo-vd/galeria/hfref-severe-mr/analytic/cine.mp4) | [19,8 / 20,0 / 20,2 / 19,1](../../build/septo-vd/galeria/hfref-severe-mr/rodero/cine.mp4) |
| Estenosis aórtica severa | [50,0 / 55,5 / 47,5 / 50,0](../../build/septo-vd/galeria/aortic-stenosis-severe/analytic/cine.mp4) | [41,0 / 40,3 / 43,4 / 41,1](../../build/septo-vd/galeria/aortic-stenosis-severe/rodero/cine.mp4) |
| MCHO con SAM | [53,0 / 55,9 / 49,2 / 52,9](../../build/septo-vd/galeria/hocm-sam/analytic/cine.mp4) | [33,7 / 32,4 / 35,3 / 33,7](../../build/septo-vd/galeria/hocm-sam/rodero/cine.mp4) |
| Prolapso con IM | [45,6 / 46,5 / 43,0 / 46,3](../../build/septo-vd/galeria/mvp-primary-mr/analytic/cine.mp4) | [26,9 / 25,3 / 23,8 / 26,5](../../build/septo-vd/galeria/mvp-primary-mr/rodero/cine.mp4) |
| Taponamiento | [56,6 / 62,1 / 38,4 / 52,9](../../build/septo-vd/galeria/pericardial-effusion-tamponade/analytic/cine.mp4) | [35,3 / 34,9 / 23,0 / 32,5](../../build/septo-vd/galeria/pericardial-effusion-tamponade/rodero/cine.mp4) |
| Insuficiencia aórtica severa | [60,0 / 64,8 / 55,2 / 59,9](../../build/septo-vd/galeria/aortic-regurgitation-severe/analytic/cine.mp4) | [33,1 / 33,7 / 35,4 / 35,0](../../build/septo-vd/galeria/aortic-regurgitation-severe/rodero/cine.mp4) |
| Estenosis mitral severa | [46,7 / 55,2 / 47,1 / 47,1](../../build/septo-vd/galeria/mitral-stenosis-severe/analytic/cine.mp4) | [53,2 / 47,3 / rechazado / 53,6](../../build/septo-vd/galeria/mitral-stenosis-severe/rodero/cine.mp4) |

La diferencia mediana de FAC entre el primer plano neutro y +4° en el modelo analítico se redujo de +9,6 a +4,0 puntos. La dirección del cambio sigue siendo positiva en los diez casos. En el prolapso reservado bajó de +15,1 a +0,9 puntos. Persisten la diferencia del sano (+8,7 puntos) y la de la estenosis mitral analítica (+8,5, antes +4,1). Rodero presenta una FAC de 41,1 % con hipertensión pulmonar a −4° frente a 33,6 % en el plano enfocado. Al evaluar un alumno importa documentar el plano que realmente obtuvo.

En la estenosis mitral analítica a +4° la consola reconoce una A5C. En ese corte, las etiquetas del volumen muestran TSVI, válvula y raíz aórtica tanto en diástole como en sístole. En sístole ocupan 2,31, 0,14 y 4,94 cm², respectivamente. La FAC del 55,2 % corresponde a ese plano anterior. Al volver, reaparece el plano enfocado, con una FAC del 47,1 %. [Cine del cambio de plano](../../build/septo-vd/galeria/mitral-stenosis-severe/analytic/cine.mp4)

En Rodero también había una discrepancia en el rótulo del plano. Antes, 24 de 80 lecturas con la sonda en neutro o de vuelta al origen indicaban A5C. Las referencias teóricas del TSVI y de la válvula podían quedar cerca del haz aunque en la imagen estuvieran ausentes. Ahora el reconocimiento incorpora las muestras de salida aórtica y tricúspide que recibe el haz. Cuando dos planos apicales empatan por debajo del umbral docente de 50, la consola los identifica como indeterminados.

En la adquisición de control, las 160 lecturas del VD en neutro o a la vuelta y las 280 de los presets A2C, A3C, A4C y A5C recibieron el nombre esperado en las dos anatomías. Con la sonda a −4° las 60 lecturas correspondieron al VD. A +4° hubo cuatro lecturas indeterminadas en Rodero, todas con 17/100 y repartidas entre la estenosis aórtica y la mitral. El rótulo se recuperó al volver. Este cambio afecta a la interpretación del plano por la consola. [580 lecturas por caso, plano y ángulo](../../build/septo-vd/reconocimiento-apical.json) · [Rótulos en los cuadros de medición de la entrega](../../build/septo-vd/vistas-medidas.csv)

## Lectura ciega con Fable 5.2

Se sortearon códigos de estudio y el lado A/B de la versión en cada posición. Al lector se le entregaron solo 60 láminas sintéticas en cinco lotes de Claude Code, con el modelo `claude-fable-5-2`, esfuerzo `xhigh` y sin herramientas. Incluían 80 latidos completos en cuadros consecutivos, 952 cuadros por versión, más las ampliaciones en el mismo instante sistólico. La tarea fue seguir el borde, indicar cuándo se perdía y marcar su coordenada horizontal a una altura indicada, con la ubicación horizontal del borde oculta. Las cuarenta parejas de Rodero son controles idénticos. La clave A/B permaneció en coordinación. [Material del lector](../../build/septo-vd/ciego/lector) · [Clave para coordinación](../../build/septo-vd/ciego/coordinacion/clave.json)

| Anatomía | Prefirió ajuste | Prefirió previa | Empate | No valorable | Pares con marcas cotejables | Distancia horizontal absoluta mediana antes / después |
|---|---:|---:|---:|---:|---:|---|
| Analítica | 8 | 11 | 20 | 1 | 37 de 40 | 8,0 / 8,0 mm |
| Rodero | 1 | 0 | 39 | 0 | 39 de 40 | 5,6 / 5,6 mm |

La mejora del contraste junto al borde docente se pudo medir. La lectura perceptiva fue mixta. En la estenosis mitral analítica Fable prefirió el ajuste en las cuatro posiciones. En hipertensión pulmonar dio cuatro empates. En el prolapso y la MCHO con SAM eligió la versión previa en las ocho comparaciones y describió pérdida del límite durante la sístole. En el sano a −4° consideró que ambas secuencias eran ilegibles durante parte de la sístole. Señaló al menos un cuadro dudoso en 26 de los 40 latidos analíticos de cada versión. Marcó el septo en 39 de las 40 imágenes sistólicas previas y en 37 de las ajustadas. En Rodero eligió una copia en una de las 40 parejas idénticas. La prueba no incluyó lectores humanos.

En la relectura guiada, el punto turquesa identifica la intersección del borde automático con la altura solicitada. La cruz naranja es la marca de Fable, guardada antes de revelar la clave. En el prolapso ajustado, sus tres marcas quedan de 12,0 a 13,4 mm a la derecha del borde. A −4° dejó la coordenada en blanco. La diferencia entre la preferencia visual y la ubicación del borde puede verse en los mismos cuadros. [Relectura del prolapso](../../build/septo-vd/ciego/relectura/mvp-primary-mr-analytic.png) · [Relectura de MCHO](../../build/septo-vd/ciego/relectura/hocm-sam-analytic.png) · [Relectura de hipertensión pulmonar](../../build/septo-vd/ciego/relectura/pulmonary-hypertension-rv-analytic.png)

Para repetir la lectura con personas, los 20 vídeos A/B reproducen a 15 cuadros por segundo los mismos latidos de las láminas. La hoja de respuestas y la clave se encuentran en carpetas distintas. Se verificaron la decodificación, el recuento de cuadros y el SHA-256 de los 20 vídeos de la galería y los 20 vídeos ciegos. [Vídeos ciegos](../../build/septo-vd/ciego/cines) · [Hoja de respuestas](../../build/septo-vd/ciego/cines/hoja.csv) · [Verificación de los 40 vídeos](../../build/septo-vd/videos-verificados.json)

Las coordenadas se cotejaron con el contorno del mismo cuadro a la misma altura. Son lecturas repetidas de un solo modelo en diez casos por anatomía. Las respuestas originales y sus motivos se conservaron antes de revelar la asignación. La API registró 5 consultas por US$7,28. [Resultados en ciego por posición](../../build/septo-vd/ciego/fable/comparacion.csv) · [Resumen de la lectura](../../build/septo-vd/ciego/fable/resumen.json)

## Consola y reproducción

Se accionó **Medir → VD 2D + basal** para los diez casos y las dos anatomías en la consola distribuida. Los veinte devolvieron medición. En 18 comparaciones CPU/WebGL2 del sano, la hipertensión pulmonar y el prolapso analíticos, con los haces de los tres planos y en ambas fases, la discrepancia relativa máxima de amplitud fue 0,052 % y la concordancia mínima de estructura superó el 99,99 %. El ZIP final arrancó y se recargó en frío, con 14 recursos locales y cero solicitudes externas de la aplicación. Pasaron 565 pruebas automatizadas. [Consola analítica](../../build/septo-vd/consola-empaquetada-analitica/consola.json) · [Consola Rodero](../../build/septo-vd/consola-empaquetada-rodero/consola.json) · [Paridad](../../build/septo-vd/paridad.json) · [Comprobación del ZIP final](../../build/septo-vd/offline-definitivo.json)

Se cronometró el mando de inclinación de la consola hasta el dibujo del primer bitmap con el nuevo ángulo. Se alternaron las dos versiones en orden antes–ajuste–ajuste–antes, con 96 gestos medidos por versión en sano e hipertensión pulmonar y con ambas anatomías. La mediana fue 23,5 ms antes y 18,1 ms después. El percentil 95 fue 31,8 y 30,3 ms en este equipo. [Tiempo por gesto y caso](../../build/septo-vd/latencia-sonda.json)

La selección inicial desde A4C tiene un coste distinto. En cuatro selecciones por versión y anatomía se midió desde el clic en VD hasta el primer cuadro dibujado con la rotación y el tilt del preset. En analítica la mediana pasó de 3,45 a 4,45 s. En Rodero pasó de 3,91 a 3,93 s. El enfoque se reutiliza al volver al mismo preset en el mismo modelo. [Tiempos de selección del plano](../../build/septo-vd/latencia-preset.json)

La reconstrucción usa el trazador del simulador. El parche se puede invertir sobre una copia para obtener la fuente anterior. Para aislar el aspecto se copian en la fuente anterior los tres archivos del cambio acústico, en acústica, render procedural y pases GLSL. [Parche de la aplicación](../../build/septo-vd/cambios.patch)

```sh
OUT=build/septo-vd
node scripts/captureAtrialMorphology.mjs "$OUT/antes" "$FUENTE_ANTERIOR" '' analytic,rodero fac rv-focused
node scripts/captureAtrialMorphology.mjs "$OUT/final" . '' analytic,rodero fac rv-focused
node scripts/captureAtrialMorphology.mjs "$OUT/fijo" . '' analytic,rodero fac rv-focused fixed
node --import tsx scripts/traceRvFacCines.mjs "$OUT/antes" --contours
node --import tsx scripts/traceRvFacCines.mjs "$OUT/final" --contours
python3 scripts/auditRvSeptum.py "$OUT" --movies
```

Para repetir el control de reconocimiento, ejecuta `node scripts/verifyRvApicalViews.mjs . build/septo-vd/reconocimiento-apical.json` con Chromium físico y los mismos parámetros de Playwright de la captura. Para una nueva lectura se genera una edición vacía de los materiales ciegos con `prepareBlindRvSeptum.py`. El lector externo usa `readBlindRvSeptum.py` y el coordinador abre la clave con `scoreBlindRvSeptum.py --overlays` para cotejar las marcas sobre el cuadro exacto. Para el aislamiento, `auditRvSeptum.py --isolate --release entrega-clinica` compara las adquisiciones `acustica-mismo-plano` y `entrega-clinica` con sus respectivas referencias. Las capturas y los lectores de la API usan solo datos sintéticos de EKO.
