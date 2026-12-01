# Eyección aórtica en la insuficiencia aórtica severa de Rodero

A5C y A3C mostraron la eyección en el mismo latido simulado. En los haces que conservaron la mayor velocidad, el TSVI aportaba sangre con una velocidad comparable a la de la raíz. En A3C se pudieron muestrear ambos sitios con PW y un ajuste del cursor de +2°. El CW de esa línea registró una envolvente de menor velocidad.

[Cine sincronizado A5C y A3C](ventanas.mp4) · [Trazados y origen de la señal](trazados.png) · [PW a ambos lados del anillo en A3C](pw-escalonado.mp4)

| Adquisición CW | Vmáx manual / automática (m/s) | Gradiente medio aparente manual / automático (mmHg) |
| --- | --- | --- |
| A5C central | 1,75 / 1,72 | 5,72 / 6,40 |
| A3C central | 1,70 / 1,64 | 5,53 / 5,78 |
| A3C, cursor +2° para el PW escalonado | 1,45 / 1,43 | 4,53 / 4,02 |

El asistente trazó los ocho espectros principales en orden aleatorio con vista, posición y automatismo ocultos. Las dos tiras centrales con el cursor desviado +14° carecían de una envolvente sistólica completa. La serie complementaria de PW y A3C +2° también se leyó sin curva superpuesta. En los dos haces centrales, los extremos manuales abarcaban 298 ms. La traza automática abarcaba 281 ms. Al recalcular ambos gradientes en las mismas 88 columnas con flujo, los pares manual/automático fueron 6,19/6,40 mmHg en A5C y 5,98/5,78 mmHg en A3C. El gradiente de la tabla promedia 4v² durante el intervalo de cada trazado. Con un TSVI ya acelerado, el gradiente medio aislado de la válvula queda indeterminado. [Recomendaciones EACVI/ASE, pp. 7–8 del PDF](https://www.asecho.org/wp-content/uploads/2017/04/2017ValveStenosisGuideline.pdf#page=7)

## Origen de la señal

Se adquirieron 178 haces con CW físico en WebGL2, 68 en A5C y 110 en A3C. En otras ocho posiciones el localizador no encontró un trayecto de eyección. Se registró el origen de las muestras aun cuando el espectro resultó imposible de trazar. En estos barridos se exploraron latidos sucesivos. Las comparaciones numéricas de la tabla reproducen exactamente el segundo latido, de 855 ms, en espiración a 16 cm, 0 dB, 2,5 MHz y 50 mm/s. La escala visible fue de −2,225 a +0,275 m/s.

El criterio del estudio exigía conservar el 90 % de la mayor velocidad aórtica proyectada observada (1,725 m/s) y limitar el pico proximal al 80 % del aórtico. Ningún haz cumplió ambos requisitos. Se comprobó además el cociente de velocidades a los mismos instantes, en columnas de 3,125 ms durante la cresta aórtica. Entre los 86 haces que conservaron el pico, la menor mediana TSVI/aorta fue 0,935 en A5C y 0,922 en A3C. Estos márgenes describen la resolución del experimento. [Barrido de los 178 haces](barrido.csv)

La posición de las puertas PW de 3 mm se comprobó con un corte del volumen nativo en seis cuadros sistólicos distintos. Se exigió que el centro estuviera en sangre y en el lado elegido del anillo en todos los cuadros, dentro del radio local, con al menos un 90 % de la puerta en el tejido esperado. Se exploraron el cursor central y variaciones de ±1°, ±2°, ±4° y ±6°. En A3C a +2°, la puerta proximal quedó a una mediana de 0,80 cm por debajo del anillo y la distal a 0,43 cm por encima, con coberturas del 96,2 % y del 93,6 %. El PW de raíz tuvo Vmáx manual de 1,38 m/s y automática de 1,31 m/s. El PW proximal mostró un fragmento débil y el trazador obtuvo 0,67 m/s. El lector dejó el gradiente manual de ese fragmento sin informar. En A5C las posiciones exploradas carecían de una puerta estable en la raíz. El PW se adquirió a 1,5 MHz, con HPRF desactivado y la misma escala visible. [Registro de las puertas](puertas-pw.json)

## Corrección y controles

En dos posiciones próximas al haz central, el sistema aceptaba el resultado como valvular. La fuente subanular sostenía la cresta en A5C durante 31 ms y en A3C durante 56 ms. La comprobación de origen ahora detecta también una secuencia continua de al menos 20 ms dentro del 90 % superior de la velocidad, con al menos tres columnas de la misma dirección y los umbrales de competencia que ya usaba la consola. Una columna sin soporte, un clic o un cambio de dirección interrumpe la secuencia. En las doce adquisiciones emparejadas coincidieron los píxeles, los cines, la calibración y la traza espectral libre antes y después. Cambió la atribución en esas dos posiciones. [Resultados por haz y huellas de los cines](antes-despues.csv)

Desde el botón de VTI transaórtico en PLAX también se reprodujo un aviso de escala que ocultaba el origen del problema. El ajuste ahora identifica la dirección predominante de la raíz en mesosístole cuando el haz registra insuficiencia aórtica en sentido opuesto durante la diástole. Dimensiona la escala para toda la señal sistólica en sentido de eyección. En tres repeticiones independientes desde PLAX, la consola mostró la aceleración subvalvular y ofreció comprobarla con PW escalonado.

En los diez casos y ambas anatomías, las 40 reproducciones de control conservaron la traza y el resultado previos. Hubo 17 mediciones válidas con el haz guiado y 20 rechazos con el cursor a +14°. La estenosis aórtica severa de Rodero conservó su medición desde A3C. Los cuatro chorros mitrales usados como control se rechazaron como origen aórtico.

## Reproducción

Desde la raíz del repositorio y con Vite local activo, se necesitan Chrome con WebGL2 físico, Playwright y FFmpeg. Se pueden indicar las instalaciones locales mediante PLAYWRIGHT_MODULE y CHROMIUM_EXECUTABLE.

```sh
python3 docs/validacion/eyeccion-ia-rodero/reproducir.py http://127.0.0.1:5173 salida/ia
node --import tsx scripts/probeAorticWindows.mjs http://127.0.0.1:5173 salida/ia/registros/a5c-centro/aortic-regurgitation-severe/rodero/consola.json salida/ia/barrido-inicial.json coarse
node --import tsx scripts/probeAorticWindows.mjs http://127.0.0.1:5173 salida/ia/registros/a5c-centro/aortic-regurgitation-severe/rodero/consola.json salida/ia/barrido-fino.json fine
```

El CSV identifica la lectura dibujada y la automática del espectro. Las columnas de atribución valvular solo se rellenan para un CW aceptado. La indexación interna empieza en cero y el latido 1 corresponde al segundo latido del cine. [Mediciones](lecturas.csv) · [Puntos del lector](puntos.json) · [Clave](clave.json) · [Sondas y ajustes](sondas.json)
