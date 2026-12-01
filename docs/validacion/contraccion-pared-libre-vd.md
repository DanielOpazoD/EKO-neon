# Contracción de la pared libre del ventrículo derecho

En la apical de cuatro cámaras del sano Rodero, la base del VD se desplazaba hacia el septo hasta que la pared visible parecía terminar sobre la valva tricuspídea. El defecto se reconoce con las guías apagadas y también aparece en el corte del modelo 3D. En el mismo latido corregido se puede seguir la pared hasta su inserción durante la sístole. [Cine comparativo](contraccion-pared-libre-vd/sano-rodero-a4c.mp4) · [Mismo cuadro sistólico](contraccion-pared-libre-vd/sano-sistole.jpg)

## Sano Rodero con la sonda centrada

| Medida | Antes | Después |
|---|---:|---:|
| Desplazamiento basal hacia el septo, cuadros 15 y 21 | 16,2 mm | 4,7 mm |
| Desplazamiento medio hacia el septo en esos cuadros | 11,5 mm | 11,1 mm |
| Distancia de la pared compacta principal a la inserción, cuadro 21 | 20,5 mm | 0,6 mm |
| Descenso del anillo proyectado en ese latido | 17,9 mm | 17,2 mm |
| Área del VD en telediástole | 17,34 cm² | 17,34 cm² |
| Área del VD en telesístole | 5,90 cm² | 9,67 cm² |
| FAC automática en cuatro cámaras | 66,0 % | 44,2 % |
| FAC automática en la apical enfocada | 43,4 % | 39,1 % |
| Volumen expulsado por el VD 3D al cierre pulmonar, objetivo 75 mL | 75,2 mL | 75,1 mL |

El algoritmo de FAC eligió los mismos cuadros 15 y 21 en cuatro cámaras. El desplazamiento de la pared se proyectó sobre el eje transversal de la imagen telediastólica. El descenso del anillo en esta tabla se midió en 2D. Las cifras caracterizan este plano y esta simulación. [Mediciones por caso, vista e inclinación](contraccion-pared-libre-vd/movimiento.csv) · [Volúmenes independientes en 3D](contraccion-pared-libre-vd/volumenes.csv)

## Causa y corrección

El centro de cada corte transversal de la TC incluía el tracto de salida del VD, situado por delante del tracto de entrada. Al contraer toda la cavidad hacia ese centro, dos puntos separados 2,5 mm junto a la inserción posterolateral llegaban a muestrear tejido separado 25,7 mm en el plano transversal de la TC de referencia. La pared salía bruscamente del plano apical.

El modelo usa la posición nativa del anillo tricuspídeo y la punta del VD para repartir el movimiento. La inserción acompaña el descenso del anillo, el cuerpo conserva el acortamiento transversal y el tracto de salida participa en la eyección. La compresión diastólica del taponamiento actúa sobre la pared móvil y disminuye al acercarse al anillo. El volumen expulsado se calibra en 3D para cada caso. Las implementaciones de CPU y WebGL usan el mismo campo. Revisamos el movimiento frente al cine público de ejemplo de RVENet como referencia cualitativa. La separación de las componentes longitudinal, transversal y anteroposterior sigue el planteamiento de ReVISION. [RVENet](https://rvenet.github.io/dataset/) · [Lakatos y colaboradores](https://pmc.ncbi.nlm.nih.gov/articles/PMC5369196/)

## Comprobación en diez casos

Se adquirieron 40 pares de cines WebGL2 sobre Metal, con las anatomías analítica y Rodero, en cuatro cámaras y en la apical enfocada del VD. Cada secuencia pasa por 0°, +4°, −4° y regreso a 0°. Los 6.032 pares de cuadros comparten reloj, fase, sonda, profundidad, ganancia y geometría del sector. Se examinó un latido completo con la sonda quieta en cada una de las 160 posiciones, que suman 1.928 pares de cuadros para las medidas de movimiento. En la anatomía analítica coincidieron todos los píxeles de modo B y las etiquetas polares entre las versiones.

| Caso | FAC enfocada antes | FAC enfocada después |
|---|---:|---:|
| Sano | 43,4 % | 39,1 % |
| Insuficiencia cardíaca con FE reducida e insuficiencia mitral | 19,7 % | 18,8 % |
| Infarto inferior | 36,7 % | 34,6 % |
| Estenosis aórtica severa | 42,0 % | 40,7 % |
| MCHO con SAM | 33,7 % | 32,3 % |
| Prolapso con insuficiencia mitral | 29,3 % | 26,6 % |
| Hipertensión pulmonar | 30,1 % | 29,8 % |
| Derrame con taponamiento | 35,4 % | 30,4 % |
| Insuficiencia aórtica severa | 35,0 % | 32,7 % |
| Estenosis mitral severa | 52,4 % | 45,0 % |

Son las medidas Rodero en la primera posición central. La FAC se pudo obtener en 33 de 40 posiciones apicales y en 39 de 40 enfocadas, frente a 23 y 38 inicialmente. Las ocho posiciones restantes carecieron de un contorno completo para la automedición. En la apical centrada de la estenosis mitral severa se mantiene el rechazo y en su enfocada se obtiene 45,0 %. La hipertensión pulmonar ilustra la dependencia del plano. El desplazamiento basal enfocado aumentó de 9,5 a 13,3 mm, mientras la FAC enfocada siguió cerca del 30 %.

Se midieron por separado la distancia del cuerpo principal al anillo y la mayor interrupción entre fragmentos de pared al seguirlos hasta la inserción lateral visible. La segunda medida evita contabilizar como hueco una porción basal de pared que sí está dibujada. En Rodero, la mayor interrupción pasó de 16,9 mm en 841 cuadros evaluables a 2,7 mm en 850. El muestreo omite los cuadros donde sólo se reconoce el lado septal del anillo. Estas cifras incluyen inclinaciones y retorno. Las etiquetas y los volúmenes proceden del propio simulador. La validación externa de la amplitud regional por observadores humanos queda pendiente.

En los diez Rodero, la mayor diferencia entre la expulsión 3D y el objetivo del caso fue de 2,5 mL. En las mismas posiciones, el Simpson monoplano del VI y el área de la AI reprodujeron los valores de partida en todos los pares aceptados. Al recuperar la unión tricuspídea se pudo medir el área de la AD en nueve posiciones adicionales. En las 24 posiciones Rodero aceptadas antes y después, la diferencia absoluta mediana fue 0,01 cm² y la máxima 3,03 cm².

## Comprobación desde la consola

Al colocar el cursor M sobre el anillo del sano, el estimador inicial de TAPSE rechazaba la tira porque el eco medio de la sístole quedaba por debajo de su umbral de brillo. El cine simultáneo permitía seguir la inserción lateral en las 172 columnas de ese latido. Ahora su profundidad observada puede guiar la búsqueda cuando el eco es tenue. En ese caso se exige un borde móvil visible en la tira, con contraste en ambos extremos y a lo largo de al menos el 40 % de las columnas de la trayectoria evaluada. Un control con ecos estacionarios rechaza la medición incluso si se le proporciona una trayectoria del anillo.

Desde la consola de producción se abrió el trazado correspondiente a telediástole y telesístole y se verificó el identificador del cuadro y su contorno. El TAPSE automático en Rodero fue de 1,80 cm en el sano y 1,00 cm en hipertensión pulmonar en esta corrida. [Lecturas de FAC y TAPSE desde la interfaz](contraccion-pared-libre-vd/consola-fac-tapse.csv)

## Reproducción

El punto de partida es `04018e7`. El capturador se ejecuta desde la revisión corregida y recibe como segundo argumento la carpeta de la revisión que se quiere renderizar. La referencia se adquiere primero. Para reproducir exactamente el plano de un cine archivado, se pasa su carpeta de capturas mediante `EKO_REPLAY_CINE` al adquirir la referencia. El exportador requiere NumPy, SciPy, Pillow, Matplotlib y FFmpeg.

```sh
node scripts/captureAtrialMorphology.mjs "$auditoria/antes" "$origen" '' analytic,rodero rv-wall a4c,rv-focused hold 100 15hz 0 0 18
EKO_REPLAY_CINE="$auditoria/antes" node scripts/captureAtrialMorphology.mjs "$auditoria/despues" . '' analytic,rodero rv-wall a4c,rv-focused hold 100 15hz 0 0 18
python3 scripts/auditRvFreeWall.py "$auditoria/antes" "$auditoria/despues" "$auditoria"
python3 scripts/renderRvFreeWall.py "$auditoria/antes" "$auditoria/despues" "$auditoria"
node --import tsx scripts/verifyRvFac3d.ts "$auditoria/volumenes-despues.json"
```
