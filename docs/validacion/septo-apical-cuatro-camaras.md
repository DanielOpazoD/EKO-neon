# Septo interventricular y área del VD en las dos apicales

En la A4C estándar, la reverberación difusa de la pared torácica elevaba el gris de la sangre junto al septo. La corrección aumentó el contraste sistólico en los diez casos y ambas anatomías. Las áreas diastólicas y sistólicas de los 63 cortes medibles coincidieron exactamente antes y después. En la apical enfocada del VD, el prolapso y la MCHO con SAM analíticos requerían además cambiar el plano inicial para conservar la cavidad izquierda detrás del septo al inclinar la sonda. [A4C antes y después](septo-apical/septo-A4C.jpg) · [Apical enfocada a −4°](septo-apical/septo-VD.jpg)

## Qué ocurrió con el área

| Adquisición | Analítica | Rodero | Total con áreas TD, TS y FAC |
|---|---:|---:|---:|
| A4C estándar | 40/40 | 23/40 | 63/80 |
| Apical enfocada del VD | 40/40 | 39/40 | 79/80 |

En las 17 posiciones rechazadas de la A4C de Rodero se examinó el mismo par de cuadros que eligió la consola. En telesístole, 13 cortes tenían menos de dos puntos de contacto de la cavidad con las estructuras basales y cuatro mostraban menos de 3 cm² de cavidad conectada. En seis de esos 17 también fallaba el cuadro diastólico. Estas cifras describen el corte obtenido por la sonda en el simulador. [Fase, cuadro y causa de cada rechazo](../../build/velo-vd/cuatro-camaras/causas-rechazo.json)

En hipertensión pulmonar de Rodero, la A4C estándar central permitió ver el septo, pero perdió el contacto basal en telesístole. En **Medir → VD 2D + basal**, el plano enfocado central dio una FAC del 33,6 %. Al inclinarlo −4° se obtuvo 41,1 % y al regresar, 33,7 %. La única posición rechazada en la vista enfocada fue la estenosis mitral de Rodero a −4°. Las 20 combinaciones de caso y anatomía dieron una medición desde el botón de la consola. [Cine A4C en hipertensión pulmonar](../../build/velo-vd/cuatro-camaras/galeria/pulmonary-hypertension-rv/rodero/cine.mp4) · [Cine enfocado del mismo paciente](../../build/velo-vd/galeria/pulmonary-hypertension-rv/rodero/cine.mp4)

## Qué cambió en la imagen

La reverberación procedente de la pared torácica disminuye con la distancia adicional recorrida después de atravesarla. El ajuste depende de su espesor y del uso de armónicos. Las pruebas a la misma pose separaron su contribución de las de la persistencia y el espesor del corte. En la A4C del prolapso analítico, por ejemplo, el contraste mediano durante la eyección pasó de 31,4 a 38,7 niveles de gris con el ajuste y llegó a 43,3 en el experimento que suprimía toda la reverberación. [Pruebas por mecanismo y a pose idéntica](../../build/velo-vd/diagnostico-reverberacion.json)

Se tomaron perfiles a 1,5–3,5 mm a ambos lados del borde automático, entre el 30 y el 75 % de la altura desde el anillo tricuspídeo hacia el ápex. Se incluyeron los perfiles con sangre del VD y tejido de la pared o del septo identificados en el mapa anatómico sincronizado. La tabla muestra la mediana por cuadro en las cuatro posiciones estacionarias durante la eyección. La escala de gris es de 0 a 255. Un perfil local también puede existir cuando otro tramo del contorno impide medir la FAC.

| Contraste sistólico en A4C | Analítica antes → después | Rodero antes → después |
|---|---:|---:|
| Sano | 24,7 → 32,1 | 30,9 → 39,8 |
| Insuficiencia cardíaca con FE reducida e IM | 28,1 → 36,4 | 15,4 → 22,9 |
| Infarto inferior | 26,9 → 32,7 | 28,9 → 38,4 |
| Estenosis aórtica severa | 17,6 → 24,7 | 28,9 → 38,2 |
| MCHO con SAM | 31,9 → 35,7 | 45,5 → 54,0 |
| Prolapso mitral | 31,4 → 38,7 | 27,4 → 37,9 |
| Hipertensión pulmonar | 29,6 → 35,4 | 34,7 → 41,7 |
| Taponamiento | 41,3 → 49,3 | 56,7 → 65,9 |
| Insuficiencia aórtica severa | 27,0 → 33,8 | 31,9 → 41,6 |
| Estenosis mitral severa | 27,5 → 34,1 | 36,7 → 46,5 |

En el plano enfocado, la búsqueda compara la extensión del VD en ambas fases y comprueba que el septo separe dos cavidades con sangre en las inclinaciones vecinas. En el cuadro telesistólico a −4° de la MCHO analítica, la sección visible de sangre del VI pasó de **0 a 10,8 cm²**. En el prolapso pasó de **8,0 a 18,0 cm²**. Las áreas automáticas de esos dos casos cambian al cambiar el plano. Al aplicar solo el ajuste acústico y conservar la pose, coincidieron todos los vértices aceptados y la FAC. [Cine de MCHO con SAM](../../build/velo-vd/galeria/hocm-sam/analytic/cine.mp4) · [Cine de prolapso](../../build/velo-vd/galeria/mvp-primary-mr/analytic/cine.mp4)

## Lectura ciega

Fable 5.2 se ejecutó mediante Claude Code con esfuerzo `xhigh`. Recibió únicamente secuencias sintéticas de un latido completo por posición, presentadas como cuadros consecutivos, y el mismo instante sistólico ampliado. Las versiones se asignaron al azar a A y B. El diagnóstico, los contornos y la clave quedaron en el equipo del coordinador.

| Vista | Prefirió el ajuste | Prefirió la anterior | Iguales | No valorable | Error absoluto mediano de localización antes → después |
|---|---:|---:|---:|---:|---:|
| A4C | 25 | 5 | 49 | 1 | 7,17 → 7,23 mm en 62 pares |
| Enfocada del VD | 25 | 4 | 51 | 0 | 5,47 → 5,46 mm en 78 pares |

La distancia se midió horizontalmente entre la marca del lector y la interfaz del VD en el contorno automático, a la misma altura. En la enfocada, el lector prefirió la versión ajustada en las cuatro posiciones del prolapso y las cuatro de la MCHO analíticos. En Rodero, cada uno de esos casos tuvo una preferencia por el ajuste y tres empates. La prueba midió preferencia y localización de un punto por un lector de IA. La precisión del área trazada a mano por ecocardiografistas sigue sin evaluarse en esta versión. [Lecturas de la A4C](../../build/velo-vd/cuatro-camaras/ciego/fable/comparacion.csv) · [Lecturas del VD](../../build/velo-vd/ciego/fable/comparacion.csv)

## Comprobación de la entrega

Con la sonda quieta en la MCHO, el rótulo alternaba entre A4C y VD durante el cierre tricuspídeo. Ahora distingue ambos cortes por el centrado y la orientación física del haz cuando la aurícula derecha está en la sección. En la edición final se comprobaron 580 actualizaciones de reconocimiento apical y otras 300 con el preset A4C de la consola. Las 160 actualizaciones neutras de este último identificaron A4C. En la estenosis mitral, el corte enfocado a +4° siguió identificando A5C cuando aparecieron el TSVI y la válvula aórtica.

Al volver a 0° se recuperaron los mapas anatómicos del control fijo en los 40 estudios. En los ocho cuadros finales, el gris coincidió píxel por píxel en 39. En la A4C del taponamiento de Rodero hubo 16 diferencias de un nivel de gris entre 1.736.704 píxeles. Se cotejaron los 8.688 cuadros presentados en la edición ciega con los de la fuente distribuida, incluidas las áreas y la FAC. En 48 comparaciones del motor analítico CPU/WebGL2, la diferencia relativa máxima de amplitud fue 0,048 %. El paquete macOS funcionó con todas las solicitudes externas bloqueadas. [Resultados de las 160 posiciones](septo-apical/160-posiciones.csv)

## Reproducción

Se capturaron 4.344 cuadros por vista y versión en Chrome, WebGL2 y GPU física Apple M5 Max, a 15 cuadros/s de tiempo simulado. La secuencia fue 0°, +4°, −4° y vuelta a 0°. La A4C reprodujo el preset de consola con sector de 100°, orientación del sector de −6° dentro del plano y profundidad de 18 cm. La apical enfocada empleó 80° y 20 cm. El gris y el mapa de tejidos proceden del mismo cuadro. Se utilizó el borde automático como referencia interna del simulador. Las dos referencias humanas de RVENet sirvieron para orientar la inspección visual. [Ejemplos en cine de RVENet](https://rvenet.github.io/dataset/) · [Ecocardiografía del corazón derecho, ASE](https://www.asecho.org/guideline/right-heart-in-adults-pulmonary-hypertension/)

Para cada vista se adquieren `antes` en la fuente anterior, `final` en la propuesta y `fijo` en la propuesta con la sonda quieta. El directorio de la A4C es `build/velo-vd/cuatro-camaras` y el de la enfocada es `build/velo-vd`. Ejemplo para la A4C, con los ejecutables de Chromium y Playwright configurados según la máquina.

```sh
OUT=build/velo-vd/cuatro-camaras
node scripts/captureAtrialMorphology.mjs "$OUT/antes" "$FUENTE_ANTERIOR" '' analytic,rodero fac a4c sweep 100 native 0 -6 18
node scripts/captureAtrialMorphology.mjs "$OUT/final" . '' analytic,rodero fac a4c sweep 100 native 0 -6 18
node scripts/captureAtrialMorphology.mjs "$OUT/fijo" . '' analytic,rodero fac a4c fixed 100 native 0 -6 18
node --import tsx scripts/traceRvFacCines.mjs "$OUT/antes" --contours a4c
node --import tsx scripts/traceRvFacCines.mjs "$OUT/final" --contours a4c
python3 scripts/auditRvSeptum.py "$OUT" --movies --view a4c
python3 scripts/prepareBlindRvSeptum.py "$OUT" --view a4c
python3 scripts/readBlindRvSeptum.py "$OUT"
python3 scripts/scoreBlindRvSeptum.py "$OUT" --overlays
```

Para la enfocada se sustituye `a4c` por `rv-focused` y se omiten los parámetros posteriores a `sweep` o `fixed`. La lectura nueva requiere un directorio de edición sin clave previa y una sesión autorizada de Claude Code o una clave de Anthropic. [Cines A4C de los diez casos](../../build/velo-vd/cuatro-camaras/galeria) · [Cines enfocados de los diez casos](../../build/velo-vd/galeria)
