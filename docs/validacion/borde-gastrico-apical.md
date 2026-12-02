# Raya del gas gástrico en apical de dos cámaras

Con las guías apagadas se veía una raya brillante junto a la pared inferior del VI. En hipertensión pulmonar y MCHO con SAM persistía durante el latido y al inclinar la sonda. El mismo corte con etiquetas sitúa su origen en la transición entre hígado y gas gástrico. En hipertensión pulmonar con Rodero, el borde del cuadro 11 abarcaba 2,15 cm proyectados. La profundidad anteroposterior de sus puntos variaba 1,2 mm.

El fondo gástrico empezaba en todo punto posterior a una profundidad de 7 cm desde la piel y lateral a 2 cm del centro. El modo B reflejaba ese frente de aire casi plano. Un bolsillo ovoide, posterior al lóbulo hepático izquierdo y bajo el hemidiafragma, da al gas un límite curvo. Su posición vertical sigue el desplazamiento respiratorio y postural del domo. El tamaño del bolsillo es una aproximación del simulador. [Estómago proximal y lóbulo izquierdo en ultrasonido de pacientes](https://www.wjgnet.com/1948-5190/full/v10/i11/326.htm#F14)

## Verificación

Se compararon 6.032 cuadros por versión en Chrome WebGL2 y Metal, con 10 casos, ambas anatomías, A2C y A4C. La sonda pasó por 0°, +4° y −4° y volvió a 0°. Fase, haz, reloj, escala, ganancia y calidad coincidieron para cada par. Se evaluó un latido estable por posición.

En el cuadro 11 de hipertensión pulmonar con Rodero, el ancho proyectado del borde hígado–gas pasó de 2,15 cm a 0 cm en el área auditada. En los 3.016 cuadros A2C, la interfaz gástrica de 20 columnas o más pasó de 2.548 a 62 cuadros. Los restantes corresponden a la anatomía dilatada con insuficiencia mitral funcional, a −4° o durante la salida del plano. Las 20 series A4C coincidieron píxel a píxel.

Se conservaron los cuadros elegidos y los resultados válidos o rechazados de la automedición. Las cifras del VI y la FAC del VD coincidieron. El gas antiguo ocultaba algunas muestras de la AI en hipertensión pulmonar y estenosis mitral con anatomía analítica. Al liberar ese tramo del haz, en hipertensión pulmonar a +4° el área de AI pasó de 13,594 a 13,611 cm² y su estimación monoplana de volumen de 36,256 a 36,335 mL, ambas en el mismo cuadro 60.

## Repetición

Captura cada vista en ambas revisiones con `scripts/captureAtrialMorphology.mjs`, reproduciendo el control de la sonda mediante `EKO_REPLAY_CINE`. Usa el barrido a 15 Hz y 18 cm de profundidad. A2C usa el modo `visual` y un sector de 80°. A4C usa `rv-wall` y un sector de 100°. La auditoría compara la fase, los ajustes y el haz, y genera los cines sincronizados, un cuadro con su mapa de tejidos y las mediciones de consola.

```sh
python3 scripts/auditGastricFundus.py "$A2C_ANTES" "$A2C_DESPUES" "$A4C_ANTES" "$A4C_DESPUES" "$SALIDA"
```
