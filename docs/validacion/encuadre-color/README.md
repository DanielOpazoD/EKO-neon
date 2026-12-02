# Encuadre lateral del Doppler color

En el cine de insuficiencia aórtica de Rodero, la punta triangular coincidía con el borde de la caja. A los 687 ms aparecía color hasta 1,9 cm más allá al desplazar la caja hacia el VI. Con la sonda fija se registraron la caja histórica, la caja ajustada y una adquisición que abarcó todo el sector angular al mismo ajuste de profundidad, Nyquist y ganancia. [Cuadro en diástole](plax.jpg)

El encuadre usa la imagen adquirida antes de las anotaciones. Un contacto lateral debe repetirse en dos adquisiciones. Se observa al menos un latido con la caja estable para conservar el flujo del lado contrario, incluida la eyección que aparece en otra fase. El ajuste aprovecha el espacio libre del lado opuesto y ensancha el ángulo cuando hace falta. En PLAX de práctica se aplica a la caja del preset. Al arrastrar la caja, el usuario puede aplicar la propuesta desde el aviso. El examen, el cuadro congelado y la revisión conservan su encuadre.

En el centro de la primera pasada se incluyó **el 56,25 % y el 100,00 %**, respectivamente, de los píxeles atribuibles a la regurgitación que registró la adquisición amplia en diástole. En el regreso al centro las cifras fueron **54,35 % y 100,00 %**. El denominador es la misma imagen para ambas cajas. La atribución compara las adquisiciones con un segundo simulador que silencia sólo la fuente de regurgitación. El contraste cromático mínimo es de 80 niveles y la diferencia mínima frente al control es de 22. La región llega hasta 6 cm hacia el VI desde el orificio 3D. Una proporción vacía indica ausencia de señal de referencia. El resultado describe el color captado dentro del corte.

En la primera pasada centrada la cadencia pasó de 6,0 a 9,5 adquisiciones/s al incluir toda esa señal. La revisión de cadencia #116 a caja fija había dado 13,0/s. La diferencia corresponde al mayor ángulo cubierto. El cine sincronizado conserva el último cuadro realmente adquirido por cada consola en cada instante. El póster usa dos adquisiciones del mismo instante. [Cuatro posiciones del plano centrado](centrado.csv) · [PLAX habitual en diez casos y dos anatomías](consola.csv)

Con las dos revisiones servidas por Vite, usar el capturador de la revisión nueva contra ambas direcciones. Los modos `fixed`, `fit` y `wide` dan cinco latidos para estabilizar la caja y registran los dos siguientes en cada posición.

```sh
node scripts/replayColorJet.mjs "$ANTES" build/fijo aortic-regurgitation-severe rodero 0.35 plax standard signal fixed
node scripts/replayColorJet.mjs "$DESPUES" build/ajustado aortic-regurgitation-severe rodero 0.35 plax standard signal fit
node scripts/replayColorJet.mjs "$DESPUES" build/amplio aortic-regurgitation-severe rodero 0.35 plax standard signal wide
python3 scripts/summarizeColorFraming.py build/fijo build/ajustado build/amplio build/encuadre.csv
python3 scripts/renderColorFraming.py build/fijo/aortic-regurgitation-severe/rodero/plax build/ajustado/aortic-regurgitation-severe/rodero/plax build/encuadre.mp4
```
