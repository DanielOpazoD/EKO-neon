# Diámetro telesistólico del VI en el eje largo paraesternal

En la insuficiencia aórtica severa con anatomía Rodero a −4°, el extremo posterior del calibrador terminaba en la unión mitral. En el cuadro 106, la corrección lleva ese extremo al endocardio posterior y el diámetro interno pasa de **2,625 a 3,250 cm**. Los dos paneles muestran el mismo cuadro. [Cuadro 106 con ampliación](diametro-telesistolico-plax/cuadro-106.png) · [Cine completo antes y después](diametro-telesistolico-plax/insuficiencia-aortica-rodero.mp4)

| Posición de la sonda | Cuadro telesistólico | Antes (cm) | Corregido (cm) |
|---|---:|---:|---:|
| Centro inicial | 31 | 3,275 | 3,425 |
| +4° | 68 | 3,250 | 2,875 |
| −4° | 106 | 2,625 | 3,250 |
| Regreso al centro | 156 | 3,625 | 3,450 |

## Dónde caía la recta

La dirección ventricular dependía en parte del centro de la aurícula izquierda. En sístole bastaba encontrar una muestra de pared a 1,2 mm del final de la cavidad. En la inserción mitral esa prueba aceptaba una recta demasiado basal. En los primeros 2,3 mm más allá del extremo posterior del cuadro 106, el mapa de tejidos identificó un 43,5 % de miocardio posterior y un 39,1 % de tejido mitral. Sobre la recta corregida encontró un 95,7 % de miocardio posterior y un 0 % de tejido mitral. El extremo posterior se desplazó 10,87 mm, la recta se desplazó 8,81 mm perpendicularmente a su dirección inicial y el diámetro aumentó 6,25 mm. Son tres distancias distintas.

La consola obtiene la perpendicular ventricular del VI, la mitral y la salida ventricular visibles. Conserva esa orientación entre telediástole y telesístole, sigue el desplazamiento longitudinal observado del anillo mitral y comprueba la transición de sangre a miocardio en el septo y en la pared posterior, tanto en la recta como en sus vecinas inmediatas. Elige una de las rectas adquiridas con dos bordes válidos. Cuando la imagen carece de dos bordes ventriculares fiables, omite el diámetro. Para elegir el cuadro telesistólico utiliza las marcas del propio latido y descarta cuadros posteriores a la apertura mitral. El criterio anatómico de referencia es el diámetro interno perpendicular al eje largo, al nivel de las puntas mitrales o inmediatamente por debajo. [Recomendaciones ASE/EACVI para cuantificación de cavidades, sección del VI](https://www.asecho.org/wp-content/uploads/2025/04/2015_ChamberQuantificationREV.pdf)

## Qué se comprobó

Se adquirieron dos veces los diez casos en PLAX con las anatomías analítica y Rodero, en Chrome con WebGL2 sobre GPU física. Se repitieron exactamente los controles, la trayectoria y el reloj de adquisición a 15 cuadros/s, con profundidad de 16 cm, sector de 80°, foco a 9 cm, ganancia de 0 dB y armónicos a 2,5 MHz. Los sectores B y sus mapas polares de tejidos coincidieron byte a byte en los **3.016 pares de cuadros**. Cada posición de la sonda aportó un latido con medidas diastólica y sistólica. La prueba compara los dos extremos, el ángulo, el desplazamiento de la recta y su longitud.

- En las **80 posiciones** (centro, +4°, −4° y regreso en cada uno de los 20 cines) se repitió la medida corregida también sobre los cuadros diastólico y sistólico originales. En las 80, la perpendicular diastólica y la sistólica de la consola coincidieron dentro de 0,001°. Los 80 extremos posteriores corregidos quedaron libres de tejido mitral en los 2,3 mm comprobados fuera de la cavidad. Antes, dos incluían tejido mitral. [Comparación por cuadro y coordenadas de ambos extremos](diametro-telesistolico-plax/comparacion.csv) · [Muestreo independiente del tejido en los extremos](diametro-telesistolico-plax/tejido-en-extremos.csv)
- En **76 de 80** posiciones la consola eligió el mismo cuadro telesistólico. En insuficiencia cardíaca con FE reducida seleccionó un cuadro anterior a +4° y al regresar, en ambas anatomías (59 → 58 y 129 → 128). En los cuadros seleccionados originalmente ya había comenzado el llenado. El CSV distingue la nueva lectura sobre el cuadro original de la lectura que muestra la consola tras corregir también la fase.
- Al volver al centro, la mediana de la diferencia absoluta de diámetro entre latidos pasó de **0,50 a 0,25 mm**, y el máximo de **4,00 a 2,25 mm**. En la insuficiencia aórtica severa Rodero pasó de **3,50 a 0,25 mm**. En MCHO con SAM Rodero, la separación perpendicular de las rectas inicial y de regreso pasó de **10,76 a 0,91 mm**. La mayor separación residual de rectas fue **3,08 mm** en MCHO con SAM analítica. [Resultados de los 20 regresos](diametro-telesistolico-plax/regreso.csv)
- Como control causal adicional se volvió a medir el cuadro 106 de Rodero en dos versiones de la geometría auricular (`78b5c59` y `b8581a0`). Con el método anterior, el cambio de geometría movía el diámetro **7,50 mm**. Con el corregido, dio **3,225 y 3,250 cm** respectivamente, una diferencia de **0,25 mm**. El mayor efecto de ese cambio auricular entre las 40 posiciones Rodero pasó de 7,50 a 2,00 mm.

La perpendicular también sirve para el diámetro y los espesores telediastólicos. Comparados antes y después, los cambios absolutos medianos fueron 0,38 mm en el diámetro, 0,50 mm en el septo y 0,25 mm en la pared posterior. Los máximos individuales fueron 3,25, 4,50 y 3,50 mm, respectivamente. El mayor cambio de espesor septal ocurrió en MCHO con SAM Rodero al regresar al centro (0,85 → 1,30 cm). En el prolapso Rodero a −4° el espesor posterior pasó de 0,925 a 0,575 cm. El máximo de la diferencia de diámetro telediastólico entre centro y regreso pasó de 2,75 a 3,75 mm. La evaluación comprueba la posición y la repetibilidad del calibrador telesistólico frente a la anatomía del simulador. La concordancia con lectores humanos queda pendiente.

## Reproducción

Se requieren las dependencias del repositorio, Chrome con WebGL2 físico, Playwright Core, Python con NumPy, Pillow y Matplotlib, y FFmpeg. Desde la raíz de la versión corregida, `BASE` debe apuntar a un checkout de `b8581a0` con sus dependencias y `OUT` a una carpeta de resultados. El vídeo congela brevemente cada cuadro de medición para que se vean ambos calibradores. Cuando cambia la fase que elige la consola, muestra también el cuadro anterior.

```sh
node scripts/captureAtrialMorphology.mjs "$OUT/antes" "$BASE" '' analytic,rodero visual plax sweep 80 15hz 0 0 18 80
EKO_REPLAY_CINE="$OUT/antes" node scripts/captureAtrialMorphology.mjs "$OUT/despues" . '' analytic,rodero visual plax sweep 80 15hz 0 0 18 80
node --import tsx scripts/verifyPlaxLvEs.mjs "$OUT/antes" "$OUT/despues" "$OUT"
python3 scripts/renderPlaxLvEs.py "$OUT/despues" "$OUT"
```

Para reproducir el control causal, la captura de `78b5c59` debe tener la misma sonda y el mismo reloj que la basal. Se puede pasar esa carpeta como cuarto argumento de `verifyPlaxLvEs.mjs`.
