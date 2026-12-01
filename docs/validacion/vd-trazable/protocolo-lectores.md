# Lectura ciega del ventrículo derecho

## Coordinación

Asigna un ZIP diferente a cada uno de dos a cuatro ecocardiografistas. Conserva la carpeta de coordinación hasta cerrar las respuestas. La hoja de cada participante identifica únicamente su código L1–L4. Cada archivo contiene los mismos 64 cines sin superposiciones, con un orden independiente. Sus identificadores aleatorios ocultan caso, anatomía, versión y ángulo. La morfología puede sugerir el diagnóstico. Las dos versiones de una condición están separadas por al menos ocho cines.

Los primeros cuatro bloques de ocho constituyen el análisis principal de la apical enfocada. Los siguientes cuatro replican el estudio en A4C convencional. Ambas series incluyen el sano y la hipertensión pulmonar con las dos anatomías en la posición central, a +4°, a −4° y de vuelta al centro. El retorno es una adquisición distinta. La posición, el haz, los ajustes y el reloj de la sonda están emparejados entre versiones. Registra cuántas personas completan cada bloque.

## Participante

Extrae el ZIP completo y abre `index.html` en un navegador. Revisa el cine y selecciona **Telediástole** y **Telesístole**. En cada imagen empieza por la inserción tricuspídea lateral, recorre la pared libre, el ápex y el septo, y termina en la inserción septal. Incluye trabeculaciones y banda moderadora en la cavidad. Cierra el contorno sobre el plano del anillo. Si pierdes la pared, selecciona el tramo ilegible. Puedes volver, deshacer puntos y hacer pausas. Descarga el JSON después de cada bloque de ocho. Conserva la descarga más reciente de cada lector.

## Comparación tras cerrar la lectura

En la carpeta de coordinación, con Python, NumPy y SciPy instalados, ejecuta el analizador con la clave y una descarga por lector.

```sh
python3 scoreRvTracingPilot.py clave.json L1-*.json L2-*.json -o resultados
```

El desenlace principal es la proporción de fases trazables en el bloque enfocado, por lector y versión. Su denominador suma fases trazadas e ilegibles. Las pendientes se informan por separado. Revisa también cuántos lectores recuperan la misma pared en la comparación pareada, y en cuál de las dos inserciones o en qué tramo persisten las pérdidas.

- `legibilidad-pareada.csv` muestra las transiciones entre trazado, ilegible y pendiente para la misma fase y posición.
- `fases.csv` contiene el área manual, la diferencia con el área automática de ese cuadro y la distancia media simétrica entre ambos perímetros en mm. El anillo se cierra con la recta entre ambas inserciones.
- `fac.csv` contiene las FAC manual y automática y su diferencia en puntos porcentuales. La manual exige dos contornos cerrados del mismo cine.
- `entre-lectores.csv` compara los bordes de cada par de lectores y la diferencia absoluta de FAC en cada cine.
- `regreso-al-centro.csv` compara la FAC manual inicial con la de retorno, dentro de cada lector, caso, vista, anatomía y versión.

Contrasta el cambio antes/después de cada lector por caso, anatomía y ángulo. Examina las discrepancias entre lectores y los casos sin trazado junto con la proporción trazable. Con dos a cuatro participantes, presenta las observaciones individuales y los conteos pareados. El borde automático es una referencia geométrica del simulador.
