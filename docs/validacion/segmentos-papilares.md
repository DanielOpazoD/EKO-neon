# Segmentos del VI en el eje corto papilar

En **Vistas → Más vistas → PSAX PM**, activa **Segmentos VI**. El corte medio de referencia muestra seis paredes, cada una con el mismo número en los modelos de 16 y 17 segmentos. La paleta de EKO identifica la pared. El engrosamiento y el desplazamiento se valoran al reproducir el cine. [ASE/EACVI, figura 3](https://www.asecho.org/wp-content/uploads/2016/02/2015_ChamberQuantificationREV.pdf#page=11)

| Segmento medio | Pared | Color en EKO |
| --- | --- | --- |
| 7 | Anterior | Azul |
| 8 | Anteroseptal | Turquesa |
| 9 | Inferoseptal | Verde |
| 10 | Inferior | Ocre |
| 11 | Inferolateral | Coral |
| 12 | Anterolateral | Violeta |

## Qué ocurría en el infarto inferior

Con la versión anterior, el giro desde PLAX cortaba la pared inferior a dos alturas. En telediástole se pintaban 4 y 10 en la pared inferior, 6 y 12 en la anterolateral, y 5 en la inferolateral. Al detener el cine también podían quedar números del fotograma anterior. En la versión corregida se leen 10, 12 y 11, respectivamente. [Imagen anterior](../../build/psax-niveles/antes/infarto-vivo.png) · [Telediástole corregida](../../build/psax-niveles/despues/infarto-TD.png) · [Telesístole corregida](../../build/psax-niveles/despues/infarto-TS.png)

EKO orienta el eje físico de la sonda hacia el tercio medio compartido por diástole y sístole. El sector PLAX mantiene su dirección hacia la raíz aórtica mediante direccionamiento lateral simulado. Al girar 90° desde el mismo punto de contacto, el sector acústico queda centrado sobre el anillo papilar. Cada píxel sigue tomando el identificador del miocardio que atraviesa el haz. Una inclinación manual hacia la base puede mostrar tejido de dos niveles. Al congelar, los rótulos se colocan sobre las paredes del fotograma seleccionado.

## Comprobación en los diez casos sintéticos

La columna de la versión anterior indica si había tejido basal en telediástole (TD) y en telesístole (TS). La última columna recoge los identificadores tanto de los rellenos como de los números de la entrega corregida, en ambas fases.

| Caso | Basales antes, TD | Basales antes, TS | Anillo medio después |
| --- | --- | --- | --- |
| Normal | Sí | Sí | 7–12 |
| Insuficiencia cardíaca con FE reducida e IM funcional | Sí | Sí | 7–12 |
| Infarto inferior e inferolateral | Sí | Sí | 7–12 |
| Estenosis aórtica severa | Sí | Sí | 7–12 |
| Miocardiopatía hipertrófica obstructiva con SAM | Sí | Sí | 7–12 |
| Prolapso mitral e IM primaria | Sí | Sí | 7–12 |
| Hipertensión pulmonar con afectación del VD | Sí | Sí | 7–12 |
| Derrame pericárdico con taponamiento | Sí | Sí | 7–12 |
| Insuficiencia aórtica severa | Sin basales | Sí | 7–12 |
| Estenosis mitral severa | Sí | Sí | 7–12 |

Se adquirió el cine de la anatomía analítica en Chromium sobre Metal con los dos motores de renderizado (atlas y WebGL2 directo) y los dos formadores de imagen (red y COLE). Se esperó a que los 96 cuadros del cine procedieran de la posición final antes de congelarlo. En las 160 observaciones congeladas (10 casos × 2 fases × 2 modelos × 2 motores × 2 formadores) se leyeron los píxeles y los números del lienzo. Hubo además 40 muestras en vivo y se señaló cada una de las seis paredes para comprobar el nombre que aparece bajo el puntero. La prueba geométrica recorrió 16 fases por caso y verificó qué niveles aparecen al inclinar manualmente la sonda en el infarto. [Antes](../../build/psax-niveles/antes/cine.json) · [Atlas con red](../../build/psax-niveles/atlas-red/cine.json) · [Atlas con COLE](../../build/psax-niveles/atlas-cole/cine.json) · [WebGL2 con red](../../build/psax-niveles/despues/cine.json) · [WebGL2 con COLE](../../build/psax-niveles/cole/cine.json)

Se midió también la extensión angular del color antes de dibujar los números y las flechas, en intervalos de 5°. En nueve casos el anillo se vio en los 360° de todas las muestras. En la insuficiencia aórtica severa, el VI dilatado tiene una porción de pared que se ve parcialmente según el fotograma. Se identificaron las seis paredes en ambas fases. [Captura del VI dilatado](../../build/psax-niveles/atlas-red/insuficiencia-aortica-TD.png)

Se comparó PLAX con la revisión anterior del repositorio, `8cc2508`. Los 760 pares de fotogramas de los diez casos coincidieron píxel a píxel en 2D, al igual que sus máscaras de estructuras y segmentos. Las 140 mediciones automáticas coincidieron en valor, posición de los cálipers y fotograma. El ZIP se abrió desde su lanzador de macOS con el tráfico externo bloqueado. [Comparación PLAX](../../build/psax-niveles/plax.json) · [Verificación sin Internet](../../build/psax-niveles/offline.json)

## Reproducción

Con el simulador de producción abierto en un puerto local, ejecuta desde la raíz del repositorio.

```sh
node --import tsx scripts/verifyPapillarySegments.mjs http://127.0.0.1:43722 build/psax-niveles/atlas-red despues red atlas
node --import tsx scripts/verifyPapillarySegments.mjs http://127.0.0.1:43722 build/psax-niveles/despues despues red
node --import tsx scripts/verifyPapillarySegments.mjs http://127.0.0.1:43722 build/psax-niveles/cole despues cole
```

El verificador acepta las rutas a Playwright Core y a Chrome mediante `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE`. La prueba de geometría se ejecuta con `node --import tsx --test src/simulator/windows/viewManeuvers.test.ts`.
