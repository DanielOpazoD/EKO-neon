# Validación en cine WebGL2 del paso 3

## Adquisición

Chrome headless ejecuta el motor de producción en WebGL2 sobre el dispositivo Metal de macOS. La captura se hace tras presentar el bitmap real al canvas. Cada fotograma exige backend WebGL2, shader de red, consola y presentación GPU activas y ausencia de pérdida del contexto. Se fijan anatomía analítica, calidad alta, sector de 80°, profundidad de 16 cm, armónica a 2,5 MHz y los ajustes de consola del paso 2. La malla tiene 161 líneas × 320 muestras. La salida en gris es de 480 × 400 a 24 fotogramas/s. Cada cine arranca con el reloj y la semilla del caso. Son reproducciones manuales programadas de los controles que usa la consola.

Junto a cada MP4 sin superposiciones se guardan el manifiesto JSON y la máscara polar `.labels.gz` para cada fotograma, en orden `uint8[fotograma,línea,muestra]`. Los SHA-256 de la serie de grises sin pérdida y de las máscaras sin comprimir figuran en cada manifiesto. El JSON incluye control, base del haz, fase, recuentos de etiquetas y reconocimiento por fotograma. Los cines H.264 son copias de lectura.

## Maniobras

Desde cada preset de partida se aplica un único control real mediante `nudgedControl`. Los seis diales de sonda se comprueban en cada fotograma, entre ellos la posición de contacto y la presión. Los giros constan de 30 cuadros iniciales, una rampa de un segundo y al menos 30 cuadros de permanencia al llegar. El tilt apical incluye dos mesetas en la misma dirección, con un total de 120 cuadros: entrada anatómica en A5C a +4,25° durante un segundo y continuación al plano más anterior para alinear el tracto de salida. Antes y después se usa el mismo incremento por caso. La versión basal parte de su propio preset para mostrar la maniobra que ofrecía la versión anterior.

La evaluación toma la mediana de las muestras polares de cada estructura en las dos mesetas, incluyendo distintos instantes del ciclo. Estos criterios operativos facilitan revisar el cine y sus excepciones. Sus unidades son muestras ocupadas en la malla de EKO.

| Destino | Firma del corte usada para la revisión |
|---|---|
| A5C | En la primera meseta, las cuatro cavidades ocupan al menos 100 muestras cada una. TSVI con al menos 30 y aumento de al menos 20 respecto a la meseta A4C. Al menos 30 muestras de raíz y válvula aórtica juntas. Al final de la continuación se comprueba que persisten TSVI y tracto aórtico. |
| A2C | VI y AI con al menos 100 muestras cada uno. La suma de cavidades derechas cae por debajo del 15 % del valor en A4C. Paredes anterior e inferior con al menos 30 muestras cada una. |
| PSAX papilar | VI con al menos 100 muestras, papilares con 20 y relación de ejes menor/mayor del VI de al menos 0,60. La AI se reduce a menos de la mitad de la inicial. |

Los ejes del VI se estiman mediante covarianza de las coordenadas de sus muestras, ponderadas por su área polar, y constituyen una medida de elongación. También se registra la coincidencia o desviación respecto del preset de destino y el plano que sugiere el reconocedor. Deben consultarse las imágenes cuando el corte es limítrofe.

## Anatomía a igual plano y fase

Se adquiere 1,5 s por vista, con controles que se guardaron en la revisión 672cc6c y se vuelven a aplicar en la candidata. Para comparar se exigen idénticas fases, tiempos, latidos, controles y parámetros de adquisición, con tolerancia 1e−10 en origen y ejes unitarios del haz. En los diez casos se toman A4C, PLAX y un corte oblicuo A4C con −7° de tilt sobre la colocación histórica para que el haz intercepte las hendiduras entre festones mitrales. Se añaden PSAX-AV para EA e insuficiencia aórtica y PSAX-MV para EM. Son 33 series por revisión. El análisis usa los grises originales antes de H.264 y reproyecta las etiquetas polares a píxeles del sector usando el vecino más próximo del escáner.

Para cada familia y cada estructura se informa de cuántos fotogramas contienen la etiqueta y en cuántos cambia la clasificación. Para la señal visible, se comparan los mismos píxeles dentro de la unión de las máscaras anteriores y posteriores. El indicador cuenta los fotogramas con **al menos tres píxeles que cambian cuatro o más niveles de gris sobre 255**. El informe conserva también el número de píxeles, el cambio absoluto medio de gris y la fracción modificada. Un eco cambia también bajo influencia de tejidos vecinos y de la función de dispersión. Un cambio de imagen junto a una valva, por sí solo, no identifica una modificación de forma de la valva en ese corte.

## Reproducir los cines

Se requieren un Chrome compatible con WebGL2/Metal, Playwright o playwright-core, FFmpeg y ffprobe. Para el resumen numérico se usa Python con NumPy. Desde la raíz de la revisión del paso 3, ajusta las rutas locales al navegador y a la copia basal. Ambas copias deben tener instaladas las dependencias de su lockfile.

```sh
export CHROMIUM_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
export PLAYWRIGHT_MODULE="/ruta/a/playwright-core"
export ESTUDIO="$PWD/build/repeticion-paso-3"
export BASAL="/ruta/a/EKO-OPENAI-672cc6c"
mkdir -p "$ESTUDIO"
node scripts/captureStep3Webgl2.mjs --root "$BASAL" --protocol anatomia \
  --out "$ESTUDIO/cine/anatomia-basal" --raw "$ESTUDIO/raw/anatomia-basal"
node scripts/captureStep3Webgl2.mjs --protocol anatomia --controls-from "$ESTUDIO/cine/anatomia-basal" \
  --out "$ESTUDIO/cine/anatomia-final" --raw "$ESTUDIO/raw/anatomia-final"
node scripts/captureStep3Webgl2.mjs --protocol maniobras --out "$ESTUDIO/cine/despues"
node scripts/captureStep3Webgl2.mjs --root "$BASAL" --protocol maniobras \
  --controls-from "$ESTUDIO/cine/despues" --out "$ESTUDIO/cine/antes"
python scripts/analyzeStep3Cine.py --root "$ESTUDIO/cine" --raw "$ESTUDIO/raw" \
  --out "$ESTUDIO/resultados-cine.json"
```

Los argumentos `--case` y `--series` permiten volver a adquirir un solo caso o una vista. Sin `--raw`, los grises temporales se eliminan tras comprobar la cuenta de fotogramas del MP4. El resumen anatómico necesita los grises originales para comparar señal sin compresión. Las comparaciones no sustituyen una lectura ciega por especialistas.
