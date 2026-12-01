# Apertura mitral en eje corto paraesternal

En el preset PSAX mitral, el VI sano aparecía casi vacío durante parte del llenado. En la estenosis mitral severa de Rodero se veía una barra brillante donde debía poder seguirse la apertura. La comparación muestra los mismos instantes del cine B sin trazados superpuestos. [Cuadros del sano y de la estenosis](mitral-eje-corto/comparacion.jpg) · [Barrido completo de la estenosis en Rodero](mitral-eje-corto/estenosis-rodero.mp4)

El preset elegía una altura fija respecto del anillo. Ahora elige un solo plano físico por anatomía y caso a partir de los dos velos, dando preferencia a sus extremos durante el llenado temprano. Si el usuario pulsa «PSAX MV» mientras se carga el volumen de Rodero, el preset espera esa anatomía para ubicar la sonda. La sonda permanece en ese plano al latir y el usuario puede inclinarla libremente. La guía de la British Society of Echocardiography sitúa la evaluación de la abertura en eje corto a la altura de los extremos de los velos en diástole. [Guía de evaluación mitral, tabla 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8495880/)

En Rodero, la transformación de la pared también se aplicaba dentro de la cavidad al localizar las valvas. Además, la altura del centro dependía del sector del anillo. Se corrigieron las coordenadas del aparato mitral dentro del lumen y la continuidad de la silla de montar. En el pico E, el salto de altura sobre un diámetro central de 0,1 mm pasó de 5,33–8,86 mm a menos de 0,001 mm. El punto central del borde libre posterior (P2) coincidió con su tejido en 10 de 10 casos, frente a 1 de 10 previamente. [Comprobación geométrica por caso](mitral-eje-corto/registro-3d.csv)

## Comprobación en cine

Se adquirieron 3.016 cuadros por versión en WebGL2 físico (Apple M5 Max), diez casos y ambas anatomías, a 16 cm. Se emparejaron fase, ganancia y ángulo respecto del preset de cada versión. Tras tres cuadros de estabilización por posición, se contó eco en ambos velos cuando cada uno ocupaba al menos 0,025 cm² y su percentil 75 de gris superaba la mediana de la sangre ventricular próxima en al menos 8 niveles de 255. El recuento corresponde al llenado temprano. [Resultados desglosados](mitral-eje-corto/diez-casos.csv)

| Posición | Antes | Después |
|---|---:|---:|
| Centro | 60/224 | 204/224 |
| +4° | 154/240 | 84/240 |
| −4° | 4/178 | 70/178 |
| Regreso al centro | 42/174 | 159/174 |

En centro y regreso mejoraron las 20 combinaciones. La estenosis mitral de Rodero pasó de 0/27 a 23/27. Al repetir en los diez Rodero con las **coordenadas físicas originales de la sonda**, el resultado en centro y regreso pasó de 7/199 a 46/199. Este control aísla el cambio de geometría. La visibilidad en cine y la coincidencia de etiquetas entre CPU y GPU en 72 cuadros evalúan la representación de los velos. La precisión clínica de la planimetría necesitaría una referencia independiente. [Control con la misma sonda](mitral-eje-corto/misma-sonda.csv)

En otros 40 cines pareados de Rodero, la FAC coincidió en los 38 pares medibles. La FE biplana de Simpson varió como máximo 0,17 puntos en 37 pares, y el área de AI hasta 0,29 cm². En PLAX, el diámetro sistólico del VI cambió de 2,025 a 2,600 cm en MCHO con SAM a +4°. En ese cuadro los cálipers seleccionaron otra línea al cambiar el contorno de los velos. Los datos no establecen cuál de esas dos líneas reproduce mejor la medición de un lector humano. [Cálipers y áreas por caso](mitral-eje-corto/controles.csv)

## Reproducción

Desde la versión corregida, con Playwright, Chromium con Metal y las dependencias de `scripts/atrialCapture.py` disponibles, definir `base` y `version` como rutas absolutas al commit `2f243dd` y a la versión corregida. Definir `ensayo` como la ruta absoluta al directorio de resultados.

```sh
export EKO_CINE_DEPTH_CM=16
node scripts/captureAtrialMorphology.mjs "$ensayo/antes" "$base" '' analytic,rodero visual psax-mv
node scripts/captureAtrialMorphology.mjs "$ensayo/despues" "$version" '' analytic,rodero visual psax-mv
python3 scripts/auditMitralShortAxis.py "$ensayo/antes" "$ensayo/despues" "$ensayo/diez-casos.csv"
(cd "$base" && node --import tsx "$version/scripts/verifyMitralContinuity.mjs" "$ensayo/3d-antes.json")
(cd "$version" && node --import tsx scripts/verifyMitralContinuity.mjs "$ensayo/3d-despues.json")
```
