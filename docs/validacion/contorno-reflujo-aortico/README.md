# El contorno del chorro de insuficiencia aórtica

En la diástole de Rodero, el chorro tenía un tramo casi paralelo después de la vena contracta y se abría de golpe dentro del VI. La referencia elegida fue el panel izquierdo de la adquisición de `563aad4`, a los 707 ms. El comparador muestra esa versión, la que estaba publicada en `c603773` y el resultado en el mismo latido. [Tres cines sincronizados de Rodero](contorno-rodero.mp4) · [Anatomía analítica](contorno-analytic.mp4) · [Cuadro a la ampliación original](referencia-actual-707.png) · [Informe](index.html).

| Rodero centrado | Referencia elegida | Antes del ajuste | Corrección |
| --- | ---: | ---: | ---: |
| Apertura proximal a 707 ms | 28,0° | 15,0° | 22,4° |
| Apertura distal a 707 ms | 28,2° | 45,6° | 31,0° |
| Ancho a 2 y 2,5 cm a 523 ms | 1,68 → 1,86 cm | 0,99 → 1,96 cm | 1,52 → 1,74 cm |
| Mosaico entre los píxeles de color distales a 707 ms | 84,5 % | 69,7 % | 71,6 % |

## Causa y medición

Antes, el núcleo de velocidad conservaba su radio hasta iniciarse la mezcla con un perfil gaussiano que ya era ancho. En la prueba que sólo adelantaba la dispersión del color, a los 523 ms se conservó el salto de 0,99 a 1,96 cm. El campo 3D corregido empieza a ensanchar la capa periférica al salir del cuello y mantiene el núcleo rápido. La transformación radial multiplica la velocidad al cuadrado por el cociente entre las áreas de los anillos original y expandido. El flujo incorporado conserva primero parte del perfil de salida y se aproxima gradualmente al gaussiano. La dispersión de velocidades disminuye hacia la periferia diluida. El calculador de color usa el mismo campo de velocidades que el Doppler espectral.

En secciones libres de 6 × 6 cm, el radio cuadrático medio del flujo de cantidad de movimiento aumentó de 0,220 a 0,231 cm entre 0,2 y 1,5 cm del orificio. El modelo anterior daba 0,220 cm en ambas secciones. La integral de la velocidad axial al cuadrado a 4 cm alcanzó entre el 99 y el 100 % de la del cuello en ambas fases y anatomías. Las velocidades centrales medidas en la vena contracta en las fases 0,55 y 0,80 fueron 3,76 y 2,55 m/s, respectivamente.

Los dos bordes se extrajeron de las imágenes originales de 500 × 400 píxeles. Se exigió diferencia de al menos 22 niveles respecto de una adquisición simultánea con la fuente silenciada y 65 niveles de diferencia entre canales. En bandas de 2,6 mm perpendiculares al eje proyectado, los percentiles 2 y 98 acotan la señal. Se descartaron bandas con menos de nueve píxeles o con un percentil a un píxel del límite de la ventana de análisis. Se ajustó cada borde por separado a 0,5–2 cm y a 2–4 cm. Los ángulos son descriptores de esta proyección. A los 707 ms, el cambio de apertura fue 8,6° después y 30,6° antes. Al repetir el cálculo con umbrales de 50 y 80, fue 6,0° y 9,0° después y 31,0° y 44,0° antes. [Bordes por sección](contornos.csv) · [Aperturas por cuadro](contornos-angulos.csv).

## Latidos, inclinación y Doppler continuo

Se adquirieron dos latidos por posición en WebGL2 físico. El reloj, la sonda, la profundidad de 18 cm, la frecuencia de 2,5 MHz, el Nyquist de ±0,68 m/s, la ganancia de 0 dB y la persistencia de 0,35 coinciden en la vista dirigida. En Rodero la discrepancia mediana del cambio de apertura con la referencia pasó de 31,1° a 2,5° en el centro y de 36,9° a 5,4° al volver. La peor discrepancia media residual de los bordes fue de 1,47 mm en Rodero a −4°, frente a 2,11 mm antes, sobre 60 secciones comparables. A ±4° el color visible permitió medir secciones parciales. La zona azul de la punta sigue siendo más extensa que en la referencia elegida. [Sector completo de Rodero](sector.mp4) · [Píxeles del mosaico por cuadro](eje-textura.csv).

Se compararon 2.208 adquisiciones en PLAX convencional y 144 adicionales en el eje del chorro. Los 1.976 cuadros de los otros nueve casos y los 2.208 controles con la fuente silenciada coincidieron píxel por píxel. [Diez casos, dos anatomías y cuatro posiciones](plax-casos.csv) · [Vista dirigida](eje-casos.csv).

El control espectral repitió 92 observaciones con idénticas posiciones, escalas y líneas de base. En analítica, la A5C siguió dando PHT y la A3C mostró un pico con descenso incompleto. En Rodero, la A5C siguió rechazando la señal y la A3C conservó el pico y el PHT. En el cuadro 129 de A3C analítica, el detector anterior marcaba 3,32 m/s sobre el nuevo campo. El lector que exige un clic bilateral con la línea de base desplazada marcó 3,78 m/s sobre las mismas muestras. A umbrales de potencia 0,25, 0,35 y 0,45, el borde obtenido independientemente con una mediana espacial de tres por tres alcanzó 3,78, 3,76 y 3,61 m/s. La proyección máxima de la fuente en ese latido fue 3,80 m/s. [Tira y calibradores](cresta-cw.png) · [Potencia y velocidad proyectada](cresta-cw.csv) · [Lecturas pareadas de la consola](cw.csv).

En las ventanas A5C y A3C de los nueve casos sin insuficiencia aórtica, la consola rechazó las 828 lecturas de control. [Controles por caso y anatomía](cw-controles.csv).

En el vídeo humano se aprecia la variación del contorno y del mosaico durante la diástole. Corresponde a otro paciente y a otro equipo. El ángulo de apertura de la tabla describe el plano elegido del simulador. Se prepararon secuencias ciegas con clave separada. Ambos lectores externos alcanzaron su límite de uso. [Cine clínico original](https://pmc-oa-opendata.s3.amazonaws.com/PMC9120853.1/mmc1.mp4#t=3) · [Caso publicado en CASE](https://pmc.ncbi.nlm.nih.gov/articles/PMC9120853/) · [Guía de la British Society of Echocardiography](https://link.springer.com/article/10.1186/s44156-024-00067-8).

## Repetir la comparación

Usar el capturador de esta revisión con Vite en una copia de cada versión, Chromium con WebGL2 físico, Playwright, Python 3.10 o superior, NumPy, SciPy, Pillow y FFmpeg. Definir `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` para el entorno. Ejecutar las dos primeras adquisiciones por separado para cada revisión. Los nombres de salida del ejemplo corresponden a la actual.

```sh
export EKO_COLOR_TEXTURE=1
node scripts/replayColorJet.mjs http://127.0.0.1:3000 build/actual-eje aortic-regurgitation-severe analytic,rodero 0.35 plax standard signal-axis wide
node scripts/replayColorJet.mjs http://127.0.0.1:3000 build/actual-casos '' analytic,rodero 0.35 plax standard signal-canonical fixed
python3 scripts/compareRegurgitantContours.py build/referencia-eje build/antes-eje build/actual-eje build/informe/contornos.csv --verificar
python3 scripts/compareDistalColorTexture.py build/antes-casos build/actual-casos build/informe --vista plax
study=aortic-regurgitation-severe/rodero/plax
python3 scripts/renderColorFraming.py "build/antes-eje/$study" "build/actual-eje/$study" build/informe/contorno-rodero.mp4 --detail --still-ms 707 --reference "build/referencia-eje/$study" --before-label 'Antes del ajuste'
EKO_JET_MOMENTUM_REPORT=1 node --import tsx --test src/simulator/doppler/flow-primitives/aorticJetMomentum.test.ts src/simulator/core/strip/aorticPht.test.ts
```

La verificación comprueba la cobertura de los ajustes, la apertura de ambas regiones en el cuadro señalado, la evolución durante el cine y la conservación del mosaico. Son límites de regresión de esta adquisición y referencia. Para incluir el informe en el paquete, copiar el directorio del informe en `dist/contorno-aortico/` después de compilar y antes de empaquetar.
