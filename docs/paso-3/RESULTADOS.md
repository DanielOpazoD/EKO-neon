# Paso 3 · Maniobras de sonda y aparato valvular

Las tres maniobras se adquirieron desde su ventana de partida en cada uno de los diez casos del simulador. La versión de referencia es el commit local `672cc6c`. Los cines usan el modelo analítico del caso, el formador de red y WebGL2 en Chrome sobre un Apple M5 Max con Metal. Se guardaron las imágenes que llegaron al canvas, la pose de la sonda, el reconocimiento y las etiquetas del tejido atravesado.

## Qué se ve al mover la sonda

| Desde | Movimiento del operador | Llegada en las imágenes | Antes | Paso 3 |
|---|---|---|---:|---:|
| A4C | Tilt anterior de +4,25° | VI, AI, VD y AD con el TSVI y la raíz o válvula aórtica. | 10/10 | 10/10 |
| A4C | Continuación del mismo tilt a +8,5° | Mayor exposición del tracto aórtico para Doppler. En el caso normal la AI sale del corte. | — | 10/10 |
| A4C | Giro antihorario de 64° | VI y AI con paredes anterior e inferior y salida de las cavidades derechas. | 0/10 | 10/10 |
| PLAX | Giro horario de 90° | VI transversal con papilares y salida de la mayor parte de la AI. | 0/10 | 10/10 |

Los ángulos son desplazamientos relativos en EKO. La ventana inicial depende de cada tórax. La dirección de los giros se indica desde la perspectiva del operador. El giro actúa alrededor del eje de la sonda ya inclinada. El tilt pivota sobre el eje del marcador. Se midió el desplazamiento de esos ejes y del punto de contacto en todos los fotogramas. El gesto clínico y la elección del nivel paraesternal siguen las recomendaciones de adquisición transtorácica. [Guía de la American Society of Echocardiography](https://www.asecho.org/wp-content/uploads/2019/01/2019_Comprehensive-TTE.pdf)

En el caso normal la mediana de muestras del TSVI pasó de 0 a 229 y a 275 en A4C, A5C anatómica y el plano de salida, respectivamente. En las mismas tres mesetas la raíz ocupó 0, 550 y 1.197 muestras y la AI ocupó 2.224, 781 y 0. El botón A5C se detiene en la primera meseta. La colocación guiada para medir el flujo aórtico busca la segunda. En el modelo de EA severa, la adquisición CW guiada en ese plano dio Vmáx 4,19 m/s y VTI 91,6 cm. La tira procede del simulador.

El A2C normal mostró 2.579 muestras de pared anterior y 2.544 de inferior. En el PSAX normal hubo 230 muestras papilares y el cociente eje menor/mayor del VI fue 0,944. El encuadre PLAX se elige antes de comenzar el giro. Ambas imágenes se obtienen desde el mismo punto de apoyo.

En la IAo severa, la dilatación lleva la pared del seno aórtico a 41,41° en un semisector de 40°. Al preparar PLAX, el simulador comprueba el margen de ambos lados de la raíz y prueba el espacio intercostal superior si la pared rebasa el borde por más de 1°. En este caso la pared queda a 34,18°. Desde ese punto se completó el giro puro de 90°. En los 31 fotogramas finales la consola reconoció el nivel papilar. La mediana fue de 261 muestras papilares y el cociente de ejes del VI fue 0,947. Los otros nueve casos conservaron su punto de apoyo PLAX.

El reconocedor de la consola coincidió en 232 de los 250 fotogramas de entrada a A5C. Las discrepancias se concentraron en el prolapso y en la IC con FE reducida. En la meseta aórtica y en A2C acertó 310/310 por vista. En PSAX papilar acertó 308/310. En dos fotogramas de prolapso mostró el nivel mitral. En las 30 maniobras, el punto de apoyo estuvo fijo y la deriva máxima del eje que debía permanecer fijo fue inferior a 0,000002°. [Recuentos por caso y comprobación de los 126 cines](cine/RESULTADOS.md)

## Qué cambió en las valvas

En los diez casos se revisaron 33 pares de clips anatómicos de 36 fotogramas, con la misma fase, semilla, posición y orientación física del haz en cada par. El corte mitral oblicuo atraviesa las escotaduras entre los festones posteriores. En esa vista se detectó un cambio de la máscara valvar en entre 6 y 36 de los 36 fotogramas por caso. Los cortes A4C y PLAX centrales sirven de contraste. Los cortes específicos adicionales fueron PSAX aórtico para EA e IAo y PSAX mitral para EM. [Protocolo, máscaras, controles de comparación y reproducción](cine/PROTOCOLO.md)

| Caso | Fotogramas con cambios en las valvas en el corte oblicuo, sobre 36 |
|---|---:|
| Normal | 12 |
| IC con FE reducida e insuficiencia mitral | 7 |
| Alteración segmentaria inferior | 12 |
| Estenosis aórtica severa | 12 |
| MCHO con SAM | 13 |
| Prolapso mitral con insuficiencia primaria | 36 |
| Hipertensión pulmonar | 10 |
| Derrame con taponamiento | 8 |
| Insuficiencia aórtica severa | 6 |
| Estenosis mitral severa | 15 |

La valva mitral posterior tiene dos escotaduras. En el prolapso, el máximo desplazamiento sistólico se concentra en P2 y llega a 7 mm hacia la aurícula respecto de la inserción local. Las cuerdas se bifurcan y siguen el movimiento de su papilar y de su valva. En la EM reumática el tronco mide 1,49 mm de diámetro, frente a 1,04 mm en el normal. En la EA los depósitos se concentran en el cuerpo de las cúspides y el borde libre sigue delimitando el orificio. La sección de los anillos mitral y tricuspídeo varía según la región. Se comprobaron las inserciones de las cuerdas durante 32 fases por caso. [Geometría, resultados y referencias anatómicas](anatomia/README.md)

## Escala y mediciones

La longitud de referencia del VI en el atlas sano Rodero fue 9,04 cm y en el caso analítico normal 9,08 cm. Los diámetros mitral, tricuspídeo y aórtico de los discos del atlas fueron 3,20, 3,69 y 2,60 cm. Los parámetros del caso normal son 3,00, 3,30 y 2,40 cm. Las etiquetas nativas de TC de 1 mm permiten cotejar proporciones globales. Las escotaduras, cuerdas y movimientos valvulares específicos de enfermedad son modelos paramétricos. [Medición reproducible de Rodero](rodero.json) · [Conjunto de referencia](https://doi.org/10.5281/zenodo.4593739)

Se repitieron las mediciones con red y COLE por separado y se conservaron los controles históricos para aislar el efecto de la nueva anatomía. A igual pose, el Simpson biplano normal y el de FE reducida reprodujeron los volúmenes telediastólico y telesistólico y la FE de referencia. El orificio geométrico de EA fue 0,9811 cm² en ambas revisiones. [Comparación a igual pose](mediciones-pose-historica.json)

Al adquirir de nuevo los planos, la FE normal pasó de 62,11 % a 61,66 % y la de IC con FE reducida de 23,79 % a 23,18 %. Son cambios de 0,45 y 0,61 puntos porcentuales. Las cifras corresponden a los algoritmos automáticos sobre estas imágenes del simulador. [Mediciones en los nuevos planos](mediciones-nuevas-vistas.json)

Los diez casos produjeron los siete cálipers PLAX con ambos formadores, 140 resultados. A igual pose, 124 coincidieron con la versión de referencia y la mayor diferencia fue de 1,4 mm. Con los nuevos encuadres, la diferencia máxima fue de 2,8 mm, en la raíz aórtica del caso de taponamiento con COLE. La raíz del caso de IAo, configurada en 4,10 cm, midió 3,90 cm con red y 3,92 cm con COLE. En la referencia medía 4,00 y 4,10 cm respectivamente.

## Paquete y pruebas

Pasaron las 519 pruebas del repositorio y las 206 comprobaciones de paridad CPU–WebGL2 en Metal. Se ejecutaron las calibraciones de PSF, fantoma y Doppler (14/14 configuraciones Doppler en tolerancia). El ZIP macOS se extrajo y se inició con su propio lanzador. En Chromium a 1280 × 800 se comprobó arranque en frío, recarga, imagen con red y COLE en analítica y Rodero, cambio de caso y Doppler color, con las conexiones externas bloqueadas. En la pestaña Vistas se verificaron el botón A5C y los incrementos de teclado más próximos a las maniobras nominales, +9°, −60° y +90°. [Paridad Metal](paridad-metal.txt) · [Interacciones y auditoría del ZIP sin internet](offline-ui.json)

Para reproducir la medición biplana y el panel PLAX, ejecuta los comandos siguientes desde el repositorio. La variable opcional `EKO_MEASUREMENT_POSES` acepta el `acquisition.json.gz` del paso 2 para repetir sus posiciones. El informe de geometría Rodero y el de continuidad valvular se pueden generar por separado.

```sh
node --import tsx scripts/verifyBModeMeasurements.ts build/paso3-principal
node --import tsx scripts/verifyBModeMeasurements.ts build/paso3-panel --plax-panel
python3 scripts/auditStep3Measurements.py build/paso3-principal build/paso3-panel build/paso3-mediciones.json
node --import tsx scripts/measureStep3Atlas.ts build/paso3-rodero.json
node --import tsx scripts/verifyStep3Apparatus.ts
python3 scripts/illustrateStep3.py --out build/paso3-videos
```

## Alcance

Las firmas anatómicas, máscaras y fotogramas permiten comprobar el efecto de cada maniobra y localizar los cambios. La adquisición de esta serie se hizo con red y el modelo patológico analítico. La comprobación sin internet también abre el atlas Rodero y COLE. La valoración perceptiva y docente por ecocardiografistas corresponde al paso 4. [Maniobras y anatomía por caso](cine/resultados.json)
