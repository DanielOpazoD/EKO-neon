# Adquisición espectral de EKO

Se usó Chrome con ANGLE/Metal en Apple M5 Max. El motor de producción formó la imagen 2D de red con WebGL2 y colocó el cursor a partir de las etiquetas adquiridas en el cine. El motor PW/CW de la consola sintetizó sus columnas espectrales y compuso el dúplex en CPU, como en el uso interactivo. Cada fila del PNG tiene una velocidad firmada en m/s y cada columna un tiempo de adquisición en segundos.

## Dos adquisiciones principales

| Modalidad y caso | Técnica | Ángulo haz-flujo | Vmáx axial | VTI |
|---|---|---:|---:|---:|
| PW del TSVI, caso normal | A5C de salida, muestra de 4 mm, profundidad 10,8 cm | 26,28° | 0,98 m/s | 17,96 cm |
| CW aórtico, EA severa | A5C de salida, cursor por el tracto aórtico | 26,33° | 4,17 m/s | 90,80 cm |

En PW la colocación guiada original situó el centro de la puerta a 10,725 cm de la sonda y a 4,86 mm del centro valvar en la imagen usada para colocarla. A esa profundidad, el centro alcanzaba el TSVI en 19 de 27 cuadros de eyección central y el clasificador lo situaba en cavidad del VI en el pico de flujo. Se avanzó al siguiente punto de la escala de profundidad de la consola, 10,8 cm (+0,75 mm). El centro de la muestra ocupó el TSVI al pico y en 21 de esos 27 cuadros. Se incluye `pw/guiada` como control de la colocación original. Para CW la profundidad marca un punto de referencia en la imagen. La adquisición integra contribuciones a lo largo de todo el haz.

Se utilizó la misma semilla del caso en las adquisiciones repetidas, postura por defecto, el preset de A5C destinado al flujo aórtico, frecuencia de transmisión de 2,5 MHz, ganancia espectral 0 dB, barrido de 25 mm/s, rechazo 0 y paleta gris. Las frecuencias de corte están expresadas como velocidad de filtro de pared de 0,08 m/s en PW y 0,20 m/s en CW. El PW principal tiene una escala de Nyquist efectiva de 0,946 m/s y una línea basal desplazada −0,25 m/s. El intervalo mostrado va de −1,196 a +0,696 m/s. En CW se muestra de −7,5 a +4,5 m/s. Los flujos de salida se dibujan bajo la línea de cero. La consola informa Vmáx y VTI en magnitud.

## Barrido del plano

Se repitió cada adquisición a cuatro inclinaciones alrededor del mismo punto de contacto. Cada vez se recolocó el cursor con el procedimiento del caso principal. El ángulo se obtuvo de `GateInfo.flowAngleDeg`. En PW lo estima la consola a partir del flujo de mayor velocidad muestreado en la puerta durante el ciclo. En CW busca el flujo más rápido del rayo durante el ciclo. El JSON recoge la mediana del indicador de la consola durante el 60 % central de la eyección. Las máscaras registran las estructuras atravesadas en las mismas fases. El extremo a +4,25° desde A4C corresponde a −4,25° respecto a la A5C de salida.

| Tilt respecto a la vista de salida | PW ángulo | PW Vmáx | PW VTI | CW ángulo | CW Vmáx | CW VTI |
|---|---:|---:|---:|---:|---:|---:|
| −4,25° | 30,72° | 0,75 | 10,65 | 40,45° | 0,70 | 14,65 |
| −2° | 28,24° | 0,93 | 16,70 | 28,39° | 1,26 | 20,04 |
| 0° | 26,28° | 0,98 | 17,96 | 26,33° | 4,17 | 90,80 |
| +2° | 24,62° | 0,90 | 16,02 | 24,45° | 4,24 | 92,74 |
| +4° | 22,82° | 0,62 | 7,31 | 22,70° | 4,21 | 92,07 |

Todas las velocidades de la tabla están en m/s y los VTI en cm. El tilt modifica también la porción de flujo que intercepta la sonda. En el CW a −2°, el máximo de flujo axial de raíz aórtica sobre el rayo central fue 1,32 m/s. En el plano de salida llegó a 4,01 m/s y la envolvente espectral alcanzó 4,17 m/s. En PW a +4° la puerta sigue en TSVI al pico y la porción del perfil que atraviesa tiene una velocidad axial menor. Estos datos caracterizan la sensibilidad del simulador al posicionamiento. Una curva empírica de respuesta angular en personas requeriría repetir el registro de la misma persona con orientación documentada.

## Archivos y comprobaciones

Cada PNG contiene 640 columnas de muestras calibradas que cubren cuatro segundos (6,25 ms por columna) y 365 filas. Para retirar las marcas de cero y del cursor de barrido se volvió a llamar al mismo pintor con esas marcas desactivadas. Se verificó coincidencia exacta en los 232.596 píxeles restantes con la salida de consola previa a la exportación. Se reordenaron las columnas del búfer circular por tiempo creciente. Se guardó en cada JSON el SHA-256 de su PNG. Se lanzó una segunda adquisición independiente en Chrome. Los once PNG, los once manifiestos y el índice de series fueron idénticos byte a byte.

- `axes.columnTimeS`, `axes.columnPhase`, `axes.beatIndex` y `axes.rowVelocityMps` contienen las coordenadas de cada centro de píxel.
- `nativeTrace` contiene la envolvente del latido completo seleccionado por el autotrazado de la consola. `columnIndices` asigna cada velocidad a su columna en el PNG. La Vmáx y el VTI publicados provienen de este trazado.
- `target`, `acquisition` y `midEjection` documentan la sugerencia del sistema, la configuración aplicada y las estructuras vistas en la ventana de eyección analizada.
- `rayAudit` muestrea el campo vectorial nativo en sangre a lo largo del rayo central en incrementos de 0,25 mm y 32 fases de eyección. En PW se limita a los 4 mm de la puerta. Para cada estructura guarda la mayor velocidad proyectada en valor absoluto, con su signo, la magnitud 3D en ese punto, su profundidad y fase. Sirve para interpretar el muestreo del chorro.

Para reproducir desde la raíz del proyecto se requiere Chrome con WebGL2/Metal y Playwright o playwright-core. El proceso de adquisición usa un servidor local.

```sh
export CHROMIUM_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
export PLAYWRIGHT_MODULE="/ruta/a/playwright-core"
node scripts/captureStep4Doppler.mjs --out build/paso4-adquisiciones
```
