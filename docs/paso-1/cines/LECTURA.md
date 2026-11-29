# Cines apicales A4C → A5C

## Recorrido canónico entre las dos vistas

[Abrir la comparación A4C → A5C de las cuatro variantes](entre-presets/comparacion-4-variantes.mp4)

Este recorrido alcanza exactamente la pose predefinida A5C. Empieza con A4C durante 1 s, interpola los seis controles con la función de la sonda y llega a A5C a los 2,5 s. El cine continúa en esa vista hasta los 4 s. La rotación pasa de 126,75° a 164°, la inclinación de 28° a 18° y el balanceo de −19,75° a −38°. La coordenada de contacto v también cambia. Cada fotograma registra los controles aplicados y la fase del latido. La disposición de las cuatro variantes es la misma en ambos mosaicos.

| Anatomía | Red | COLE |
| --- | --- | --- |
| Analítica · fila superior | [Cine entre presets](entre-presets/analytic-lattice.mp4) | [Cine entre presets](entre-presets/analytic-cole.mp4) |
| Rodero · fila inferior | [Cine entre presets](entre-presets/rodero-lattice.mp4) | [Cine entre presets](entre-presets/rodero-cole.mp4) |

## Maniobra de inclinación aislada

El caso normal de ventana excelente parte de la pose A4C. Los cuatro cines comparten semilla 101, respiración en espiración y reloj cardíaco. El contacto, la presión, la rotación y el balanceo permanecen fijos durante el recorrido. El movimiento busca la salida aórtica mediante inclinación anterior. La pose canónica A5C de la aplicación tiene otros controles y se incluye por separado en los manifiestos.

[Abrir la comparación por inclinación aislada](comparacion-4-variantes.mp4)

| Anatomía | Red | COLE |
| --- | --- | --- |
| Analítica · fila superior | [Cine](analytic-lattice.mp4) | [Cine](analytic-cole.mp4) |
| Rodero · fila inferior | [Cine](rodero-lattice.mp4) | [Cine](rodero-cole.mp4) |

| Tiempo del cine | Inclinación respecto de A4C |
| --- | --- |
| 0–1 s | Se mantiene A4C durante un latido. |
| 1–2,5 s | Aumenta de 0° a +8°. |
| 2,5–4 s | Se mantiene en +8° para examinar el plano durante el ciclo. |
| 4–4,75 s | Se inclina hasta +15°. |
| 4,75–5,5 s | Regresa a +8°. |
| 5,5–6,5 s | Se mantiene en +8°. |

## Imagen y datos originales

Cada MP4 de inclinación contiene 156 fotogramas y cada MP4 entre presets contiene 96. Las dos series usan 24 fotogramas/s y 480 × 400 píxeles, sin ayudas superpuestas. Corresponde a una exportación offline desde el motor CPU de alta calidad. La frecuencia de reproducción fija el paso del reloj simulado. La adquisición usó 161 líneas × 320 muestras, profundidad 16 cm, sector 80°, foco 9 cm, 2,5 MHz y armónica activa.

Cada variante incluye dos PNG sin pérdidas (fotogramas 0 y 72 en la inclinación, primero y último en el recorrido canónico) y un JSON con fase, tiempo, pose inicial, identificación efectiva de anatomía y formador, controles y huellas SHA-256. Los mapas en `*-structure.u8.gz` se descomprimen como un byte por muestra en orden fotograma, línea, profundidad. El JSON indica las clases de interés. Para cuantificar intensidades en el cine completo, usar los fotogramas RGBA del motor antes de codificarlos a H.264.

Se repitió la exportación completa de ambas series en la misma máquina con FFmpeg 9.1. Los ocho MP4 individuales, dieciséis PNG, ocho máscaras comprimidas y ocho manifiestos coincidieron byte a byte entre las dos ejecuciones.

En las variantes analíticas el contador de muestras del TSVI alcanza 530 a +8°. La tabla volumétrica Rodero asigna clases a cavidad ventricular y raíz aórtica, y carece de una clase volumétrica específica para el TSVI. En este barrido, el contador de TSVI de Rodero vale cero incluso al aparecer etiquetas de raíz y válvula. La revisión visual del cine es necesaria para juzgar la identificación de las estructuras.

Las variantes Rodero derivan de la forma media de C. Rodero, M. Strocchi, M. Marciniak y colaboradores (2021), voxelizada, etiquetada y deformada por EKO. [Datos originales](https://zenodo.org/records/4593739) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Repetir la exportación

Ejecutar desde la raíz del repositorio con las dependencias de Node instaladas y FFmpeg con libx264 y ffprobe en el PATH.

```sh
node --import tsx scripts/exportCine.ts
node --import tsx scripts/exportCineComparison.ts
node --import tsx scripts/exportCine.ts --trajectory=canonical
node --import tsx scripts/exportCineComparison.ts --out docs/paso-1/cines/entre-presets
```

Ambos comandos admiten `--out DIRECTORIO`. El primero admite `--variant analytic-lattice`, `analytic-cole`, `rodero-lattice` o `rodero-cole`. También se pueden indicar los ejecutables con las variables `FFMPEG` y `FFPROBE`. El exportador espera la carga de los recursos, comprueba cada fotograma y verifica cada MP4 con ffprobe. El comparador comprueba las cuatro huellas de archivo y que coincidan trayectoria, tiempos, fases y ajustes. Los PNG y el hash RGBA permiten comparaciones independientes del codificador.
