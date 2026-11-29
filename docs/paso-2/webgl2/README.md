# Cine B y rendimiento en WebGL2

El recorrido apical de inclinación usa el caso normal de ventana excelente y la anatomía analítica. La sonda parte de A4C, permanece 1 s, se inclina hasta +8°, mantiene esa posición y explora hasta +15° antes de volver a +8°. El corazón late durante toda la maniobra. El caso, la semilla 101, la trayectoria, la calidad alta y el reloj simulado son idénticos entre red y COLE. El sector mide 80° a 16 cm, con foco a 9 cm, armónica activa y frecuencia de 2,5 MHz. La malla polar es de 161 líneas × 320 muestras.

Cada carpeta contiene los MP4 de 156 fotogramas a 24 fotogramas/s y sus primeros fotogramas PNG, más un PLAX separado con la pose y la fase de la referencia del paso 1. El PLAX corresponde a 0,033333 s y fase 0,034842. Los JSON por vista contienen los ajustes, la proyección, la trayectoria por fotograma y el SHA-256 de los píxeles RGBA originales. El formato de las máscaras cartesianas para análisis es de 480 × 400 bytes por cuadro, con la fila superior primero y una etiqueta anatómica por píxel. Los PNG y las máscaras se forman antes de la compresión H.264.

## Medición

Chrome sin ventana ejecuta el motor del simulador sobre la Apple M5 Max mediante ANGLE Metal. Para cada adquisición se comprueban el backend WebGL2, el formador, la calidad alta, el estado del contexto, la consola GPU, el bitmap entregado por el presentador GPU, el identificador del cuadro y la inclinación. La versión candidata comprueba además la variante que recibe directamente el renderizador WebGL. Los archivos de hardware conservan la identidad del dispositivo, el controlador, las opciones de Chrome y las huellas de las fuentes acústicas. Los JSON indican la versión de WebGL consultada en el contexto del propio renderizador.

El perfil lanza dos pasadas de 156 cuadros por formador y por cadencia. El orden es red, COLE, COLE y red. Cada pasada abre una sesión nueva del motor y prepara 24 cuadros antes de cronometrar. Por ello la trayectoria comienza 1 s más tarde en el reloj cardíaco de las pasadas de tiempo que en el cine exportado. Dentro de cada comparación temporal las fases coinciden. El perfil de 30 Hz entrega los mismos pasos simulados de 1/24 s que el de 24 Hz y acorta el intervalo de pared entre entregas a 33,33 ms. Los 156 cuadros abarcan 6,5 s de simulación y 5,2 s de programación de entregas a 30 Hz.

| Campo de las trazas | Qué mide |
| --- | --- |
| `submitMs` | Tiempo de pared desde aplicar el control hasta recibir el bitmap del núcleo. Incluye las lecturas internas que ya sincronizan CPU y GPU. |
| `transferMs` | Tiempo de la llamada que entrega el bitmap a un canvas de presentación. |
| `completeMs` | Tiempo desde aplicar el control hasta entregar el bitmap y observar señalada una valla WebGL2 en el contexto que lo produjo. Incluye cómputo CPU, trabajo GPU, transferencia y espera de la valla. |
| `completeIntervalMs` | Intervalo entre finalizaciones consecutivas de la misma pasada. Los FPS instantáneos se obtienen de su recíproco. |
| `deadlineOffsetMs` | Diferencia entre la finalización y el final de su intervalo de pared programado. Un valor positivo indica cuadro tardío. |
| `over30HzBudget` | Cuadros cuyo trabajo completo superó 33,33 ms. |

Los percentiles usan rango más cercano. Los FPS y las fechas límite corresponden al canvas del banco, ejecutando el núcleo de producción en una página local servida por Vite. El coste incluye el acceso a los buffers normalmente necesario para presentar el modo B. La lectura adicional de cada imagen y su máscara, el guardado y la codificación de vídeo ocurren en otra pasada sin cronómetro. La prueba cubre un caso, resolución y dispositivo. El núcleo corre en el hilo de la página y espera la valla de la adquisición anterior antes de producir la siguiente. La medida llega hasta la entrega al canvas y la finalización del trabajo en el contexto WebGL. La latencia del monitor físico y la composición de las superposiciones React quedan fuera de la medida.

## Reproducción

Con las dependencias del proyecto instaladas, se necesitan Node, un módulo Playwright compatible, Chrome con aceleración física y los ejecutables `ffmpeg` y `ffprobe` en el PATH. Desde la raíz del repositorio en macOS se puede ejecutar el siguiente comando.

```sh
PLAYWRIGHT_MODULE=/ruta/a/node_modules/playwright-core \
CHROMIUM_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
EKO_BENCH_OUT=/ruta/a/resultados \
EKO_BENCH_RAW=/ruta/a/cuadros \
node scripts/benchmarkBModeWebgl2.mjs
```

`EKO_BENCH_ROOT` permite repetir el procedimiento sobre otra revisión local que ya tenga instaladas las dependencias del proyecto. La línea basal corresponde a `767eb13`. La opción `--capture-only` exporta imágenes y máscaras y `--timing-only` ejecuta exclusivamente las pasadas de tiempo. `EKO_BENCH_RATES=24,30` selecciona las cadencias de pared. El servidor se enlaza a 127.0.0.1. Si se omite `EKO_BENCH_RAW`, el arnés usa un directorio temporal para los píxeles sin compresión y lo limpia al terminar.

## Resultados en Apple M5 Max

Se completaron 312 cuadros por formador y cadencia, en dos pasadas de 156. Los tiempos corresponden a la imagen entregada al canvas con finalización GPU confirmada. El recuento de entregas tardías utiliza la cadencia de pared de cada fila.

| Entregas programadas | Formador | Basal p50 / p95, ms | Paso 2 p50 / p95, ms | Paso 2 FPS medios | Paso 2 FPS p05 / p50 / p95 | Entregas tardías, paso 2 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 24 Hz | Red | 6,5 / 9,3 | 6,5 / 11,0 | 24,0 | 21,4 / 24,0 / 27,0 | 0 / 312 |
| 24 Hz | COLE | 8,2 / 11,4 | 8,5 / 11,6 | 24,0 | 21,9 / 23,9 / 26,7 | 0 / 312 |
| 30 Hz | Red | 8,0 / 12,7 | 6,3 / 9,3 | 30,0 | 26,8 / 30,0 / 33,9 | 0 / 312 |
| 30 Hz | COLE | 10,7 / 15,5 | 8,6 / 11,5 | 30,0 | 26,7 / 29,9 / 33,9 | 0 / 312 |

Al programar 30 entregas por segundo, el desglose por maniobra del candidato fue el siguiente.

| Maniobra | Formador | Cuadros | Tiempo completo p50 / p95, ms | Envío p50 / p95, ms | Cuadros que superaron 33,33 ms |
| --- | --- | ---: | ---: | ---: | ---: |
| Sonda fija, corazón latiendo | Red | 168 | 6,2 / 9,4 | 5,0 / 7,5 | 0 |
| Sonda fija, corazón latiendo | COLE | 168 | 8,5 / 11,6 | 7,1 / 10,5 | 0 |
| Sonda en inclinación, corazón latiendo | Red | 144 | 6,3 / 8,9 | 5,2 / 7,1 | 0 |
| Sonda en inclinación, corazón latiendo | COLE | 144 | 8,8 / 11,0 | 7,4 / 10,4 | 0 |

Los intervalos de finalización pueden ser algo más largos o más cortos que el intervalo programado aunque el cuadro llegue a su fecha límite. Por eso se informa la dispersión de FPS junto con los tiempos de trabajo y las entregas tardías. Se pueden consultar las distribuciones completas del candidato. [Resumen a 24 Hz](despues/timing-summary.json) · [Resumen a 30 Hz](despues/timing-30hz-summary.json).
