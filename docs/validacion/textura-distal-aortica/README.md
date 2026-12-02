# Textura distal del chorro de insuficiencia aórtica

En Rodero, a los 707 ms, el color del chorro se concentraba en una franja estrecha rodeada de azul. La referencia elegida fue el panel izquierdo de la comparación histórica en PLAX con el eje del chorro en el plano. Se recuperó ese cuadro de la revisión `563aad4`. La versión con la cola azul corresponde a `f3a6025`. [Referencia y resultado a la ampliación original](referencia-actual-707.png) · [Tres versiones sincronizadas en Rodero](mosaico-rodero.mp4) · [Anatomía analítica](mosaico-analitica.mp4) · [Sector completo](sector.mp4).

| Rodero centrado a 707 ms | Referencia elegida | Cola azul | Corrección |
| --- | ---: | ---: | ---: |
| Píxeles del mosaico / píxeles con color distal | 1966 / 2326 | 388 / 2048 | 1530 / 2196 |
| Fracción cian, verde o cálida | 84,5 % | 18,9 % | 69,7 % |
| Velocidad junto al orificio | 2,32 m/s | 2,32 m/s | 2,32 m/s |

La muestra de recepción puede contener sangre rápida del chorro y sangre más lenta que se incorpora desde el VI. La anchura espectral del color incorpora una parte de la varianza de esa mezcla. Para dos poblaciones de velocidades 0 y U, con velocidad media local v, la varianza es v(U−v). El modelo usa la velocidad central de la sección para U, reduce la contribución junto al cuello y cuando domina otro flujo, y proyecta la dispersión sobre el haz. La relación entre la dispersión transversal y la longitudinal se aproxima a 0,8. El paquete de ocho pulsos produce el color con la paleta, persistencia y umbral habituales. El flujo medio conserva el perfil de la corrección anterior. La integral de la velocidad axial al cuadrado a 4 cm se mantuvo entre el 99,1 y el 99,3 % del valor a 0,2 cm en los cuatro ensayos de sección libre.

Se registraron los mismos latidos con la misma sonda, sector, fase y ajustes. El caso ilustrado usa 18 cm de profundidad, 2,5 MHz, ganancia de color 0 dB, Nyquist ±0,68 m/s y persistencia 0,35. La señal del chorro se aisló con una segunda adquisición simultánea que silencia esa fuente. La región distal se definió en el modelo 3D a 2,5–5,2 cm del orificio, dentro de 1,65 cm del eje. Se exigió una diferencia máxima por canal de al menos 22 niveles frente al control y una diferencia entre canales de al menos 65 niveles. Entre esos píxeles, se contó el mosaico donde R>B o G≥0,55B. Es un descriptor de la imagen. Con umbrales de 80 y 95 niveles, el valor actual del cuadro a 707 ms fue 70,2 % y 70,8 %. [Datos con tres umbrales](eje-textura.csv) · [Comparación con la referencia elegida](historico-textura.csv).

En el PLAX de consola se emparejaron 2.208 cuadros en diez casos, dos anatomías y cuatro posiciones. Los 1.976 cuadros de los otros nueve casos y los 2.208 controles con la fuente aórtica silenciada coincidieron píxel a píxel. En el plano dirigido al eje hubo 144 adquisiciones por versión. Al sumar los cuadros con flujo en el centro y el regreso de Rodero, la fracción de mosaico fue 83 %, 23 % y 74 %. La mayor diferencia frente a la referencia se observó en la anatomía analítica a −4°, con 89 % actual frente a 62 % histórico. El color depende del plano y la referencia del usuario corresponde al plano central. [Diez casos por posición](plax-casos.csv) · [PLAX habitual cuadro a cuadro](plax-textura.csv) · [Eje del chorro](eje-casos.csv).

Las 92 comparaciones CW de la insuficiencia aórtica severa en A5C y A3C conservaron las lecturas y los rechazos. En A3C de Rodero la Vmáx fue 3,03–3,04 m/s y el tiempo de hemipresión 137–148 ms. En A5C de Rodero el equipo rechazó la señal. En un Apple M5 Max, el p50/p95 de tiempo total por cuadro pasó de 15,55/26,73 ms a 16,10/27,57 ms, con 96 muestras por versión en tandas alternadas y GPU sincronizada. [Mediciones CW emparejadas](cw.csv) · [Tiempos por cuadro](rendimiento.csv).

En el video 1 de CASE se ve una insuficiencia aórtica con raíz dilatada. En PLAX, a los 3,04 s hay una región azul con islas de celeste. A los 3,10 s aparecen más tonos cálidos y turquesa. La referencia clínica usa otra anatomía, equipo, ganancia (−5 dB) y escala (±0,61 m/s). La comparación describe la distribución y su cambio durante el latido. [Video clínico original](https://pmc-oa-opendata.s3.amazonaws.com/PMC9120853.1/mmc1.mp4#t=3) · [Artículo de CASE](https://pmc.ncbi.nlm.nih.gov/articles/PMC9120853/).

## Reproducción

Con Chromium WebGL2/Metal y Vite ejecutándose para cada revisión, usar el mismo capturador de esta revisión. Se requieren Playwright, FFmpeg, Python, NumPy, Pillow y SciPy. Definir `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` si están instalados fuera del proyecto. Cambiar la URL del servidor y el directorio de salida por los de cada revisión. En el capturador, el identificador de caso vacío selecciona los diez casos.

```sh
export EKO_COLOR_TEXTURE=1
node scripts/replayColorJet.mjs http://127.0.0.1:3000 build/actual-casos '' analytic,rodero 0.35 plax standard signal-canonical fixed
node scripts/replayColorJet.mjs http://127.0.0.1:3000 build/actual-eje aortic-regurgitation-severe analytic,rodero 0.35 plax standard signal-axis wide
python3 scripts/compareDistalColorTexture.py build/antes-casos build/actual-casos build/informe --vista plax
python3 scripts/compareDistalColorTexture.py build/antes-eje build/actual-eje build/informe --vista eje
python3 scripts/compareDistalColorTexture.py build/referencia-eje build/actual-eje build/informe --vista historico
study=aortic-regurgitation-severe/rodero/plax
python3 scripts/renderColorFraming.py "build/antes-eje/$study" "build/actual-eje/$study" build/informe/mosaico-rodero.mp4 --detail --still-ms 707 --reference "build/referencia-eje/$study"
EKO_JET_MOMENTUM_REPORT=1 node --import tsx --test src/simulator/doppler/flow-primitives/aorticJetMomentum.test.ts src/simulator/doppler/color/kasaiEstimator.test.ts
```

El informe HTML y sus archivos multimedia se pueden copiar a `dist/textura-aortica/` después de compilar y antes de empaquetar. [Abrir el informe](index.html).

La revisión del contorno retoma el mismo latido y sigue los dos bordes desde la válvula hasta el VI. [Cine y mediciones de la apertura](../contorno-reflujo-aortico/README.md).
