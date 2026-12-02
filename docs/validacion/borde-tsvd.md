# Pico sistólico junto al tracto de salida del VD

Al revisar A4C, apical enfocada, A3C, PLAX y eje corto sin superposiciones, el defecto más evidente fue un pico blanco que se levantaba de la pared anterior del VD al final de la sístole. Se reproduce en PLAX con Rodero en insuficiencia aórtica severa. Su posición permite confundirlo con una segunda pared junto al tracto de salida. El cuadro 31 se obtuvo a 0°, en el 46,2 % del ciclo, con 16 cm de profundidad, sector de 90°, 2,5 MHz, armónicos y ganancia de 0 dB. [Modo B y corte de tejidos en el mismo cuadro](borde-tsvd/mismo-cuadro.jpg)

La punta contiene miocardio derecho y pericardio en el corte 3D. En el centro del pico, el mapa inverso desplazaba el tejido 19,3 mm sobre el eje longitudinal de Rodero. En esa fase la válvula pulmonar se desplaza 8,2 mm. El campo de movimiento aplicaba allí parte de la excursión de la base tricuspídea. Ahora el sector anterior del infundíbulo sigue a la bisagra pulmonar segmentada. La contribución se reduce gradualmente al alejarse de ella y respeta el campo que sigue a la bisagra aórtica. CPU y GPU aplican el mismo campo. La figura 1 de la guía de ASE muestra el borde anterior del VD en PLAX y la continuación hacia la válvula pulmonar en la toma orientada al tracto. [Referencia humana de la ASE](https://www.asecho.org/wp-content/uploads/2025/03/PIIS0894731725000379.pdf#page=6)

En el cuadro de referencia se mantuvo la sonda y cayó de 120 a 0 el número de píxeles de pared derecha o pericardio dentro del recorte fijo del pico. En la huella original, el percentil 90 del gris bajó de 152 a 112 sobre 255. El borde sigue ascendiendo al acercarse al vaso en el recorte más oblicuo. En los tres casos de la figura se compararon las cuatro posiciones con la sonda fija durante el mismo latido. [Sístole a 0°, +4°, −4° y al volver](borde-tsvd/sistole-en-cuatro-posiciones.jpg)

## Comprobación en cine

Se grabaron 40 pares de cine en WebGL2 con Metal, diez casos, ambas anatomías, A4C y PLAX, a 15 cuadros/s. Se emparejaron 6.032 cuadros por versión y se comprobó un latido completo en cada una de las 160 posiciones. Las 20 tomas analíticas coincidieron píxel a píxel. Los cines muestran el sector entero y un recorte a la misma escala a ambos lados.

Se obtuvieron 68 pares válidos de FAC en A4C. En insuficiencia aórtica severa e hipertensión pulmonar coincidieron todos los valores aceptados. La variación máxima fue de 0,36 puntos porcentuales en insuficiencia cardiaca con fracción de eyección reducida a +4°, en los mismos cuadros. En 67 de los 68 pares se eligieron los mismos cuadros. Los valores de diámetro del VI en PLAX coincidieron en todas las posiciones. En los 71 pares de raíz aórtica, dos variaron 0,4 mm o menos. Se conservaron los rechazos de la consola. Estas cifras corresponden a adquisiciones del simulador.

## Reproducción

Usa WebGL2 físico y las dependencias del capturador de cines. Define `BASE` como un checkout de `7b519f9`, `OUT` como directorio absoluto de salida y las rutas locales de Playwright Core y Chromium. Ejecuta desde el checkout corregido.

```sh
export DISABLE_HMR=true
cap() { node scripts/captureAtrialMorphology.mjs "$@"; }
EKO_CINE_DEPTH_CM=16 cap "$OUT/plax-antes" "$BASE" '' analytic,rodero visual plax sweep 85 15hz 0 0 16 90
EKO_CINE_DEPTH_CM=16 EKO_REPLAY_CINE="$OUT/plax-antes" cap "$OUT/plax-despues" . '' analytic,rodero visual plax sweep 85 15hz 0 0 16 90
cap "$OUT/a4c-antes" "$BASE" '' analytic,rodero rv-wall a4c sweep 100 15hz 0 0 18
EKO_REPLAY_CINE="$OUT/a4c-antes" cap "$OUT/a4c-despues" . '' analytic,rodero rv-wall a4c sweep 100 15hz 0 0 18
python3 scripts/auditRvOutflow.py "$OUT/plax-antes" "$OUT/plax-despues" "$OUT/a4c-antes" "$OUT/a4c-despues" "$OUT/galeria"
```
