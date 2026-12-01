# Los dos trazos en la válvula aórtica

[Latido original y corregido, sincronizados](coaptacion-aortica-plax/insuficiencia-aortica-cuadro-63.mp4) · [Cuadro 63](coaptacion-aortica-plax/cuadro-63.jpg) · [Corte 3D del mismo plano](coaptacion-aortica-plax/origen-3d.jpg)

En el caso de insuficiencia aórtica severa, anatomía Rodero, el PLAX a +4° mostraba dos prolongaciones ecogénicas hacia la luz aórtica. Se ven en telediástole sin activar guías, calibradores ni contornos. El cuadro 63 corresponde al 2,8 % del ciclo, con 16 cm de profundidad, sector de 80°, 2,5 MHz, armónicos y ganancia de 0 dB. El cine reproduce las mismas fases a 15 cuadros por segundo.

## De dónde salían

El corte del volumen 3D permitió distinguir el cuerpo de la cúspide de la superficie que representaba el contacto entre dos velos. En el plano de la captura, las dos prolongaciones del contacto se alejaban 7,2 y 6,0 mm del cuerpo de las cúspides. La válvula cerraba por completo incluso en este caso, que tiene un orificio regurgitante efectivo de 0,47 cm² configurado en el modelo hemodinámico.

La apertura residual ahora se calcula con la misma relación entre el área geométrica y el área efectiva que ya usa la apertura sistólica. La zona de contacto se reduce al separarse los velos. Su eco se pondera por el espesor de la lámina y la orientación del haz. Rodero transforma su normal al sistema de coordenadas del volumen. En el cuadro 63 desaparecen las dos prolongaciones. El orificio geométrico diastólico mide 0,553 cm² y su equivalente efectivo en este modelo es 0,470 cm². La imagen en modo B, el corte del clasificador y el cálculo del orificio ofrecen comprobaciones distintas. Las dos últimas comparten la geometría del simulador.

## Qué se verificó

La referencia de código es `73f031c`. Se repitió una adquisición WebGL2 física en Apple M5 Max con las mismas entradas, sonda, fase y ajustes por cuadro. Diez casos, dos anatomías y cuatro posiciones (0°, +4°, −4° y regreso) aportaron 964 pares de cuadros de un latido completo en cada vista. Se revisaron PLAX, eje corto aórtico y apical de tres cámaras. Se conservó además el latido concreto de la captura del usuario. [Resultados de los 80 recorridos PLAX](coaptacion-aortica-plax/resumen.csv).

- En insuficiencia aórtica hubo 66 cuadros de cierre evaluables en PLAX. El mapa presentaba extensiones de contacto de más de 1 mm en 57 antes y en cero después. El umbral corresponde a la distancia en el corte desde el contacto hasta el cuerpo de las cúspides. El movimiento y la separación también se comprobaron en los píxeles grises del cine.
- Los otros nueve modelos mantienen la capacidad de cerrar. En el barrido 3D de 50 fases por paciente, la mayor diferencia en el área de máxima apertura fue de 0,00036 cm². El cierre competente aún puede producir ecos comisurales. El eco doble residual más visible según longitud y contraste local aparece en el sano Rodero al volver a 0°, cuadro 150, al 89,1 % del ciclo. [Ver ese control](coaptacion-aortica-plax/peor-control.jpg).
- El calibrador de los senos podía subestimar el diámetro cuando la última línea del sector aún contenía una columna aórtica de todo el ancho del diámetro candidato. En el cuadro 63 el sector de 80° deja la medida pendiente. Al abrir a 100° se observan los bordes y el mismo cuadro mide 3,68 cm. Dos pares de capturas polares de 80° y 100°, también probados en espejo, cubren las dos geometrías de cierre. A 6 cm de profundidad, las 16 posiciones de control recortadas dejan la raíz sin medir.
- En las otras medidas PLAX hubo cinco variaciones de un paso del calibrador (0,25 mm) en insuficiencia aórtica. Se compararon en los mismos cuadros los diámetros del VI y los espesores de septo y pared posterior. La resolución axial de la adquisición era de 0,5 mm.

Se contrastaron la forma de cierre y la separación diastólica con el [PLAX humano normal, vídeo suplementario 3](https://link.springer.com/article/10.1186/s13089-015-0022-8) y el [PLAX y PSAX humanos de insuficiencia aórtica, vídeo 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7756182/). La segunda referencia incluye retracción de velos y sirve como comparación visual cualitativa. Los dos lectores externos solicitados devolvieron el límite de uso semanal antes de emitir una lectura.

## Reproducción

Con Chromium con WebGL2 físico, definir `CHROMIUM_EXECUTABLE` y `PLAYWRIGHT_MODULE`. Ejecutar desde el checkout de la referencia y luego desde el actualizado. Usar directorios absolutos para las capturas.

```sh
node scripts/captureAtrialMorphology.mjs "$ANTES" . '' analytic,rodero visual plax,psax-av,a3c hold 100 15hz 0 0 18 80
EKO_REPLAY_CINE="$ANTES" node scripts/captureAtrialMorphology.mjs "$DESPUES" . '' analytic,rodero visual plax,psax-av,a3c hold 100 15hz 0 0 18 80
node --import tsx --test src/simulator/anatomy/aorticOpening.test.ts src/simulator/measurements/aorticRootSectorEdge.test.ts
```
