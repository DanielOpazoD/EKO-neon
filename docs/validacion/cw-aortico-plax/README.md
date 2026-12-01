# CW aórtico desde PLAX

El botón de VTI transaórtico lleva la sonda de PLAX a A5C y A3C. Para colocar el cursor sigue la sangre desde el VI hasta la raíz aórtica durante la eyección. En Rodero parte de la sangre subanular tiene la etiqueta de cavidad ventricular. La adquisición anterior exigía una muestra PW de TSVI o quedaba esperando una puntuación global de A5C.

En cada ventana se adquiere CW y se verifica el origen de la envolvente recibida. Se elige la mayor Vmáx atribuible a la válvula. En estenosis aórtica severa de Rodero, A5C tenía aceleración comparable a ambos lados del anillo. A3C separó ambas señales.

## Comparación en el mismo latido

Se adquirieron desde la consola los diez casos, con anatomía analítica y Rodero. La sonda y los controles adquiridos se reprodujeron en WebGL2 físico en Apple M5 Max. En cada par se mantuvieron sonda, reloj, profundidad, sector, ganancia, escala y posición de la línea de base. El segundo cine desplaza el cursor +14°. El latido de lectura es el segundo de cada reproducción.

El asistente marcó manualmente la envolvente densa en 40 espectros anonimizados en orden aleatorio, sin curva automática, nombre de paciente ni resultado. El gradiente medio manual se calculó promediando 4v² a lo largo de la eyección. Las marcas quedaron registradas antes de abrir la clave. Esta lectura permite comprobar el algoritmo en el simulador. Falta la concordancia entre lectores clínicos. El criterio para seguir el contorno denso y explorar varias ventanas procede de [ASE/EACVI, evaluación de la estenosis aórtica](https://asecho.org/wp-content/uploads/2017/04/2017ValveStenosisGuideline.pdf#page=7).

| Resultado | Manual | Automático |
| --- | ---: | ---: |
| EA severa Rodero, A3C, Vmáx | 4,27 m/s | 4,35 m/s |
| EA severa Rodero, A3C, gradiente medio | 46,63 mmHg | 46,80 mmHg |
| EA severa analítica, A3C, Vmáx | 4,33 m/s | 4,31 m/s |
| EA severa analítica, A3C, gradiente medio | 46,99 mmHg | 46,14 mmHg |

Hubo 17 pares atribuibles a la aorta. Las medianas de las diferencias absolutas fueron 0,0102 m/s y 0,1724 mmHg. Las mayores fueron 0,0783 m/s en EA Rodero y 0,8493 mmHg en EA analítica. El algoritmo rechazó los dos haces de MCHO con SAM y el de insuficiencia aórtica severa en Rodero por aceleración subvalvular. A +14° rechazó las 20 adquisiciones por señal ausente o de origen incierto. El giro desplaza el haz a través del sector. El equipo mantiene la escala y no extrapola un valor mediante el coseno.

En un control independiente se dirigió el haz al chorro mitral del prolapso y de la insuficiencia cardíaca con IM severa. El análisis mitral confirmó los cuatro espectros (4,17–4,81 m/s). El análisis aórtico rechazó los cuatro por mezcla con señal auricular.

Los cines completos y los sectores sin traza se regeneran con los siguientes comandos desde una sesión Vite local. PLAYWRIGHT_MODULE y CHROMIUM_EXECUTABLE pueden indicar la instalación local de Playwright y Chrome con WebGL2 físico.

```sh
node --import tsx scripts/verifyAorticCwConsole.mjs http://127.0.0.1:5173 salida/consola
node --import tsx scripts/replayAorticCwCine.mjs http://127.0.0.1:5173 salida/consola salida/cine
node scripts/verifyAorticCwInterference.mjs http://127.0.0.1:5173 salida/chorro-mitral.json
python3 scripts/compareAorticCwReadings.py salida/cine docs/validacion/cw-aortico-plax/clave.json docs/validacion/cw-aortico-plax/puntos-ciegos.json salida/medidas.csv
```

[Las 40 comparaciones](comparacion.csv) · [Puntos de lectura](puntos-ciegos.json) · [Clave de los espectros](clave.json)
