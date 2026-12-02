# Contacto del pulmón con el pericardio detrás del VI en PLAX

En hipertensión pulmonar con anatomía analítica, una media luna brillante aparecía bajo la pared posterior del VI, del lado del diafragma. En modo B podía dibujar el límite de una segunda cavidad. En el cuadro 13, la parte más intensa coincide con una transición 3D de grasa pericárdica a aire dentro de la escotadura pulmonar. La aorta descendente y el diafragma están separados de ese arco.

El modelo extiende 0,60 cm el soporte de grasa por encima del contacto interpolado del diafragma y deja un margen de 0,15 cm alrededor del saco. Para que el pulmón alcance la cara posterolateral del pericardio, ambos márgenes se reducen de forma gradual en ese receso. La transición sigue el marco del corazón, del plano anular al ápex, y queda en la cara inferolateral del VI. El saco sigue delimitando el miocardio. La altura real del diafragma, el apoyo hepático y la clasificación de los vasos conservan su lógica. El límite del receso es una aproximación geométrica. [Relación anatómica entre pleura y pericardio, figura 1 de la ASE](https://www.asecho.org/wp-content/uploads/2025/04/2013_Multimodality-CV-Imaging-for-Pericardial-Disease.pdf#page=5)

Los tramos donde queda soporte de grasa conservan una ponderación de la reflexión coherente tanto en la línea central como en los haces vecinos de la apertura. Esta ponderación se desvanece al llegar al contacto directo. CPU y WebGL2 comparten sus constantes.

En el cuadro 13 de hipertensión pulmonar analítica, al 22,34 % del latido, se siguieron los mismos rayos tras el borde del pericardio. Los 37 rayos centrales pasaron a contacto directo, con una separación mediana de 1,10 cm antes y 0 después. El control subcostal basado en 308 cuadros de Rodero, sano e hipertensión pulmonar, coincidió píxel a píxel y conservó todos los mapas de tejidos, incluida la arteria pulmonar.

En los 20 cines PLAX, los 500 valores, cuadros elegidos y estados de la automedición coincidieron. En seis posiciones cambió el tejido que el calibrador detecta al otro lado de la pared, de grasa a pulmón. El ajuste mueve la entrada al pulmón hacia el pericardio y adelanta su sombra. Algunos cortes enseñan menos tejido que queda detrás de esa interfaz, incluidos tramos de diafragma y aorta descendente.

## Repetición

Usa `scripts/captureAtrialMorphology.mjs` en modo `visual` para PLAX, a 15 Hz. Las capturas de comparación recorren 0°, +4°, −4° y regresan a 0°. Reproduce la posición de la sonda con `EKO_REPLAY_CINE`. El mapa de estructuras identifica el paso de grasa pericárdica a pulmón y la consola devuelve los diámetros en los cuadros telediastólico y telesistólico de cada posición.

```sh
python3 scripts/auditPleuralPlax.py "$PLAX_ANTES" "$PLAX_DESPUES" "$SALIDA"
python3 scripts/auditPleuralContact.py "$PLAX_ANTES" "$PLAX_DESPUES" "$SALIDA"
```
