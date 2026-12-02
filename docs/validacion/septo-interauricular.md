# El tabique interauricular en el latido de Rodero

En la apical de cuatro cámaras del caso sano, las aurículas parecían confluir cerca del techo durante la sístole ventricular. El defecto se apreciaba al mirar el latido en escala de grises con las ayudas apagadas. En el cuadro 21 se aprecia al seguir la pared desde el cruce de las válvulas hacia el techo auricular. El cine apical incluye una ampliación fija de la misma región a ambos lados. [Cine apical](septo-interauricular/apical-rodero.mp4) · [Cine paraesternal largo](septo-interauricular/paraesternal-rodero.mp4) · [Cuadro 21 ampliado](septo-interauricular/apical-telesistole.jpg)

## Qué ocurría en el modelo

En la TC de origen, las paredes de ambas aurículas entran en contacto. El ajuste independiente al volumen de cada caso separaba parte de ese tejido. En el sano, 1.163 de los 1.995 vóxeles de contacto terminaban en el exterior del corazón. En la insuficiencia aórtica severa eran 1.330. El ajuste corregido conserva la pared compartida y distribuye el cambio de tamaño hacia las paredes libres. La comprobación tridimensional en telediástole encontró los 1.995 vóxeles de contacto originales en los diez casos. El mayor desvío entre el volumen ajustado y el previsto para cada aurícula fue de 0,236 mL. [Corte idéntico de la TC nativa y de los dos modelos](septo-interauricular/corte-tomografico.png) · [Resultados 3D por caso](septo-interauricular/volumenes.csv)

En el cine persistía una sombra sistólica. El haz central atravesaba más de 6 cm de miocardio ventricular antes de alcanzar las aurículas del sano. En la imagen compuesta, las dos direcciones laterales heredaban esa misma atenuación. El formador de imagen ahora estima la transmisión por cada uno de los dos trayectos oblicuos que llegan al mismo punto del compartimento auricular de Rodero, usando la apertura y el ajuste de composición del equipo. Se mantiene la pérdida de señal asociada a la incidencia casi paralela. La guía de ASE/SCAI explica esa limitación de la apical para visualizar el tabique. [Guía de ASE/SCAI, sección sobre la vista apical de cuatro cámaras](https://www.asecho.org/wp-content/uploads/2025/04/2015_ASD-PFO.pdf)

## Imágenes y mediciones emparejadas

La comparación incluye los diez casos, las anatomías analítica y Rodero y las vistas A4C y PLAX. Se adquirieron 6.032 pares de cuadros en WebGL2 físico con ANGLE Metal sobre Apple M5 Max. Cada cine pasa por 0°, +4°, −4° y regresa al centro. Se verificaron 160 latidos completos con la sonda quieta, uno por posición, caso, anatomía y vista. Ambos lados comparten la posición física, el tiempo del latido, el sector, la ganancia de 0 dB, los armónicos a 2,5 MHz, el foco de 9 cm y la persistencia de 0,35. La apical se adquirió a 18 cm con sector de 100° y la paraesternal a 16 cm con sector de 80°. La medición se ejecutó aparte sobre los cuadros adquiridos, con todas las guías apagadas en el cine.

El contraste local se calculó en los píxeles mostrados, en filas donde tanto el tejido septal como la sangre de ambas aurículas eran identificables en las dos versiones. Para cada fila se comparó el percentil 75 del tejido con la mediana de la sangre adyacente. En telesístole subió en las cuatro posiciones del sano de Rodero (medianas de 10,19 a 16,50 en escala de 0 a 255). En el conjunto Rodero subió en 29 de los 38 pares sistólicos evaluables, con medianas de 10,06 y 14,25. En dos posiciones faltó longitud de pared común para estimarlo. A lo largo del latido completo aumentó en 255 de 470 cuadros comparables. Esta medida describe la visibilidad de la simulación. La reproducibilidad entre lectores humanos sigue pendiente. En los veinte cines de la anatomía analítica coincidieron todos los píxeles originales y sus etiquetas de tejido. [Contraste por cuadro](septo-interauricular/contraste.csv)

| Caso sano, Rodero, centro | Área AI antes | Área AI después | Área AD antes | Área AD después |
| --- | ---: | ---: | ---: | ---: |
| Telediástole ventricular, cuadro 28 | 11,40 cm² | 10,66 cm² | 8,82 cm² | 9,61 cm² |
| Telesístole ventricular, cuadro 21 | 15,76 cm² | 14,77 cm² | 4,83 cm² | 7,30 cm² |

La A4C panorámica del sano todavía corta parte de la AD en sístole. Para comprobar cuánto influye el plano se adquirió también la apical enfocada en AD, con 18 cm de profundidad. Allí, tras la corrección, el área del sano aumentó de 10,18 cm² en telediástole a 13,05 cm² en telesístole. En hipertensión pulmonar pasó de 15,54 a 17,16 cm² en la vista enfocada. Las áreas de la tabla corresponden exclusivamente al plano panorámico mostrado. [Áreas en la vista enfocada de AD](septo-interauricular/ad-enfocada.csv)

Se repitieron 320 trazados auriculares solicitados en cuadros fijos de telediástole y telesístole. Se obtuvieron 275 pares con un trazado aceptado en ambas versiones. Tres cuadros ganaron un trazado de AI. En un cuadro de telediástole con insuficiencia aórtica severa Rodero a −4° dejó de obtenerse un contorno completo de AD. El CSV deja vacías las medidas rechazadas. En el modo automático de la consola se corrigió además la elección de un cuadro en movimiento cuando ya existía uno con la sonda quieta y en la fase adecuada. En las 80 posiciones apicales, la consola pasó de 70 a 71 resultados de AI y conservó los 64 de AD. Todas las nuevas mediciones automáticas aceptadas pertenecen al intervalo de la sonda quieta. [Trazados de áreas en el mismo cuadro](septo-interauricular/areas.csv)

En PLAX se obtuvo el conjunto de calibradores en las 80 posiciones. El mayor cambio de un diámetro ventricular automático apareció en la insuficiencia aórtica severa Rodero a −4°. En el cuadro 106, la consola eligió otra línea al variar el centro visible de la AI y el diámetro telesistólico del VI pasó de 3,375 a 2,625 cm. Al medir sobre la misma recta original, el ancho del VI en las etiquetas de la imagen pasó de 3,42 a 3,37 cm. La diferencia al dejar elegir la recta limita la comparación longitudinal de ese diámetro en esta ventana. En las 160 lecturas ventriculares sobre las rectas originales la mayor diferencia fue de 0,20 cm. [Calibradores automáticos PLAX](septo-interauricular/calibradores-plax.csv) · [Diámetros ventriculares sobre la misma recta](septo-interauricular/diametro-vi-misma-linea.csv)

## Reproducir la comparación

Desde esta versión, `BASE` debe apuntar a un checkout con dependencias instaladas del commit `78b5c59` y `OUT` a una carpeta de salida con espacio para las capturas. El capturador usa Chrome con WebGL2 físico y Playwright Core. Admite `CHROMIUM_EXECUTABLE` y `PLAYWRIGHT_MODULE` para instalaciones externas. El montaje de vídeo usa FFmpeg, NumPy, SciPy, Matplotlib y Pillow.

```sh
mkdir -p "$OUT"
AUDIT="$(pwd)/scripts/verifyAtrialSeptum3d.mjs"
(cd "$BASE" && node --import tsx "$AUDIT" "$OUT/tc-antes.json" "$OUT/tc-antes")
node --import tsx "$AUDIT" "$OUT/tc-despues.json" "$OUT/tc-despues" --check

capture() { node scripts/captureAtrialMorphology.mjs "$@"; }
capture "$OUT/antes" "$BASE" '' analytic,rodero visual a4c sweep 100 15hz 0 -6 18
capture "$OUT/plax-antes" "$BASE" '' analytic,rodero visual plax sweep 80 15hz 0 0 18 80
EKO_REPLAY_CINE="$OUT/antes" capture "$OUT/validado" . '' analytic,rodero visual a4c sweep 100 15hz 0 -6 18
EKO_REPLAY_CINE="$OUT/plax-antes" capture "$OUT/validado" . '' analytic,rodero visual plax sweep 80 15hz 0 0 18 80

node --import tsx scripts/verifyAtrialSeptumCine.mjs "$OUT/antes" "$OUT/plax-antes" "$OUT/validado" "$OUT"
python3 scripts/renderAtrialSeptum.py "$OUT/antes" "$OUT/plax-antes" "$OUT/validado" "$OUT"
```

La página `index.html` de la carpeta de salida enlaza los 40 cines emparejados. Los dos vídeos del sano de Rodero están también en el repositorio.

## Revisión en hipertensión pulmonar

En Rodero A4C, la pared compartida seguía presente en el mapa de tejidos de los cuadros donde ambas aurículas parecían confluir en modo B. El haz casi paralelo reduce el eco especular. La cara izquierda tenía menos retorno difuso que la derecha. Se ajustó esta contribución sobre los vóxeles de pared izquierda a menos de 4 mm del contacto nativo en la TC. El peso sigue al tejido durante el latido y decrece con la distancia al contacto. El ajuste se atenúa con la incidencia perpendicular. [Orientación del haz en apical y subcostal según ASE/SCAI](https://www.asecho.org/wp-content/uploads/2015/07/2015_ASD-PFO.pdf#page=15)

En la A4C de hipertensión pulmonar el contraste local aumentó en los 44 cuadros evaluables de los cuatro latidos. En telesístole pasó de 4,00 a 6,25 niveles de gris al centro y de 7,75 a 13,75 a +4°. A −4° la apical enfocada en AD apenas corta la AI. En subcostal, el tabique tiene más contraste al centro que en apical. Los niveles de gris se obtuvieron comparando el percentil 75 de la pared con la mediana de la sangre a sus lados, en la parte central de la pared visible en el mapa. La cifra mide la legibilidad en este simulador.

Para repetir esta revisión, `BASE` apunta al commit `93f8888`. Usa el capturador anterior con los argumentos de abajo y con WebGL2 físico. `--acoustics-only` exige identidad de mapas de tejidos, áreas y resultados de las automediciones.

```sh
capture "$OUT/antes" "$BASE" '' analytic,rodero visual a4c,plax sweep 100 15hz 0 0 18
EKO_REPLAY_CINE="$OUT/antes" capture "$OUT/despues" . '' analytic,rodero visual a4c,plax sweep 100 15hz 0 0 18
node --import tsx scripts/verifyAtrialSeptumCine.mjs "$OUT/antes" "$OUT/antes" "$OUT/despues" "$OUT" --acoustics-only
python3 scripts/renderAtrialSeptum.py "$OUT/antes" "$OUT/antes" "$OUT/despues" "$OUT" --detail-case pulmonary-hypertension-rv
```
