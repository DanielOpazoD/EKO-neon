# Paso 2 · Imagen 2D y elección del formador

**Red continúa como formador por defecto.** COLE queda disponible en el panel de desarrollador. Al cambiar sólo el formador, el p95 del desplazamiento local estimado entre perfiles de borde fue de 2,5 px en PLAX y alcanzó el límite de búsqueda de 3,0 px en el barrido apical. Parte de esa diferencia puede proceder del propio patrón de speckle. En la versión basal y en la ajustada, pasar de red a COLE aumenta el cáliper de raíz aórtica entre 0,4 y 1,8 mm en seis de los diez casos. El cambio mayor aparece en taponamiento pericárdico. Los otros seis diámetros PLAX coincidieron en longitud entre formadores. Promoverlo alteraría la referencia de medición que se pidió conservar. COLE sí reprodujo mejor el ancho lateral del reflector puntual a 60 mm en el paso 1 (2,354 mm frente a 2,406 mm en PyMUST remuestreado y 1,914 mm en red). [Bordes WebGL2](webgl2/bordes.json) · [Contraste acústico del paso 1](../paso-1/RESULTADOS.md)

## Qué cambia en la imagen

La amplitud de los ecos del tejido valvular y fibroso varía en coordenadas del propio tejido. Una valva puede reflejar con distinta intensidad a lo largo de su superficie mientras late. Se reutiliza el campo espacial del miocardio para modular su reflexión. Ambos cambios se aplican antes de formar la imagen en CPU y GPU. Se preservó la respuesta acústica de la pared de raíz aórtica que usa el cáliper PLAX. Un primer ensayo que también modificaba esa pared alteró dos diámetros publicados, en 1,0 y 1,2 mm, y se descartó.

En el PLAX normal de referencia con red, 273 píxeles pertenecen a tejido valvular. Con un umbral fijado en el percentil 75 basal, el porcentaje brillante pasó de **26,74 % a 13,92 %** y la mayor región brillante continua pasó de **37 a 15 píxeles**. La amplitud RMS de la textura fina pasó de 6,34 a 6,32 unidades de gris sobre 255. En el miocardio y en el interior de la sangre, el cambio medio absoluto fue de 0,10 y 0,15 niveles. La modificación es localizada. [Captura emparejada WebGL2](PLAX-antes-despues.png) · [Cuantificación PLAX CPU](aspecto/PLAX.json)

Las dos capturas humanas armónicas PLAX de TU/e muestran una iluminación irregular de las paredes y del interior del sector. Se usó el sujeto 2 para orientar el ajuste y el sujeto 6 como referencia reservada de revisión visual. Cambian la ventana, el sujeto y el procesado respecto de EKO. La comparación orienta la apariencia. La posición del borde y las medidas se comprobaron contra la versión basal del simulador. [Procedencia, autoría y licencia de TU/e](../paso-1/referencias/TUe/procedencia.json)

## Bordes y mediciones

En CPU se compararon 30 series distintas, entre ellas los diez casos en PLAX con los dos formadores. Los **1.140 pares** de fotogramas conservaron exactamente máscaras de estructuras y segmentos, escala, orientación, pose y fase. Los **140 cálipers PLAX** conservaron sus extremos y su longitud. Los contornos y volúmenes Simpson biplanos y la FEVI fueron idénticos en los dos casos probados: 62,11 % en el normal y 23,79 % en disfunción sistólica. La planimetría geométrica del orificio aórtico en estenosis severa siguió en 0,9811 cm². [Mediciones por caso](mediciones/RESULTADOS.md) · [Protocolo y reproducción](mediciones/PROTOCOLO.md)

En CPU, 14.920 de 15.153 perfiles de borde visible tuvieron su mejor coincidencia a 0 px. El p95 en todas las series fue 0 px, a resolución de medio píxel. Tres perfiles alcanzaron el límite de búsqueda de 3 px. Esto cuantifica la variación de brillo local que puede ver quien trace a mano. [Resultados por vista](mediciones/resultados.json) · [Panel de diez casos](mediciones/plax-diez-casos.json)

En WebGL2 físico se cotejaron el PLAX y los 156 fotogramas apicales por formador. Sus máscaras cartesianas fueron idénticas antes y después. El p95 del desplazamiento visible fue 0 px en ambas vistas y ambos formadores. En red, dos de los 2.737 perfiles apicales tuvieron su mejor coincidencia a 2 px. En COLE, el máximo fue de 1 px. Estos resultados distinguen la identidad exacta de la anatomía y los cálipers de las diferencias locales de aspecto. La suite independiente de paridad CPU/Metal pasó sus 202 comprobaciones en ambas revisiones. [Perfiles y distribuciones](webgl2/bordes.json) · [Paridad CPU/Metal](paridad-metal.txt)

## Cine WebGL2

Se usó Chrome en un Apple M5 Max con ANGLE/Metal y la rasterización por software deshabilitada. Se verificaron por fotograma el backend, la consola y la presentación GPU. Las dos variantes adquirieron el mismo caso normal, anatomía analítica, semilla 101, calidad alta, sector de 80°, profundidad 16 cm, armónica a 2,5 MHz y salida 480 × 400. El barrido se inicia en A4C, inclina la sonda hasta +8°, explora +15° y vuelve a +8°. Las imágenes se capturaron en pasadas independientes del cronometraje. [Cine sincronizado](cine-red-COLE-webgl2.mp4) · [Método y tiempos brutos](webgl2/README.md)

Se cronometraron 1.248 fotogramas del ajuste final en orden red–COLE–COLE–red a cada cadencia. Cada pasada tuvo 24 cuadros de calentamiento. Se midió desde la entrega del control al simulador hasta la transferencia de la imagen y la confirmación de finalización del trabajo en el contexto WebGL2. El intervalo entre finalizaciones da los FPS de la tabla. La pantalla física y el recorrido electrónico de una sonda no forman parte del ensayo.

| Cadencia solicitada | Formador | Tiempo por cuadro p50 / p95 | FPS entre finalizaciones p05 / p50 / p95 | Plazos incumplidos |
|---|---|---:|---:|---:|
| 24 Hz | Red | 6,5 / 11,0 ms | 21,41 / 23,98 / 27,03 | 0 de 312 |
| 24 Hz | COLE | 8,5 / 11,6 ms | 21,88 / 23,92 / 26,74 | 0 de 312 |
| 30 Hz | Red | 6,3 / 9,3 ms | 26,81 / 30,03 / 33,90 | 0 de 312 |
| 30 Hz | COLE | 8,6 / 11,5 ms | 26,74 / 29,94 / 33,90 | 0 de 312 |

Ambos formadores cumplieron el presupuesto de 33,3 ms por cuadro en este equipo. Los intervalos individuales pueden ser superiores o inferiores a la cadencia solicitada por la variación del tiempo de render y del temporizador. [Datos a 24 Hz](webgl2/despues/timing-summary.json) · [Datos a 30 Hz](webgl2/despues/timing-30hz-summary.json)

La autocorrelación del speckle miocárdico se midió a un fotograma de distancia (41,7 ms). Se calcularon correlaciones de textura fina después de retirar la variación lenta de intensidad. Por pareja entraron medianas de 4.898 píxeles con sonda fija y 5.441 en movimiento. Los resultados corresponden al cine presentado con sus ajustes de persistencia.

| Correlación mediana | Red | COLE |
|---|---:|---:|
| Sonda fija, píxel de pantalla | 0,488 | 0,433 |
| Sonda fija, siguiendo la pared por su etiqueta | 0,458 | 0,448 |
| Durante el tilt, píxel de pantalla | 0,439 | 0,427 |
| Durante el tilt, siguiendo la pared por su etiqueta | 0,256 | 0,249 |

Las 83 parejas con sonda fija y las 72 con inclinación incluyen movimiento cardíaco. La aproximación geométrica al seguir la pared tiene incertidumbre y la inclinación cambia el tejido atravesado. Ninguna de estas cifras establece cuál es la correlación clínicamente ideal. En este barrido COLE tampoco aportó una ganancia de coherencia temporal que compensara el cambio de bordes. [Correlaciones por pareja](webgl2/speckle-despues.json) · [Repetición y definición de las métricas](REPRODUCCION.md)

## Paquete de terreno

Se verificó el ZIP después de extraerlo y abrirlo con su lanzador de macOS. En un perfil nuevo, con el proxy exterior bloqueado, el simulador arrancó en red, recargó y mostró fotogramas con anatomía analítica y Rodero, tanto en red como en COLE. Los cuatro recorridos presentaron imágenes con la GPU Metal. Se cambió al caso de estenosis aórtica y a Doppler color. Se cargaron 15 recursos locales, con cero peticiones externas de la aplicación y cero recursos ausentes. La suite de desarrollo pasó 515 pruebas. Las salidas del fantoma y de la función de dispersión puntual coincidieron exactamente con el paso 1 y pasaron las 14 configuraciones de regresión Doppler. [Verificación del ZIP](offline-metal.json)
