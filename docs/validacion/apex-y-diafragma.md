# El escalón extracardíaco junto al ápex

La captura marcada corresponde al cuadro 122 de A4C en hipertensión pulmonar con Rodero, al regresar a 0°, en el 46,9 % del ciclo. Al reconstruir el mismo plano en 3D, el escalón coincide con una cuña de diafragma e hígado adyacente a la pared torácica. El miocardio del VD ya alcanza el VI por debajo. En el recorte de 30 × 16 píxeles centrado en la cuña, las etiquetas de diafragma e hígado pasan de 313 a 0. El percentil 90 del gris en el centro del escalón baja de 125 a 79 sobre 255. [Mismo cuadro en gris y con el mapa de tejidos](apex-y-diafragma/mismo-cuadro.jpg)

El ajuste del diafragma lleva la altura del contacto cardíaco hacia la pared costal izquierda. La altura ahora converge hacia la cúpula costal en esa zona mediante dos transiciones suaves, una por lateralidad y otra por distancia a la pared interna. La regla opera en coordenadas del torso y es la misma en CPU y GPU. Se conservan la geometría de ambos ventrículos y el contacto diafragmático en el acceso subcostal central.

## Controles en cine

Se adquirieron las dos versiones con WebGL2 en Metal, a 15 cuadros/s y con los mismos ajustes. La matriz tiene 10 casos, 2 anatomías, A4C y VD enfocado. En cada cine se grabó un latido completo en 0°, +4°, −4° y al volver a 0°. Se comprobó la igualdad de las etiquetas del miocardio y la sangre ventricular, los cuadros elegidos para la FAC, las dos áreas y el resultado de la consola, incluido el motivo de rechazo donde el encuadre impide medir.

Se repitió también el barrido subcostal en el sano y en hipertensión pulmonar con Rodero. La mediana de celdas polares con hígado o diafragma en el sector cambió un 0,7 % y un 10,5 %, respectivamente. Ambos mantienen el hígado delante del corazón. [Control subcostal](apex-y-diafragma/subcostal.jpg)

## Reproducción

Usa el capturador habitual con el modo `rv-wall`, WebGL2 y la sonda guardada en el cine basal. Ejecuta primero la revisión `fdc784a` en un checkout separado para obtener el antes. Define `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` con rutas locales.

```sh
export DISABLE_HMR=true
node scripts/captureAtrialMorphology.mjs "$ANTES" "$CHECKOUT_BASE" '' analytic,rodero rv-wall a4c,rv-focused sweep 100 15hz 0 0 18
EKO_REPLAY_CINE="$ANTES" node scripts/captureAtrialMorphology.mjs "$DESPUES" . '' analytic,rodero rv-wall a4c,rv-focused sweep 100 15hz 0 0 18
python3 scripts/auditApicalEnvelope.py "$ANTES" "$DESPUES" "$SALIDA"
python3 scripts/renderRvFreeWall.py "$ANTES" "$DESPUES" "$SALIDA" --apex
```
