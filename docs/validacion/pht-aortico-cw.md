# Tiempo de hemipresión de la insuficiencia aórtica en CW

Al corregir la mezcla del chorro diastólico en el VI, el cine de A3C mostró una cresta inicial reconocible que más tarde se interrumpía. El trazado automático continuaba sobre una rama más lenta y aun así devolvía un PHT de 125–159 ms. Las dos adquisiciones conservaban las mismas fases y ajustes.

La consola comprueba que la velocidad medida en al menos el 90 % de las columnas útiles del descenso sea compatible con la regurgitación que el haz realmente adquiere. La comprobación usa los valores anteriores al filtrado mediano para que dos columnas vacías sigan siendo detectables. Una envolvente incompleta puede conservar su Vmáx y deja el PHT sin valor. Si la curva continua alcanza el 70,71 % de la velocidad máxima, el caliper se coloca en el cruce sostenido y el tiempo se interpola entre los instantes adquiridos. Una pendiente completa que desciende más lentamente conserva la estimación por pendiente. [Medición sobre la envolvente máxima](https://heart.bmj.com/content/heartjnl/61/4/336.full.pdf) · [Guía de la British Society of Echocardiography](https://pmc.ncbi.nlm.nih.gov/articles/PMC11773781/)

En cuatro latidos con 23 lecturas del mismo cine en anatomía analítica, A5C dio una mediana de 184 ms frente a los 185 ms configurados en el paciente. A3C conservó la Vmáx en las 23 lecturas y descartó el PHT. En la repetición con el reloj de la referencia manual transmitral, la mediana de A5C fue 177 ms y A3C volvió a descartar los 23 PHT. Las tasas de lectura aquí corresponden a adquisiciones repetidas de dos ventanas del mismo paciente simulado.

La referencia manual transmitral se había obtenido al pasar de color a CW a los 3,65 segundos de simulación en sus 42 condiciones. Contar 20 cuadros de color después de aumentar la cadencia cambiaba el latido escogido. El capturador ahora cambia de modalidad al tiempo registrado. Los trazados manuales siguen conservando su número de latido, intervalo de columnas y velocidades de referencia.

```sh
node --import tsx --test src/simulator/core/strip/aorticPht.test.ts
node scripts/verifyMitralGradientCine.mjs build/revision-cw
```
