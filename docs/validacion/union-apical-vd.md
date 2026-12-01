# Unión apical del VD con el VI

La captura corresponde a la apical enfocada de hipertensión pulmonar en Rodero, a los 6,40 s del cine y durante el paso por +3°. Se emparejó el recorte con los cuadros adquiridos por escala, posición y correlación del gris (0,973). La hendidura contenía pared torácica, grasa y pericardio en las etiquetas de la simulación. Su anchura de tejido extracardíaco alcanzaba 1,27 cm en el cuadro señalado. En el mismo plano y fase de la versión corregida midió 0,00 cm. [Mismo cuadro en gris y con etiquetas](union-apical-vd/mismo-cuadro.jpg) · [Cine pareado a 0°, +4°, −4° y al volver](union-apical-vd/cine.mp4)

## Causa y corrección

El ajuste del tamaño del VD en la TC desplazaba los vóxeles hacia el ápex según la longitud prescrita para cada caso. En el VD dilatado, un único paso de muestreo podía saltar al otro lado del miocardio fijo del VI. La extensión independiente también levantaba el extremo del VD por encima de su inserción nativa. Ahora el desplazamiento longitudinal disminuye hacia el casquete apical compartido y el muestreo permanece del lado derecho del septo. La expansión anteroposterior se obtiene por caso a partir del volumen telediastólico 3D asociado a la anchura y longitud prescritas.

La primera corrección local cerró la hendidura y redujo en exceso el tamaño del VD. Se descartó tras medir el volumen. En la versión final, el VTD de Rodero en hipertensión pulmonar pasó de 162,01 a 161,95 mL. En el sano pasó de 127,54 a 127,50 mL. La diferencia máxima absoluta de VTD fue 0,59 mL en los diez casos. El tamaño relativo y la forma de los ventrículos dependen del plano y de la patología. La guía ASE ilustra la diferencia entre la A4C convencional y la enfocada en el VD. [Volúmenes 3D por caso](union-apical-vd/volumenes-3d.csv) · [Guía ASE de corazón derecho](https://www.asecho.org/guideline/right-heart-in-adults-pulmonary-hypertension/)

## Verificación en cine

Se compararon 8.688 cuadros por versión en los diez casos, dos anatomías, A4C y VD enfocado, con los mismos ajustes, sonda y reloj en el centro, a +4°, a −4° y de regreso. Se examinó un latido completo estable por posición, con 1.904 cuadros por versión. En cada fila del 40 % apical se midió el tejido extracardíaco entre la cavidad derecha principal y el miocardio izquierdo. El indicador requiere tres filas consecutivas y se calcula cuando hay señal anatómica suficiente. Incluye grasa y tejidos torácicos. Una línea pericárdica aislada queda fuera de su definición.

En hipertensión pulmonar Rodero la hendidura máxima en el latido de la enfocada alcanzaba entre 1,49 y 1,70 cm según la inclinación. Después midió 0 cm en las cuatro posiciones y en las cuatro de A4C. En el resto de los casos de Rodero, la mediana por caso fue cero tanto antes como después. La anatomía analítica reprodujo los mismos píxeles de la serie basal. [Lecturas por posición, área y FAC](union-apical-vd/diez-casos.csv)

| VD enfocado en hipertensión pulmonar Rodero | Centro | +4° | −4° | Regreso |
| --- | ---: | ---: | ---: | ---: |
| FAC antes | 33,6 % | 33,1 % | 41,1 % | 33,7 % |
| FAC después | 30,1 % | 32,0 % | 32,2 % | 30,1 % |

La nueva forma cambia el área derecha en este plano. En el centro, el área telediastólica pasó de 35,8 a 29,3 cm² y la telesistólica de 23,8 a 20,5 cm². En A4C convencional Rodero, la FAC a +4° pasó de 54,8 % a 38,0 %. Las otras tres posiciones de esa vista siguieron rechazadas por calidad. En el banco completo se conservaron las mismas 142 posiciones con FAC válida y 18 rechazadas. La planimetría monoplana del VI en A4C dio el mismo volumen y área en los 885 de 952 cuadros en los que se pudo trazar el VI y reprodujo los restantes 67 rechazos. [Control de planimetría izquierda](union-apical-vd/planimetria-vi.json)

Los 1.048 cuadros del control de Doppler color conservaron el resultado docente del prolapso y del sano. Con la corrección apical se regeneraron los cuatro kits de lectura ciega. En las dos condiciones en que la automedición elegía un cuadro vecino se recalculó la referencia en el cuadro compartido, usando el extractor clínico del simulador. Los 64 pares de fase por lector tienen el mismo tiempo en ambas versiones. El resultado pendiente es la reproducibilidad de los trazados de personas independientes. [Protocolo del piloto](vd-trazable/protocolo-lectores.md)

## Repetición

Parte de la captura anterior y de la corregida obtenidas con el capturador de FAC en A4C y VD enfocado. Usa las mismas posiciones y las herramientas de [adquisición pareada y lectura ciega](vd-trazable.md).

```sh
python3 scripts/auditApicalJunction.py "$ANTES" "$DESPUES" "$SALIDA"
node --import tsx scripts/verifyApicalLvTrace.mjs "$ANTES" "$DESPUES" "$SALIDA/planimetria-vi.json"
node --import tsx scripts/verifyCtApicalVolumes.mjs "$SALIDA/volumenes.json"
```

El último comando recorre los diez casos del checkout activo. El VTD anatómico se cuenta en la rejilla 3D nativa. El volumen sistólico se contrasta con dos muestreos físicos a la misma resolución de 0,32 cm, antes y al final de la eyección.
