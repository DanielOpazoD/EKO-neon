# Corazón derecho y mitral en cine 2D

En A4C había dos motivos para perder de vista la pared libre del ventrículo derecho. Parte de la pared salía del abanico y, dentro del sector, el eco oblicuo apenas se distinguía de la cavidad. En PLAX, las valvas podían conservar un tramo brillante aunque cambiara su orientación. Los vídeos muestran el sector completo, sin guías ni etiquetas sobre la imagen, y una ampliación fija de la mitral.

## Qué cambió en la exploración

Al seleccionar **Vistas → A4C** en 2D desde los ajustes iniciales, el simulador abre el sector a 100°, centra el haz 6° hacia el VD dentro del plano y ajusta la profundidad de 16 a 18 cm. El ajuste de profundidad da espacio a las aurículas en los casos dilatados. Se conserva el apoyo físico de la sonda al inclinarla o girarla. El preset respeta un sector personalizado distinto de 80° y 100°, el zoom activo, una profundidad distinta de la inicial y las adquisiciones con medición activa. El ancho y la profundidad elegidos en el preset quedan visibles en los mandos de la consola.

En la anatomía analítica, el grano de la pared derecha se desplaza con la contracción longitudinal del VD y con el llenado y vaciamiento de la AD. El grano mitral se referencia a la inserción y a la posición a lo largo de cada valva. En Rodero se usa el desplazamiento de tejido del volumen registrado. La contribución difusa de la pared derecha y el retorno de las valvas dependen del ángulo del haz. En el anillo mitral se calcula la normal local sobre el anillo en silla de montar. CPU y WebGL2 aplican el mismo ajuste.

## Qué se ve y qué se midió

Se capturaron 87 pares de cuadros por caso, anatomía y vista en WebGL2 físico (Apple M5 Max). Fueron **8.700 pares**, con el formador de imagen en red, distribuidos entre A4C, A2C, PLAX y las dos vistas apicales enfocadas al VD y a la AD. Cada serie incluye sonda quieta, una inclinación hasta +4° y −4° y regreso. El mapa anatómico polar coincidió muestra a muestra en todos los pares. En las comparaciones de ancho y profundidad, 15 cuadros por segundo mantuvieron sincronizados el tiempo simulado y la fase del latido entre adquisiciones con distinta cadencia nativa. [Mediciones de la imagen](../../build/fidelidad-2d/apariencia.json) · [Comprobación del sector](../../build/fidelidad-2d/encuadre.json)

| Observación | Antes | Después |
|---|---:|---:|
| Contraste de la pared libre del VD con la sangre, niveles de gris sobre 255 | 21,3 | 34,3 |
| Contraste del techo de la AD con la sangre, niveles de gris sobre 255 | 25,9 | 27,6 |
| Mayor región brillante continua de las valvas en PLAX, píxeles | 15,5 | 8,5 |
| Correlación del grano del VD entre cuadros consecutivos durante la inclinación | 0,37 | 0,43 |
| Correlación del grano del techo de la AD durante la inclinación | 0,14 | 0,16 |

Los valores resumen las medianas por caso y anatomía, sobre sectores de 512 × 424 píxeles. En A4C se siguieron radios que cruzaban desde la luz a la pared libre o al techo. En PLAX se mantuvo el umbral de brillo de la toma original de cada combinación. El contraste del VD aumentó en 20 de 20 combinaciones y el del techo auricular en 19. En la estenosis mitral analítica, el contraste del techo cambió de 26,4 a 26,1. La región brillante mitral se redujo en 19 de 20 combinaciones. En la insuficiencia cardíaca con IM y Rodero cambió de 16 a 17 píxeles.

En el caso sano y en la hipertensión pulmonar se repitió la adquisición con la sonda fija en ambas anatomías y ventanas. Tras nueve cuadros de recuperación, el error absoluto medio de gris frente a esa toma fija fue como máximo 0,00004 sobre 255. El seguimiento del grano auricular volvió a ser más variable en el primer tramo del retorno (correlación mediana de 0,23 a 0,19). Las referencias humanas utilizadas para juzgar el aspecto fueron dos estudios apicales de CAMUS y las vistas armónicas PLAX de los sujetos 2 y 6 de TU/e. La valoración de estas nuevas imágenes por ecocardiografistas en ciego sigue pendiente. [CAMUS](https://www.creatis.insa-lyon.fr/Challenge/camus/) · [Datos cardíacos de TU/e](https://github.com/open-h/Open-H-RF/blob/main/datasets/tue-cardiac/README.md) · [Comparación PLAX de referencia](../paso-2/PLAX-antes-despues.png)

## Encuadre y medidas

A 20 cm, el borde lateral del sector intersectaba la pared del VD en 1.209 de 1.360 cuadros a 80°, en 301 al abrir a 100° y en cero al centrar también los 6°. La luz del VD pasó de 960 a uno y a cero cuadros, respectivamente. La luz de ambas cavidades izquierdas permaneció dentro de los laterales en las tres posiciones. El origen y la normal del plano coincidieron en cada cuadro, incluso durante el barrido.

En el preset de consola se probaron también las profundidades de 16 y 18 cm. Con el ajuste anterior (80°, 16 cm), la pared del VD tocaba el lateral en 1.210 de 1.360 cuadros. La pared auricular izquierda tocaba el fondo en 406 cuadros y la derecha en 143. Con el ajuste completo (100°, centro −6°, 18 cm) ninguno de los 1.360 cuadros cortó las cavidades, las paredes de los cuatro compartimentos, las valvas mitrales ni los anillos mitral y tricuspídeo por el lateral o el fondo. Para escoger el centrado se comprobó también la pared lateral y apical del VI dilatado en la insuficiencia aórtica. Al volver de la inclinación en el sano y en la hipertensión pulmonar, la imagen panorámica recuperó su referencia fija con un error medio máximo inferior a 0,000003 niveles de gris en los últimos ocho cuadros.

A igual profundidad, ancho, pose y fase, se cotejaron 140 solicitudes de automedición. Coincidieron las fases, las coordenadas de todos los trazados aceptados y los valores. Hubo 131 adquisiciones válidas y nueve rechazos reproducibles. Ocho afectaban a la AD en A4C general y las veinte vistas enfocadas a la AD fueron medibles. En la estenosis mitral de Rodero, el corte enfocado habitual del VD quedó incompleto. Al readquirirlo con el enfoque auricular de la misma ventana derecha, la FAC midió 38,26 % en ambas versiones. Así se verificaron Simpson biplano en diástole y sístole, FAC y áreas de AI y AD en las 20 combinaciones. Las puntuaciones de calidad de ganancia o vista variaron de uno a tres puntos en tres adquisiciones. [Valores y trazados cotejados](../../build/fidelidad-2d/mediciones.json)

Al repetir las automediciones desde los dos presets de consola, la distinta malla de muestreo produjo las diferencias absolutas siguientes. Para Simpson se combinaron las dos A4C con la misma A2C. En el infarto inferior de Rodero el algoritmo eligió un cuadro vecino al cambiar de preset. El área AI pasó de estar disponible en 18 de 20 exploraciones generales a 20 de 20, y el área AD, de 12 a 17. Para las tres restantes de Rodero (MCHO, hipertensión pulmonar y estenosis mitral) sigue siendo necesaria la vista enfocada a la AD.

| Magnitud en lecturas pareadas | Mediana de la diferencia | Mayor diferencia |
|---|---:|---:|
| Volumen biplano VI en diástole | 0,19 mL | 1,65 mL |
| Volumen biplano VI en sístole | 0,15 mL | 0,59 mL |
| FEVI biplana | 0,15 puntos porcentuales | 0,41 puntos porcentuales |
| Área AI | 0,05 cm² | 0,33 cm² |
| Área AD | 0,10 cm² | 0,41 cm² |

En el escenario de hipertensión pulmonar existe una discrepancia previa de FAC entre las dos anatomías. Mide 31,7 % en la analítica y 47,9 % en Rodero, antes y después del cambio de acústica. Esto limita la interpretación docente de la gravedad del caso Rodero.

El borde que percibe el ojo se estimó por el cruce de media altura del perfil de gris. El percentil 95 del desplazamiento entre versiones fue 0,49 mm para VD (1.400 perfiles pareados) y 0,41 mm para AD (1.618). El mayor desplazamiento puntual fue 2,23 mm en el VD de la insuficiencia cardíaca analítica, en un cuadro de contraste débil con el antiguo sector a 80°. En la AD el máximo fue 1,13 mm.

## Cines por escenario

La fila superior de cada vídeo permite distinguir el cambio acústico del cambio de encuadre. Muestra la A4C inicial a 80° y 16 cm, la misma toma con la acústica ajustada y finalmente el preset completo a 100° y 18 cm. La fila central amplía el corazón derecho con la misma escala física en las tres tomas. El recorte permanece fijo aunque se incline la sonda. La fila inferior muestra PLAX antes y después a 16 cm y la ampliación de las valvas. Todos los paneles comparten el instante del latido.

| Escenario | Cine analítico | Cine Rodero |
|---|---|---|
+| Sano | [Ver cine](../../build/fidelidad-2d/galeria/normal-excellent-window/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/normal-excellent-window/rodero/cine.mp4) |
| Infarto inferior antiguo | [Ver cine](../../build/fidelidad-2d/galeria/inferior-rwma/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/inferior-rwma/rodero/cine.mp4) |
| Insuficiencia cardíaca con IM funcional | [Ver cine](../../build/fidelidad-2d/galeria/hfref-severe-mr/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/hfref-severe-mr/rodero/cine.mp4) |
| Hipertensión pulmonar con dilatación del VD | [Ver cine](../../build/fidelidad-2d/galeria/pulmonary-hypertension-rv/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/pulmonary-hypertension-rv/rodero/cine.mp4) |
| Estenosis aórtica severa | [Ver cine](../../build/fidelidad-2d/galeria/aortic-stenosis-severe/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/aortic-stenosis-severe/rodero/cine.mp4) |
| Insuficiencia aórtica severa | [Ver cine](../../build/fidelidad-2d/galeria/aortic-regurgitation-severe/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/aortic-regurgitation-severe/rodero/cine.mp4) |
| Estenosis mitral severa | [Ver cine](../../build/fidelidad-2d/galeria/mitral-stenosis-severe/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/mitral-stenosis-severe/rodero/cine.mp4) |
| Prolapso con insuficiencia mitral | [Ver cine](../../build/fidelidad-2d/galeria/mvp-primary-mr/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/mvp-primary-mr/rodero/cine.mp4) |
| Miocardiopatía hipertrófica con SAM | [Ver cine](../../build/fidelidad-2d/galeria/hocm-sam/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/hocm-sam/rodero/cine.mp4) |
| Derrame pericárdico con taponamiento | [Ver cine](../../build/fidelidad-2d/galeria/pericardial-effusion-tamponade/analytic/cine.mp4) | [Ver cine](../../build/fidelidad-2d/galeria/pericardial-effusion-tamponade/rodero/cine.mp4) |

## Cadencia y funcionamiento local

En el banco de rendimiento del proyecto, con las mismas vistas A4C y PLAX del caso sano, se presentaron 624 cuadros por versión en WebGL2 físico. El tiempo mediano y el percentil 95 de render fueron de 7,7 y 10,9 ms antes y de 7,6 y 11,1 ms después con el formador en red. En COLE fueron de 8,9 y 12,1 ms antes y 9,1 y 12,6 ms después. Ambos cumplieron los plazos programados del ensayo a 30 Hz. La comparación CPU/WebGL2 de 16 combinaciones obtuvo una discrepancia relativa máxima de amplitud del 0,061 % y una coincidencia mínima de tejidos y estructuras del 99,993 %. [Rendimiento previo](../../build/fidelidad-2d/rendimiento-antes/timing-30hz-summary.json) · [Rendimiento posterior](../../build/fidelidad-2d/rendimiento-despues/timing-30hz-summary.json) · [Paridad](../../build/fidelidad-2d/paridad.json)

El preset panorámico tiene un coste temporal propio del sector más amplio y profundo. En calidad alta, el modelo pasa de una cadencia de formación de 27,3 a 19,5 cuadros/s al pasar de 80° y 16 cm a 100° y 18 cm. Los cines comparativos se exportaron a 15 cuadros/s a tiempo real. La prueba de la consola confirmó el nuevo preset, la repetición del centrado sin acumulación y la conservación del sector personalizado y del ajuste PW. La interfaz de producción mostró 18 cm en el HUD y 100° en los ajustes de imagen. Se verificaron también el arranque en frío y la recarga del ZIP local, las dos anatomías y ambos formadores con la salida a internet bloqueada. [Comprobación de la consola](../../build/fidelidad-2d/consola.json) · [A4C del paquete de distribución](../../build/fidelidad-2d/consola-paquete.json) · [Verificación del paquete](../../build/fidelidad-2d/paquete-offline.json)

Se completaron 561 pruebas de regresión. Se decodificaron los 20 MP4, cada uno de 68 cuadros sincronizados. [Registro de pruebas](../../build/fidelidad-2d/pruebas-finales.log)

## Reproducción

Las adquisiciones originales conservan el gris presentado, las etiquetas de tejido, el haz, la fase y las solicitudes de automedición junto a cada cine. El parche permite reconstruir la versión basal aplicándolo en sentido inverso sobre una copia independiente de las fuentes de esta entrega. La captura usa Chromium con WebGL2 y Metal, Playwright, Python con NumPy, SciPy, Matplotlib y Pillow, y FFmpeg. [Diferencias contra la copia basal](../../build/fidelidad-2d/cambio-acustico-y-encuadre.patch)

Desde la raíz del repositorio, con `BASE` apuntando a la copia basal y `OUT=build/fidelidad-2d`, los siguientes comandos reproducen las comparaciones. Las variables `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` pueden apuntar a la instalación local. A4C y las apicales enfocadas se analizan a 20 cm salvo donde se indica otra profundidad.

```sh
captura() { node scripts/captureAtrialMorphology.mjs "$@"; }
for version in antes despues; do
  fuente=.
  if [ "$version" = antes ]; then fuente="$BASE"; fi
  captura "$OUT/$version" "$fuente" '' analytic,rodero walls a4c,plax,a2c,rv-focused,ra-focused
done
captura "$OUT/fija" . normal-excellent-window,pulmonary-hypertension-rv analytic,rodero walls a4c,plax fixed
captura "$OUT/rescate-previo" "$BASE" mitral-stenosis-severe rodero walls rv-ra-focused
captura "$OUT/rescate-final" . mitral-stenosis-severe rodero walls rv-ra-focused
captura "$OUT/encuadre-inicial" "$BASE" '' analytic,rodero walls a4c,plax sweep 80 15hz
captura "$OUT/encuadre-ajustado" . '' analytic,rodero walls a4c,plax sweep 80 15hz
captura "$OUT/encuadre-100" . '' analytic,rodero walls a4c sweep 100 15hz
captura "$OUT/panoramica-20cm" . '' analytic,rodero walls a4c sweep 100 15hz 0 -6
captura "$OUT/biplano-15hz" . '' analytic,rodero walls a2c sweep 80 15hz
captura "$OUT/consola-antes" "$BASE" '' analytic,rodero walls a4c sweep 80 15hz 0 0 16
captura "$OUT/consola-acustica" . '' analytic,rodero walls a4c sweep 80 15hz 0 0 16
captura "$OUT/panoramica-16cm" . '' analytic,rodero walls a4c sweep 100 15hz 0 -6 16
captura "$OUT/panoramica-18cm" . '' analytic,rodero walls a4c sweep 100 15hz 0 -6 18
captura "$OUT/panoramica-fija" . normal-excellent-window,pulmonary-hypertension-rv analytic,rodero walls a4c fixed 100 15hz 0 -6 18
python3 scripts/analyzeWallCine.py "$OUT"
python3 scripts/analyzeWallCine.py "$OUT" --framing
node --import tsx scripts/verifyWallCineMeasures.mjs "$OUT"
python3 scripts/renderWallCine.py "$OUT"
```
