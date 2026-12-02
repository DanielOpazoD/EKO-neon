# Escalón posterior del derrame en apical

Con las guías apagadas, el caso de taponamiento mostraba en A4C un borde blanco que subía detrás de la aurícula izquierda. Parecía que un bloque se proyectaba dentro del líquido. Se veía en ambas anatomías y era más marcado a +4°. La comparación parte del cuadro 34 al 1,7 % del ciclo, con profundidad de 18 cm, sector de 100°, armónicos, 2,5 MHz y ganancia de 0 dB. [Rodero](pericardio-apical/rodero.jpg) · [Analítica](pericardio-apical/analitica.jpg)

## Causa en el modelo 3D

La tabla de la bolsa pericárdica prolongaba el adelgazamiento del seno oblicuo por toda una franja superior detrás de la aurícula. El corte emparejado sitúa el escalón sobre esa superficie, antes de alcanzar la aorta descendente. En el punto central del escalón con Rodero, el valor del campo pasó de +0,91 cm por fuera de la bolsa a −0,90 cm por dentro. La prueba de sensibilidad que retira por completo el adelgazamiento deja al descubierto las dos improntas de la columna posterior. En la corrección final solo se acorta la extensión superior del seno y se conserva la lámina fina central.

La hoja parietal emite ahora usando su distancia real a ambas caras. En la anatomía analítica, el grano de esa hoja se liga al torso durante el balanceo del corazón. La prueba del mismo corte 3D comprueba el líquido recuperado y encuentra inmediatamente detrás la hoja parietal. Las pruebas existentes siguen comprobando la inmovilidad de la bolsa, el espesor detrás de la aurícula en PLAX y la separación del esófago. La figura A4 de la ASE aporta un ejemplo humano de un derrame amplio en esta vista. [Guía ASE, figura A4](https://www.asecho.org/wp-content/uploads/2025/04/2013_Multimodality-CV-Imaging-for-Pericardial-Disease.pdf#page=52)

## Cines y medidas

Se emparejaron 6.032 cuadros por versión en 40 cines WebGL2 físico, con guías apagadas. La matriz cubre A4C y A2C en los diez casos y ambas anatomías. Incluye un latido estable en cada una de las 160 posiciones de sonda. Los otros nueve casos dieron 36 cines idénticos píxel por píxel.

En el recorte fijo de 35 × 22 píxeles a +4°, el líquido pasó a ocupar 770 píxeles en Rodero y 767 en la anatomía analítica. Antes ocupaba cero en las dos. En esa huella el percentil 90 del gris pasó de 223 a 149 en Rodero, y de 220 a 194 en la analítica, sobre 255. También se observó el cambio a 0° y al regresar. A −4°, el recorte ya quedaba en los márgenes del estrechamiento y el cambio allí fue de cero a un píxel. La prominencia de la región posterior que se ve en ese plano figura en el cine. Los 68 pares válidos de FAC del VD, los 150 pares de área del VI y los 133 pares de área de AI coincidieron en cuadros y valores. Las tomas rechazadas conservaron su estado.

## Reproducción

Define `BASE` como un checkout de `e0ae4da` y `OUT` como directorio de salida absoluto. Configura Playwright, Chromium y WebGL2 físico. Ejecuta los comandos desde la versión corregida.

```sh
export DISABLE_HMR=true
cap() { node scripts/captureAtrialMorphology.mjs "$@"; }
cap "$OUT/a4c-antes" "$BASE" '' analytic,rodero rv-wall a4c sweep 100 15hz 0 0 18
EKO_REPLAY_CINE="$OUT/a4c-antes" cap "$OUT/a4c-despues" . '' analytic,rodero rv-wall a4c sweep 100 15hz 0 0 18
EKO_CINE_DEPTH_CM=18 cap "$OUT/a2c-antes" "$BASE" '' analytic,rodero visual a2c sweep 85 15hz 0 0 18
EKO_CINE_DEPTH_CM=18 EKO_REPLAY_CINE="$OUT/a2c-antes" cap "$OUT/a2c-despues" . '' analytic,rodero visual a2c sweep 85 15hz 0 0 18
python3 scripts/auditApicalPericardium.py "$OUT/a4c-antes" "$OUT/a4c-despues" "$OUT/a2c-antes" "$OUT/a2c-despues" "$OUT/galeria"
```
