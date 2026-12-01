# VTI proximal del TSVI en la MCHO con SAM

El VTI es la integral de la velocidad durante la eyección y se expresa en centímetros. Para medirlo en el TSVI, la muestra PW se coloca antes de la aceleración. En este escenario coexisten un estrechamiento subaórtico tardío y un chorro de insuficiencia mitral. La versión anterior extendía parte de la aceleración del estrechamiento hacia el VI. Al ajustar una ventana en un solo instante también podía orientar el haz hacia la regurgitación. Ambas causas se reprodujeron sobre muestras fijas.

El localizador examina la luz de la anatomía activa, el ancho del haz, los dos extremos de la muestra de 3 mm y el recorrido del anillo y la coaptación durante la eyección. Compara las ventanas A5C y A3C. Si el espectro se pliega, adquiere un volumen distinto. Se conserva el trazado del espectro adquirido y su escala calibrada. La distinción entre el barrido con PW para localizar la obstrucción y el CW para cuantificar su pico sigue la [guía de la British Society of Echocardiography](https://pmc.ncbi.nlm.nih.gov/articles/PMC8243716/).

## Comparación en los diez casos

Cada celda es el VTI en centímetros, obtenido con el botón **Medir → VTI TSVI** en adquisiciones independientes de ambas versiones. Las variaciones entre latidos incluyen la cadencia del cine y los eventuales cambios de ventana.

| Escenario | Analítica antes | Analítica después | Rodero antes | Rodero después |
|---|---:|---:|---:|---:|
| Normal | 17,8 | 18,1 | 20,3 | 20,8 |
| IC con FE reducida e IM | 9,8 | 10,1 | 11,5 | 11,8 |
| Infarto inferior antiguo | 16,7 | 16,5 | 18,2 | 19,2 |
| Estenosis aórtica severa | 21,7 | 19,0 | 18,6 | 20,5 |
| MCHO con SAM | 23,8 | 17,6 | 10,8 | 17,6 |
| Prolapso con IM primaria | 12,4 | 11,6 | 12,0 | 11,7 |
| Hipertensión pulmonar | 16,1 | 16,1 | 14,8 | 15,1 |
| Taponamiento | 12,4 | 12,8 | 12,2 | 12,2 |
| Insuficiencia aórtica severa | 36,0 | 35,1 | 28,1 | 28,6 |
| Estenosis mitral severa | 18,1 | 17,7 | 18,4 | 19,2 |

En la MCHO con SAM, la referencia de volumen sistólico anterógrado dividido por el área del TSVI del propio simulador fue **18,7 cm**. En el mismo punto usado por el botón también se integró por separado la velocidad local proyectada sobre el haz en 96 instantes de la eyección. En la posición final esa integral dio 16,5 cm en la analítica y 16,6 cm en Rodero. El CSV conserva ambas referencias, el ángulo reconstruido en el pico y el número de imágenes en que los tres puntos de la muestra contenían sangre.

En la serie principal, la distancia reconstruida entre el centro de la muestra y el anillo en mesoeyección fue de 1,71 cm en la analítica y 1,75 cm en Rodero. En cada anatomía el centro quedó en el tracto al pico. Los tres puntos del volumen quedaron en sangre visible en 9/10 imágenes de eyección en la analítica y en 9/10 en Rodero. El botón indicó ángulos de 21,8° y 20,8° en los respectivos latidos trazados.

Con las sondas, los controles de escala y el tiempo fijados a los de la versión basal, los nueve casos sin SAM produjeron espectros PW y VTI idénticos en ambas anatomías. Se comparó el SHA-256 de las columnas de intensidad del espectro y el resultado numérico de cada uno de los 18 pares.

![Comparación de un fotograma de mesoeyección en las dos anatomías](vti-proximal-sam/mcho-mesoeyeccion.jpg)

Los dos cines muestran el mismo momento del latido en las versiones anterior y corregida. [Cine de la analítica](vti-proximal-sam/analitica.mp4) · [Cine de Rodero](vti-proximal-sam/rodero.mp4)

## Repetición con el simulador recién abierto

Se inició una sesión independiente por anatomía en cada serie. Se indica la vista realmente trazada y se registra cada negativa de la automedición.

| Serie | Analítica | Rodero |
|---|---|---|
| 1 | 17,6 cm (A5C) | 17,6 cm (A3C) |
| 2 | 17,3 cm (A5C) | 17,1 cm (A3C) |
| 3 | 17,2 cm (A3C) | 17,7 cm (A3C) |

En las 6 adquisiciones con control de obstrucción se avanzó la muestra 8 mm manteniendo el haz y la escala. El sistema identificó la aceleración y guardó cero VTI sistémicos en ellas. En los cuatro controles normales o con insuficiencia aórtica se retiró la muestra 2,5 cm hacia la cavidad. Ninguno quedó calificado como VTI válido. El archivo de controles incluye el mensaje que vio el usuario en cada repetición. Una toma adicional desde la página de producción en localhost dio 18,5 cm en Rodero, con aviso de ángulo de 20,7°.

## Gradiente dinámico de control

| Anatomía | A5C alineada | A3C alineada | Tras desviar 14° |
|---|---:|---:|---|
| Analítica | 3,85 m/s · 59,3 mmHg | 3,84 m/s · 59,1 mmHg | Sin gradiente en ambas vistas |
| Rodero | 3,83 m/s · 58,8 mmHg | 3,82 m/s · 58,3 mmHg | Sin gradiente en ambas vistas |

En Rodero, el basal ya recogía el pico CW, pero el protocolo no reconocía su origen subvalvular en ninguna de las dos vistas. Ahora verifica el origen en la geometría registrada y busca una referencia PW de cavidad. En los ocho controles de Rodero con estenosis aórtica severa o regurgitación mitral primaria, alineados y desviados en ambas vistas, guardó cero gradientes dinámicos del TSVI. El gradiente máximo asignado al caso de MCHO es 64 mmHg.

## Evidencia y reproducción

Se usó Chrome con WebGL2 sobre Apple Metal. Cada adquisición PW individual conserva más de dos ciclos, el modo, el cursor, la posición de la sonda y la máscara polar de cada cuadro. Los cines emparejados muestran un latido de cada versión sincronizado por fase. La validación usa escenarios sintéticos y referencias internas.

Los archivos de datos contienen las medidas de toda la serie y los rechazos. [Diez casos y ambas anatomías](vti-proximal-sam/diez-casos.csv) · [Repeticiones y controles negativos](vti-proximal-sam/controles.json)

Para reproducir la comparación se requieren Node con las dependencias del repositorio, Chrome con WebGL2, Playwright Core y ffmpeg. La imagen de comparación usa Pillow. El basal corresponde al commit `eeeff5e`. Se usa el script de la rama corregida con `EKO_SOURCE` apuntando al basal al adquirir la versión anterior. Para auditar las coordenadas, se debe ejecutar el analizador con el motor físico de cada versión.

```sh
for anatomia in analytic rodero; do
  EKO_PW_SAM_CONTROL=1 EKO_PW_NEGATIVE=normal-excellent-window,aortic-regurgitation-severe node --import tsx scripts/verifyLvotPwGateCine.mjs build/pw-final "$anatomia"
  EKO_CW_ANATOMY="$anatomia" node scripts/verifyLvotGradientCine.mjs "build/cw-final/$anatomia" hocm-sam
done
node --import tsx scripts/compareLvotPwCine.ts --serie build/pw-final build/pw-auditoria
EKO_SOURCE=../eko-basal node scripts/replayLvotPwCine.mjs build/pw-basal build/replay-antes.json
node scripts/replayLvotPwCine.mjs build/pw-basal build/replay-despues.json
python3 scripts/pairLvotPwCines.py build/pw-basal build/pw-final build/pw-pares
```
