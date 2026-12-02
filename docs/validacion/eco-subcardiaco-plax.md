# Segundo eco bajo la pared posterior del VI en PLAX

En hipertensión pulmonar con anatomía analítica, una media luna brillante aparecía bajo la pared posterior del VI, del lado del diafragma. En modo B podía dibujar el límite de una segunda cavidad. En el cuadro 13, la parte más intensa coincide con una transición 3D de grasa pericárdica a aire dentro de la escotadura pulmonar. La aorta descendente y el diafragma están separados de ese arco.

El modelo extiende 0,60 cm el soporte de grasa por encima del contacto interpolado del diafragma. Cuando un haz sale de ese soporte y entra en aire, el formador aplicaba toda la reflexión coherente pleural. La corrección pondera el eco coherente según la distancia al borde del soporte y a la escotadura. Las etiquetas, la transmisión, la sombra y la reverberación difusa siguen el tejido original. La ponderación se aplica tanto a la línea central como a la contribución de los haces vecinos de la apertura. Comparte constantes entre CPU y WebGL2.

En el cuadro de referencia, al 22,34 % del latido, la mediana de gris del arco pasó de 210 a 146 sobre 255. El percentil 90 de la franja superior vecina al miocardio pasó de 178 a 177. Al recorrer el latido queda un eco extracardíaco difuso a la altura de esa transición.

En 20 cines PLAX y 3.016 cuadros por versión, la corrección aislada conservó todas las etiquetas, las 500 lecturas pareadas y los 80 resultados completos de consola. Con la corrección del fondo gástrico instalada, los mismos valores, estados, cuadros y etiquetas cardíacas también coincidieron. El cambio gástrico modifica ecos extracardíacos en algunos planos. El control subcostal de Rodero en el sano y en hipertensión pulmonar conservó hígado, diafragma y etiquetas cardíacas durante la maniobra.

## Repetición

Usa `scripts/captureAtrialMorphology.mjs` en modo `visual` para PLAX, a 15 Hz. Las capturas de comparación recorren 0°, +4°, −4° y regresan a 0°. Reproduce la posición de la sonda con `EKO_REPLAY_CINE`. El mapa de estructuras identifica el paso de grasa pericárdica a pulmón y la consola devuelve los diámetros en los cuadros telediastólico y telesistólico de cada posición.

```sh
python3 scripts/auditPleuralPlax.py "$PLAX_ANTES" "$PLAX_DESPUES" "$SALIDA"
```
