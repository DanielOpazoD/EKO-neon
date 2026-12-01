# Raíz aórtica en sístole, eje corto de Rodero

[Cine sincronizado del sano](raiz-aortica-sistolica/sano.mp4) · [Cuadro 21 del sano](raiz-aortica-sistolica/sano.jpg) · [Cuadro 19 de la estenosis severa](raiz-aortica-sistolica/estenosis.jpg)

Con la sonda quieta, la pared de la raíz se alejaba de las cúspides hacia el campo cercano al terminar la eyección. El corte podía sugerir una dilatación brusca de la raíz. En Rodero, el campo longitudinal de los ventrículos arrastraba un lado de los senos aórticos con el anillo tricuspídeo. La corrección vincula ambos lados al descenso de la bisagra aórtica que ya modela el simulador. La transición hacia el TSVI y la aorta ascendente es gradual. El renderizador y el clasificador de tejidos usan la misma transformación.

| Medidas independientes, sano a 0°, cuadro 21 | Antes | Después |
|---|---:|---:|
| Distancia entre ecos de la pared proximal y distal en modo B | 3,91 cm | 3,02 cm |
| Altura exterior en el mapa de tejidos | 4,59 cm | 3,65 cm |
| Área exterior en el plano de la sonda | 12,91 cm² | 10,59 cm² |
| Diferencia de descenso longitudinal dentro de una sección transversal nativa | 13,11 mm | 0,04 mm |
| Descenso de la bisagra aórtica en ese instante | 11,44 mm | 11,44 mm |

La primera fila se midió en la imagen sin etiquetas, en la columna 244, promediando siete columnas, con suavizado gaussiano de 1,4 píxeles. Se localizaron los gradientes interior proximal y distal entre las filas 106–150 y 190–214, respectivamente. La escala fue 23,5303 px/cm. Las dos filas siguientes incluyen la pared, la luz y las cúspides. Para la comprobación 3D se muestrearon los tejidos nativos de la raíz cada 0,45 mm en un corte perpendicular a su eje, 6,5 mm por encima de la bisagra y acompañando su descenso. En la estenosis severa la diferencia de descenso en ese corte pasó de 15,60 a 0,28 mm. El plano clínico del sano tenía 25,3° de oblicuidad respecto de la raíz nativa. El área visible varía también con el nivel de corte.

Se inspeccionaron dos cines humanos en eje corto aórtico, sano y estenosis severa. Las posiciones de las paredes y el recorrido de las cúspides sirvieron como contraste visual. Las cifras de la tabla corresponden al simulador. [Estudio de Alzahrani et al., vídeos suplementarios 2 y 6](https://link.springer.com/article/10.1186/s13089-015-0022-8)

## Alcance y límites

Diez casos, dos anatomías, cuatro posiciones consecutivas de sonda (0°, +4°, −4° y vuelta al centro), un latido completo por posición. Se compararon 964 pares de cuadros del eje corto aórtico. El máximo aumento de altura respecto a telediástole disminuyó en las 40 posiciones de Rodero. Su mediana pasó de 14,9 a 4,5 mm. Los 482 cuadros del control analítico coincidieron píxel a píxel. Tres cuadros del control analítico tenían señal insuficiente para estimar la sección. El peor residuo fue la insuficiencia cardiaca con fracción de eyección reducida a −4°. Solo se delimitaba un fragmento al empezar el latido y la altura aparente aumentaba 20,4 mm, frente a 31,0 mm en la versión anterior.

También se adquirieron A4C, A3C y PLAX. En 64 pares de diámetros de raíz que Auto PLAX aceptó en ambas versiones, se comparó el mismo cuadro telediastólico. En el sano Rodero a 0° midió 3,00 cm en ambas versiones. En insuficiencia aórtica severa a +4°, el extremo anterior se desplazó unos 3 mm y el posterior menos de 0,1 mm. La lectura pasó de 3,58 a 3,28 cm, en el margen derecho del sector. Al ampliar de 80° a 100°, el mismo cuadro dio 3,60 cm. Este control identifica una lectura parcial que requiere corregir por separado. A 6 cm de profundidad, Auto PLAX rechazó las 16 adquisiciones del sano y la estenosis severa. La prueba por la interfaz de producción se realizó en los diez casos y ambas anatomías.

## Reproducción

Desde esta revisión, con el checkout de origen e6d0621 disponible como BASE y una carpeta OUT, estos comandos repiten la comparación principal. La adquisición requiere Chrome con WebGL2 físico, Playwright Core y la ruta de Chrome configurados según el proyecto. El análisis utiliza FFmpeg, NumPy, SciPy, Pillow y Matplotlib.

```sh
EKO_CINE_DEPTH_CM=16 node scripts/captureAtrialMorphology.mjs "$OUT/antes" "$BASE" '' analytic,rodero visual psax-av,a3c hold 80 15hz
EKO_CINE_DEPTH_CM=16 EKO_REPLAY_CINE="$OUT/antes" node scripts/captureAtrialMorphology.mjs "$OUT/despues" . '' analytic,rodero visual psax-av,a3c hold 80 15hz
python3 scripts/auditAorticRoot.py "$OUT/antes" "$OUT/despues" "$OUT/galeria"
node --import tsx --test src/simulator/anatomy/ctAorticRoot.test.ts
```

Se prepararon pares ciegos A/B con todos los fotogramas del sano y de la estenosis. Fable 5.2 xhigh y Opus 5.5 xhigh devolvieron límite semanal. La revisión externa sigue pendiente.
