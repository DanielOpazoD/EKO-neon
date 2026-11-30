# FAC del ventrículo derecho en cine

En la anatomía Rodero, el ventrículo derecho del paciente con hipertensión pulmonar aparecía más pequeño que el del sano en diástole y su FAC resultaba mayor. La discrepancia era reproducible tanto en la reconstrucción tridimensional como en el corte apical enfocado. Cada área y cada FAC de este informe procede de la imagen adquirida por el simulador educativo.

## Lectura visual y causa

Se ocultaron nombre del caso, fase, anatomía y contorno automático. Codex colocó los vértices de los contornos sobre imágenes grises con ejes en píxeles. En cada fase se identificaron las dos inserciones tricuspídeas, la pared libre basal y media, el ápex y el borde derecho del septo. El polígono incluye las trabeculaciones, papilares y banda moderadora. La comparación utiliza los mismos cuadros que seleccionó la consola en diástole y sístole. La independencia corresponde al trazado. La selección del latido y de la fase la comparten ambos métodos. [Guía de corazón derecho de la ASE](https://www.asecho.org/guideline/right-heart-in-adults-pulmonary-hypertension/)

En la toma anterior del paciente hipertenso con Rodero, la lectura visual dio 19,10 y 12,36 cm² frente a 20,51 y 10,69 cm² del automático. Las FAC fueron 35,27 % y 47,86 %. En esa misma toma, al cambiar exclusivamente el movimiento radial del VD, el área sistólica automática pasó a 14,81 cm² y la FAC a 27,80 %. En el control sano la misma intervención cambió la FAC de 39,66 % a 39,52 %. El subexperimento mantiene el plano anterior y aísla una causa de la contracción exagerada.

La TC se registraba con la longitud del VI. El VI pequeño de la hipertensión pulmonar reducía también el VD. Ahora el volumen del VD se adapta al diámetro basal y a la longitud que define el caso. La pared libre, la sangre y las estructuras intracavitarias se mueven juntas. El movimiento radial se calibra con el volumen eyectado por el VD del modelo hemodinámico, incluida su regurgitación tricuspídea. La vista apical enfocada busca el ápex y el anillo en la anatomía del caso y requiere que ambas fases sean trazables. La selección de plano usa dimensiones diastólicas y visibilidad. La FAC surge de las áreas del cine.

| Control en el plano enfocado | FAC automática antes, a 15 Hz | FAC automática actual, a 15 Hz | Trazado visual actual de Codex |
|---|---:|---:|---:|
| Sano · analítica | 53,0 % | 53,0 % | 19,6 % |
| Sano · Rodero | 39,7 % | 41,6 % | 32,7 % |
| Hipertensión pulmonar · analítica | 31,8 % | 31,8 % | 21,9 % |
| Hipertensión pulmonar · Rodero | 47,3 % | 33,6 % | 27,5 % |

El volumen 3D telediastólico de Rodero pasó de 150,8 a 127,3 mL en el sano y de 115,8 a 165,6 mL en la hipertensión pulmonar. La integración independiente del volumen se hizo sobre una malla de 2,2 mm. El volumen eyectado a cierre pulmonar fue 74,9 y 87,3 mL frente a 75,0 y 83,0 mL del modelo hemodinámico, respectivamente. La FAC mide el cambio de un área en un corte. La fracción de eyección volumétrica usa la cavidad en tres dimensiones. [Volumetría anterior](../../build/fac-vd/geometria-antes.json) · [Volumetría actual](../../build/fac-vd/geometria-final.json)

## Las cuatro posiciones

Se adquirieron 4.344 cuadros a 15 Hz en WebGL2 sobre Metal, con el formador en red. En cada uno de los 20 cines se mantuvo la sonda en 0°, se inclinó hasta +4°, pasó a −4° y volvió a 0°. Cada posición se sostuvo durante cuatro intervalos RR nominales. Un cine paralelo de sonda quieta conservó el mismo reloj y los mismos latidos. El análisis cotejó las etiquetas de los dos cuadros de la medición al volver y los últimos ocho cuadros completos de cada película. En los veinte cines coincidieron las etiquetas y los píxeles de gris al final del retorno.

La FAC del caso hipertenso fue 31,8 → 36,6 → 29,7 → 31,8 % en la anatomía analítica y 33,6 → 33,1 → 41,1 → 33,7 % en Rodero. Un corte oblicuo puede cruzar el umbral docente del 35 % incluso en el mismo paciente. Al regresar, la consola puede elegir un latido distinto del elegido por una sonda que haya permanecido fija. La diferencia máxima al comparar esos latidos distintos fue 3,3 puntos en el taponamiento.

En Rodero a −4° se acortó más el contorno telesistólico. El área diastólica pasó de 35,80 a 33,11 cm², y la sistólica de 23,78 a 19,49 cm². En neutro, el área diastólica del mismo escenario con anatomía analítica midió 23,37 cm². La concordancia de la FAC entre anatomías es mayor que la de sus áreas absolutas. El diámetro basal hipertenso medido en el corte enfocado fue 5,10 cm en la anatomía analítica y 5,65 cm en Rodero.

La medición aceptó 79 de 80 posiciones frente a 71 antes. En la estenosis mitral de Rodero a −4° faltó el contorno completo y la consola rechazó el corte. Al volver a 0° permitió medirlo. Los 20 estudios rechazaron una adquisición demasiado superficial a 6 cm y los 20 rechazaron una ampliación que dejaba el ápex por encima de la pantalla. La FAC da prioridad a un latido a sonda quieta después del último movimiento. En dos adquisiciones de taponamiento esto evitó combinar diástole a −3° con sístole a −4°. [Resultados por posición](../../build/fac-vd/maniobras.csv) · [Recuperación, recortes y eje corto](../../build/fac-vd/verificacion.json)

## Concordancia y limitaciones

La diferencia manual–automático de Codex en la hipertensión pulmonar de Rodero se redujo de 12,6 a 6,1 puntos. En la toma final la mayor diferencia de área apareció en sístole, con 26,3 cm² en la lectura visual y 23,8 cm² en el automático. En las veinte combinaciones, la mediana de la **diferencia absoluta de FAC** fue 23,0 puntos. En el infarto inferior analítico llegó a 48,0 puntos. El límite entre sangre y septo y el ápex estrecho son difíciles de seguir en varias sístoles. Los números de un solo lector de IA tienen incertidumbre. La comparación con lectores humanos independientes sigue abierta. [Todas las áreas, FAC, solapamientos y distancias](../../build/fac-vd/manual-automatico.csv)

Los volúmenes de Simpson biplano en diástole y sístole y el área de la AI coincidieron a la misma fase y pose con la versión anterior en los 20 estudios. El área AD cambió hasta 1,66 cm² en la hipertensión pulmonar de Rodero, de 19,00 a 17,33 cm². En ese corte el trazado cubrió el 94,1 % de la luz auricular etiquetada frente al 99,9 % anterior. Queda localizada una pérdida de cobertura junto a la inserción tricuspídea lateral en el control colateral. En el eje corto medio, el índice de excentricidad sistólica fue 0,96 en el sano y 1,25 en la hipertensión pulmonar analítica, y 1,25 y 1,83 en Rodero. [Controles biplanos y auriculares](../../build/fac-vd/controles-izquierdos-auriculares.json)

Como control independiente de la FAC se midieron TAPSE y S′ desde la consola del paquete distribuido. Con anatomía analítica se obtuvieron 21,4 mm y 12,8 cm/s en el sano frente a 11,8 mm y 6,9 cm/s en la hipertensión pulmonar. Con Rodero se obtuvieron 17,2 mm y 12,8 cm/s frente a 9,4 mm y 7,1 cm/s. El TAPSE configurado en el modelo hipertenso es 13 mm. Estas medidas proceden de la ventana y del latido adquiridos por la consola. [TAPSE y S′ analíticos](../../build/fac-vd/controles-consola/analytic/consola.json) · [TAPSE y S′ con Rodero](../../build/fac-vd/controles-consola/rodero/consola.json)

## Cines por caso

En las películas, las dos columnas izquierdas muestran el barrido antes y después. Las dos derechas quedan congeladas en los cuadros medidos de la vista neutra con los trazados visual de Codex en amarillo y automático en turquesa. Cada celda indica la FAC automática en el plano neutro.

| Caso | Anatomía analítica | Anatomía Rodero |
|---|---:|---:|
| Sano | [53,0 % · cine](../../build/fac-vd/galeria/normal-excellent-window/analytic/cine.mp4) | [41,6 % · cine](../../build/fac-vd/galeria/normal-excellent-window/rodero/cine.mp4) |
| Insuficiencia cardíaca con IM | [45,8 % · cine](../../build/fac-vd/galeria/hfref-severe-mr/analytic/cine.mp4) | [19,8 % · cine](../../build/fac-vd/galeria/hfref-severe-mr/rodero/cine.mp4) |
| Infarto inferior | [53,3 % · cine](../../build/fac-vd/galeria/inferior-rwma/analytic/cine.mp4) | [35,7 % · cine](../../build/fac-vd/galeria/inferior-rwma/rodero/cine.mp4) |
| Estenosis aórtica severa | [52,3 % · cine](../../build/fac-vd/galeria/aortic-stenosis-severe/analytic/cine.mp4) | [41,0 % · cine](../../build/fac-vd/galeria/aortic-stenosis-severe/rodero/cine.mp4) |
| MCHO con SAM | [55,9 % · cine](../../build/fac-vd/galeria/hocm-sam/analytic/cine.mp4) | [33,7 % · cine](../../build/fac-vd/galeria/hocm-sam/rodero/cine.mp4) |
| Prolapso con IM | [47,1 % · cine](../../build/fac-vd/galeria/mvp-primary-mr/analytic/cine.mp4) | [26,9 % · cine](../../build/fac-vd/galeria/mvp-primary-mr/rodero/cine.mp4) |
| Hipertensión pulmonar | [31,8 % · cine](../../build/fac-vd/galeria/pulmonary-hypertension-rv/analytic/cine.mp4) | [33,6 % · cine](../../build/fac-vd/galeria/pulmonary-hypertension-rv/rodero/cine.mp4) |
| Taponamiento | [59,1 % · cine](../../build/fac-vd/galeria/pericardial-effusion-tamponade/analytic/cine.mp4) | [35,3 % · cine](../../build/fac-vd/galeria/pericardial-effusion-tamponade/rodero/cine.mp4) |
| Insuficiencia aórtica severa | [62,2 % · cine](../../build/fac-vd/galeria/aortic-regurgitation-severe/analytic/cine.mp4) | [33,1 % · cine](../../build/fac-vd/galeria/aortic-regurgitation-severe/rodero/cine.mp4) |
| Estenosis mitral severa | [47,6 % · cine](../../build/fac-vd/galeria/mitral-stenosis-severe/analytic/cine.mp4) | [53,2 % · cine](../../build/fac-vd/galeria/mitral-stenosis-severe/rodero/cine.mp4) |

## Lectura independiente de Fable 5.2

Claude Code también realizó una lectura ciega con **Fable 5.2 y esfuerzo `xhigh`**. Recibió primero 48 cuadros anonimizados, incluidos ocho de la versión previa. Consideró trazables 44 y pudo calcular la FAC en 17 de las 20 combinaciones actuales. En la hipertensión pulmonar de Rodero, Fable midió 28,8 %, Codex 27,5 % y el automático 33,6 %. En la versión anterior dieron 51,2 %, 35,3 % y 47,9 %. Los tres métodos detectaron una reducción, con desacuerdo importante entre los dos lectores sobre la magnitud inicial. En la versión actual, las áreas sistólicas de Fable y del automático fueron casi iguales, 23,92 y 23,78 cm². La diferencia de FAC de esa pareja se debe principalmente al borde diastólico, 33,60 frente a 35,80 cm². En las 17 comparaciones estimables, la diferencia absoluta mediana entre Fable y la máquina fue 18,9 puntos.

La segunda fase incluyó 40 láminas con 956 cuadros consecutivos de 80 latidos, los cuadros medidos con sus superposiciones, las maniobras, los controles negativos y los datos del modelo 3D. [Comparación de los dos lectores con la consola](../../build/fac-vd/claude-fable-5-2/comparacion-lectores.json) · [Contornos de los tres métodos](../../build/fac-vd/claude-fable-5-2/contornos-tres-lecturas.jpg) · [Observaciones visuales y confianza por cuadro](../../build/fac-vd/claude-fable-5-2/lectura-por-cuadro.csv)

Al revisar las superposiciones, Fable identificó que había sobreestimado el área sistólica en varios trazos ciegos. Consideró que la vista enfocada de Rodero permite demostrar la dilatación del VD y seguir su contorno durante el latido. Recomendó posponer la calificación de alumnos por un valor único de FAC por la sensibilidad al plano y las diferencias entre anatomías. [Informe independiente completo de Fable 5.2](../../build/fac-vd/claude-fable-5-2/informe-independiente.md)

## Calibración de los lectores con el borde docente

Tras comparar las superposiciones, el usuario eligió el borde automático como referencia docente para estas imágenes. En los próximos análisis de FAC de este proyecto, ambos lectores deben fijar primero su trazo sobre la imagen gris y guardar los cuadros que consideren insuficientes. En la relectura guiada se muestra el contorno elegido y se vuelve al mismo latido para identificar la cara del septo que limita con la sangre, el extremo real de la cavidad y ambas inserciones tricuspídeas. La lectura ciega y la relectura se guardan por separado.

Se midió el desplazamiento de cada lector respecto del automático en secciones paralelas al anillo al 30 %, 55 % y 80 % de la altura de la cavidad. En sístole, a media altura, la mediana del trazo septal quedó 6,0 mm más allá del automático en Codex y 9,8 mm en Fable. En la pared libre de esa misma sección los desplazamientos fueron 0,5 y 1,2 mm. La corrección prioritaria de los lectores es seguir la primera interfase sangre–septo a través de los cuadros vecinos y señalar expresamente los tramos que pierden definición.

En el caso hipertenso de Rodero, el trazo de Fable acortó el ápex respecto de la referencia en 11,2 mm en diástole y 9,7 mm en sístole. Codex situó la pared septal apical sistólica 4,5 mm más allá del automático. En estas imágenes, una FAC parecida puede acompañar a errores locales en direcciones opuestas. Para proponer un cambio del contorno automático se deberá documentar la discrepancia en el cine gris y localizarla sobre el borde. [Superposición con las secciones de comparación](../../build/fac-vd/claude-fable-5-2/aprendizaje-por-pared.jpg) · [Desviaciones de ambos lectores por pared y fase](../../build/fac-vd/claude-fable-5-2/desviaciones-por-pared.csv)

## Revisión conjunta del cine apical

La revisión se ejecutó en las dos anatomías y las cuatro posiciones de la sonda. [Cambio del septo en sístole, cines y lectura ciega](septo-vd.md)

Al reagrupar las lecturas ciegas por anatomía, ambos lectores se alejaron más del borde docente en el septo medio sistólico con la anatomía analítica que con Rodero. La tabla muestra la distancia absoluta mediana al borde al 55 % de la altura del VD y el número de casos con una intersección medible en ese punto.

| Anatomía | Codex | Fable 5.2 |
|---|---:|---:|
| Analítica | 8,3 mm en 10 de 10 | 12,0 mm en 7 de 10 |
| Rodero | 2,6 mm en 10 de 10 | 3,0 mm en 10 de 10 |

En otra comprobación, al comparar +4° con el primer plano neutro, la FAC subió en los diez casos analíticos, con una mediana de +9,6 puntos. En Rodero subió en cuatro de diez y la mediana de los cambios fue −0,5 puntos. Estos datos permiten investigar por separado la legibilidad del septo y el efecto del plano sobre el área. [Lecturas por pared](../../build/fac-vd/claude-fable-5-2/desviaciones-por-pared.csv) · [Áreas y FAC por posición](../../build/fac-vd/maniobras.csv)

1. **Reproducir el gesto.** Empezar en la apical enfocada del sano y de la hipertensión pulmonar. Guardar un latido gris a 0°, +4°, −4° y a la vuelta con los mismos ajustes. Comparar los mismos instantes en las cuatro posiciones. Seguir las inserciones tricuspídeas, el ápex y el límite sangre–septo. Para juzgar el movimiento y el aspecto se pueden consultar los ejemplos públicos de RVENet de una persona sana y de un paciente con insuficiencia cardíaca. La guía ASE ilustra cómo adquirir el plano enfocado. [Ejemplos humanos de RVENet](https://rvenet.github.io/dataset/) · [Plano apical del VD en la guía ASE](https://www.asecho.org/guideline/right-heart-in-adults-pulmonary-hypertension/)
2. **Localizar y probar una causa.** Codex compara el gris con la intersección del volumen 3D y el plano de sonda. Si desaparece el eco de un borde presente en el mapa, ensaya un ajuste acústico local y comprueba las áreas sobre los mismos cuadros. Si se acorta la cavidad en el propio corte, examina el enfoque y el movimiento antes de intervenir. Registrar la variación anatómica que sí explica el movimiento de la sonda.
3. **Leer y decidir.** Fable 5.2 `xhigh` recibe secuencias sintéticas de la versión previa y la candidata en orden A/B aleatorio, con la identidad de versión y las guías ocultas. Señala pared, fase, primer cuadro dudoso y qué le permite recuperar el borde. Puede declarar empate o tramo ilegible. Tras guardar la lectura se revela la clave y se compara con el borde docente. Reservar el prolapso mitral durante el ajuste y evaluar luego los diez casos y ambas anatomías. Registrar distancia al borde, tramos ilegibles, recuperación de la imagen y demora entre el gesto y el cuadro presentado. Una comparación breve con ecocardiografistas moviendo la sonda permitirá valorar el realismo percibido.

## Reproducción

La consola se probó desde **Medir → VD 2D + basal** cambiando sucesivamente entre los diez pacientes. Al cambiar de caso, el botón espera a que el motor entregue el plano del nuevo volumen antes de iniciar la espera de la animación. La revisión conserva botones separados para volver a los cuadros de diástole y sístole. [Consola analítica](../../build/fac-vd/console-final/analytic/consola.json) · [Consola Rodero](../../build/fac-vd/console-final/rodero/consola.json) · [Comprobación del paquete offline](../../build/fac-vd/offline-final.json)

El directorio de captura anterior debe apuntar a la versión previa al cambio. El trazador usa Chromium con WebGL2 sobre Metal. Las herramientas de análisis utilizan Python, NumPy, SciPy, Pillow, matplotlib y FFmpeg. `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` permiten seleccionar el navegador y su controlador.

El parche de esta revisión contiene los cambios de la aplicación respecto a la copia anterior. Permite reconstruir la versión de comparación aplicándolo en reversa en una copia separada del árbol actual. [Cambios del simulador](../../build/fac-vd/cambios-fac.patch)

```sh
OUT=build/fac-vd
node scripts/captureAtrialMorphology.mjs "$OUT/antes" "$FUENTE_ANTERIOR" '' analytic,rodero fac rv-focused
node scripts/captureAtrialMorphology.mjs "$OUT/final" . '' analytic,rodero fac rv-focused
node scripts/captureAtrialMorphology.mjs "$OUT/fijo-final" . '' analytic,rodero fac rv-focused fixed
node scripts/captureAtrialMorphology.mjs "$OUT/controles-final" . '' analytic,rodero walls a4c,a2c,ra-focused
node scripts/captureCavalRvMitral.mjs "$OUT/psax-final" . vd normal-excellent-window,pulmonary-hypertension-rv analytic,rodero
node --import tsx scripts/verifyCavalRvMitral.ts "$OUT/psax-final" vd normal-excellent-window,pulmonary-hypertension-rv
python3 scripts/reviewRvFac.py build/fidelidad-2d/despues "$OUT/ciego-basal" --baseline
python3 scripts/reviewRvFac.py "$OUT/final" "$OUT/ciego-final"
node --import tsx scripts/verifyRvFac3d.ts "$OUT/geometria-final.json"
node --import tsx scripts/traceRvFacCines.mjs "$OUT" build/fidelidad-2d/despues
python3 scripts/analyzeRvFac.py "$OUT" build/fidelidad-2d/despues
```
