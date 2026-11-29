# Ajustes del Doppler PW del TSVI y CW de la estenosis aórtica severa

La ventana del PW del TSVI ahora muestra sangre a velocidades intermedias y un fondo poseyectivo más próximo al de las tiras clínicas. En el caso de estenosis aórtica severa, el máximo CW llega al **31,9 %** de la eyección trazada, frente al **46,8 %** de la versión anterior y al **29,5 %** de mediana en EchoXFlow. Las once tomas emparejadas conservaron exactamente los ejes de velocidad y tiempo, el cursor, la profundidad y los ajustes de la consola.

![PW del TSVI y CW aórtico antes y después, junto a los registros de EchoXFlow](antes-despues-echoxflow.png)

En las dos columnas de EKO, el blanco corresponde al mismo valor digital. El blanco clínico se ajustó por tira para visualizar su señal. La referencia clínica ilustrada se eligió exclusivamente por su cercanía a la mediana clínica de Vmáx y es la misma del paso 4. Los resultados numéricos usan las matrices nativas. [Figura a resolución completa](antes-despues-echoxflow.png) · [Tiras y envolventes de la versión ajustada](comparacion/espectros-y-envolventes.png)

| Medida de la toma principal | Antes | Después | EchoXFlow, mediana [P25–P75] |
|---|---:|---:|---:|
| PW · relleno interior relativo al borde | 0,089 | **0,446** | 0,433 [0,415–0,484] |
| PW · fondo poseyectivo relativo al borde | 0,094 | **0,236** | 0,249 [0,140–0,393] |
| PW · Vmáx (m/s) | 0,9792 | 0,9790 | 0,9239 [0,8323–1,0712] |
| PW · VTI (cm) | 17,96 | 17,94 | 19,64 [16,65–22,42] |
| CW · tiempo al pico (% de la eyección trazada) | 46,8 | **31,9** | 29,5 [26,3–33,5] |
| CW · Vmáx (m/s) | 4,172 | 4,141 | 4,711 [4,494–5,053] |
| CW · VTI (cm) | 90,80 | 90,71 | 109,80 [101,30–120,65] |
| CW · gradiente medio (mmHg) | 42,61 | 42,65 | 57,17 [48,17–66,65] |

El brillo relativo es el cociente entre los percentiles 95 de la región y de la banda del borde en la misma tira. El relleno del PW se acercó a la mediana individual de los 13 exámenes y el fondo a la de ocho. En CW, la posición del pico quedó más cerca en seis de los ocho exámenes. En toda la envolvente CW normalizada, la mediana de la raíz del error cuadrático medio por examen bajó de 0,119 a 0,066. [Auditoría por toma y por medida](auditoria.json) · [Mediciones por traza](comparacion/mediciones.csv)

## Cambios en el simulador

**PW.** Cuando un punto de la muestra pulsada contiene sangre del TSVI, el sintetizador asigna el 8 % de su potencia en flujo a un dispersor periférico más lento. El núcleo y la periferia pasan por el mismo paquete I/Q, el aliasing y el filtro de pared. Además, la potencia recibida desde el TSVI modula una contribución difusa que responde a la ganancia y al rechazo. Al retirar la puerta del tracto, su contribución disminuye con la porción del volumen que lo intercepta.

**CW.** El caso de estenosis severa especifica un máximo de caudal aórtico al 26 % de la eyección del modelo. Se modificó la duración relativa del ascenso y el descenso del caudal y se normalizó su integral al volumen sistólico. El espectro y el autotrazado calculan sus propios máximos. Con el rayo basal fijo, el trazado alcanza el máximo al 31,9 %. En una medida independiente del autotrazado, el centro temporal del brillo de los píxeles de alta velocidad se adelantó del 47,9 % al 33,2 %. El gradiente medio siguió por encima de 40 mmHg. Los demás casos conservan su configuración de eyección.

## Adquisición y alcance

- Se repitió la revisión basal `1ec2271` en Chrome/Metal. Sus once PNG, los once manifiestos y el índice coincidieron byte por byte con los guardados en el paso 4. La versión ajustada también reprodujo sus 23 archivos en una segunda ejecución. La imagen 2D se generó con WebGL2 en un Apple M5 Max y la tira espectral con el motor de producción de la consola en CPU. [Tomas y barridos de inclinación](eko/series.json)
- La comparación principal repite cada posición de la sonda, el rayo y la profundidad del paso 4. El eje PW abarca de −1,196 a +0,696 m/s y el CW de −7,5 a +4,5 m/s, con 6,25 ms por columna. Se cotejaron las coordenadas de todas las filas y columnas, el PRF, el Nyquist, la línea de base, la ganancia y el filtro. [Protocolo original](../eko/README.md) · [Verificación del emparejamiento](auditoria.json)
- Al volver a colocar el cursor con la guía automática en la EA severa, el rayo central se desplazó 0,24° y el punto de referencia 0,52 mm. Esa adquisición también alcanzó el máximo al 31,9 %. En cinco latidos consecutivos de la toma guiada, la mediana pasó del 46,8 % al 31,3 %. Cada manifiesto de la comparación principal registra tanto el cursor aplicado como la nueva sugerencia. [Cinco latidos guiados](cw-cinco-latidos.json)
- Tres controles externos a los objetivos del ajuste dieron imágenes y resultados idénticos byte por byte entre versiones: PW mitral del caso normal, CW aórtico normal y CW en la miocardiopatía hipertrófica obstructiva. Se comprobaron E y A con la herramienta diastólica de la consola. [Controles y huellas](controles.json)

La repetición con el lector oficial de EchoXFlow recuperó las 23 matrices nativas y las 43 polilíneas originales. Las diferencias máximas de Vmáx, VTI y duración respecto al CSV fueron cero. [Control independiente del lector](lector-echoxflow.json)

La referencia incluye 28 anotaciones PW del TSVI de 13 exámenes hospitalarios y 15 anotaciones CW de 8 exámenes seleccionados por velocidad aórtica elevada. Cada examen aporta el mismo peso. La normalidad individual de los PW y el diagnóstico valvular de cada CW carecen de adjudicación independiente. **Esta repetición mide concordancia tras el ajuste con la misma muestra que lo orientó.** El fondo poseyectivo del CW sigue más oscuro que el de la referencia (0,068 frente a 0,320). [Selección y licencia de EchoXFlow](../echoxflow/README.md) · [Publicación del conjunto](https://arxiv.org/abs/2605.05447)

## Desde la consola

El paquete de uso en terreno está en `build/EKO-OPENAI-offline-macOS.zip`. Después de descomprimirlo y abrir **Iniciar-EKO.command**, selecciona el caso normal, entra en **Medir** y pulsa **VTI TSVI**. Para CW, selecciona **Estenosis aórtica severa con flujo conservado** y pulsa **VTI / Vmáx VAo**. La automedición espera a que concluya el movimiento de la sonda y haya cuadros adquiridos de A5C con la salida alineada. Se comprobó cada botón en el ZIP de producción desde su lanzador, con la red externa bloqueada. La consola toma un latido de la exploración en curso, lo que explica pequeñas diferencias respecto del ensayo de cursor y semilla fijos. El paquete pasó las 523 pruebas del repositorio, las calibraciones y la compilación. [Resultados de la comprobación offline](paquete-offline.json)

La versión para lectura ciega con estos ajustes está en `build/paso-4/ajustes/lectura/EKO-lectura-interactiva-macOS.zip`. Tiene su propia clave de coordinación en la misma carpeta del Mac, fuera del ZIP de lectores. El paquete preparado en la primera comparación corresponde a la línea basal.

## Reproducir

Desde la raíz de EKO-OPENAI, con los extractos del ZIP local en `build/paso4-externo/extraido/` y las dependencias del paso 4 instaladas:

```sh
node scripts/captureStep4Doppler.mjs --replay-cursors docs/paso-4/eko --out build/ajustes-verificacion/eko
python3 scripts/compareStep4Doppler.py \
  --eko build/ajustes-verificacion/eko --echo-index build/paso4-externo/extraido/index.json \
  --out build/ajustes-verificacion/comparacion
python3 scripts/auditStep4Adjustment.py \
  --antes docs/paso-4 --despues build/ajustes-verificacion \
  --echo-index build/paso4-externo/extraido/index.json --out build/ajustes-verificacion
```

Para repetir las tomas guiadas, omite `--replay-cursors`. Para los tres controles, ejecuta `node scripts/captureStep4Doppler.mjs --controls --out build/controles-doppler`. El exportador de Chrome acepta `CHROMIUM_EXECUTABLE` y `PLAYWRIGHT_MODULE`. [Datos sin conexión y dependencias](../REPRODUCIR.md) · [Método estadístico](../comparacion/METODO.md)

Las figuras con datos de EchoXFlow se distribuyen bajo CC BY-NC-SA 4.0. Los recortes, las trazas superpuestas y las estadísticas derivan del conjunto de Stenhede, Sulkowska, Orstad, Schirmer y Ranjbar (2026). [Atribución y términos](../echoxflow/README.md)
