# Conservación de bordes y mediciones

En las 30 series distintas, los 1140 pares de fotogramas conservaron exactamente mapas de estructura y segmento, escala, orientación del sector, fase y pose. El ajuste cambió la imagen presentada en 1140 fotogramas. Cuatro series PLAX se repitieron en los dos paneles y se cuentan una sola vez en estos totales.

## Simpson y planimetría

| Caso | VTD biplano (mL) | VTS biplano (mL) | FEVI (%) |
|---|---:|---:|---:|
| Normal | 118,02 | 44,72 | 62,11 |
| Disfunción sistólica con IM | 262,83 | 200,30 | 23,79 |

La comparación de Simpson incluyó los contornos en píxeles, las fases ED/ES y las áreas de los polígonos en A4C/A2C. Los resultados fueron idénticos antes y después con ambos formadores. El orificio aórtico geométrico en estenosis severa midió 0,9811 cm² en ambas revisiones. Esta última medida usa el clasificador anatómico al pico de apertura. La trazabilidad visual de las valvas se evalúa en los perfiles del cine.

## Cálipers PLAX

Se compararon 140 cálipers medibles en los 10 casos, con sus dos extremos, escala, longitud y fase. Se conservaron todos exactamente. La consola produjo los siete cálipers en cada una de las veinte series.

| Caso | Cálipers red / COLE | Raíz aórtica red / COLE (cm) |
|---|---:|---:|
| normal-excellent-window | 7 / 7 | 3,12 / 3,22 |
| hfref-severe-mr | 7 / 7 | 3,22 / 3,22 |
| inferior-rwma | 7 / 7 | 3,12 / 3,12 |
| aortic-stenosis-severe | 7 / 7 | 3,42 / 3,52 |
| hocm-sam | 7 / 7 | 3,10 / 3,14 |
| mvp-primary-mr | 7 / 7 | 2,96 / 2,96 |
| pulmonary-hypertension-rv | 7 / 7 | 2,82 / 2,92 |
| pericardial-effusion-tamponade | 7 / 7 | 3,06 / 3,24 |
| aortic-regurgitation-severe | 7 / 7 | 4,00 / 4,10 |
| mitral-stenosis-severe | 7 / 7 | 3,02 / 3,02 |

La comparación entre formadores revela una diferencia presente ya en la revisión basal. En seis casos, COLE calcula una raíz aórtica entre 0,04 y 0,18 cm mayor que red. El máximo corresponde al taponamiento. Los otros seis diámetros coinciden en ambos formadores en los diez casos. El ajuste conserva la respuesta de cada formador.

## Borde visible

Se analizaron 15153 perfiles con contraste basal suficiente de 15278 posibles. El mayor p95 por serie fue 0,0 px y la máxima magnitud de la mediana firmada fue 0,0 px. En 14920 perfiles la mejor coincidencia fue 0 px a la resolución de 0,5 px del estimador. En tres perfiles el mejor desplazamiento llegó al límite de búsqueda de 3 px. Los JSON conservan la distribución por serie y familia anatómica.

El primer ajuste movía el cáliper de la raíz aórtica en PLAX con red. En el caso normal pasó de 3,12 a 3,22 cm, y en estenosis severa de 3,42 a 3,54 cm. La revisión entregada preserva la respuesta de la pared de la raíz aórtica que utiliza el algoritmo. Este control detectó una regresión que las etiquetas por sí solas habrían pasado por alto.

Las pruebas de este directorio usaron el renderizador de producción por CPU a 640 × 480 en anatomía analítica. La comparación de WebGL2 figura en el informe del paso 2. Los perfiles cuantifican desplazamientos locales en esas imágenes y fases. La lectura independiente por ecocardiografistas corresponde al paso 4.

El archivo capturas-mediciones.zip incluye cuatro directorios con los manifiestos de adquisición y los perfiles de cada serie. Los manifiestos conservan los SHA-256 por fotograma, los cálipers, los trazados originales y los datos necesarios para recalcular las cifras. PROTOCOLO.md contiene las órdenes de reproducción. Los JSON contiguos contienen métricas por caso, vista, formador y familia anatómica.
