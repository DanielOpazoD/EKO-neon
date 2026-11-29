# Repetir el paso 2

Usa la revisión basal `767eb136c737e41bba43e8ef6c5c7ad9f060272b` y la revisión que contiene esta carpeta. Los archivos del paso 1 documentan las capturas históricas originales. Guarda las nuevas salidas en carpetas distintas. La versión de Python usada para el análisis necesita NumPy, SciPy y Pillow. Las copias de visualización requieren FFmpeg. El simulador distribuido en el ZIP funciona sin estas herramientas.

## Adquisición WebGL2

Desde el repositorio del paso 2, configura `PLAYWRIGHT_MODULE` con la ubicación de Playwright o playwright-core y `CHROMIUM_EXECUTABLE` con un Chrome físico compatible. En macOS el banco solicita ANGLE/Metal y deshabilita la rasterización por software. Ambas copias del repositorio deben tener instaladas las dependencias de su lockfile. El siguiente ejemplo deja los RGBA y las etiquetas en una carpeta de trabajo para las pruebas posteriores.

```sh
export ESTUDIO="$PWD/build/repeticion-paso-2"
mkdir -p "$ESTUDIO"
git worktree add --detach "$ESTUDIO/basal" 767eb136c737e41bba43e8ef6c5c7ad9f060272b
(cd "$ESTUDIO/basal" && npm ci)
EKO_BENCH_ROOT="$ESTUDIO/basal" EKO_BENCH_RAW="$ESTUDIO/raw/antes" \
  EKO_BENCH_OUT="$ESTUDIO/banco/antes" node scripts/benchmarkBModeWebgl2.mjs
EKO_BENCH_RAW="$ESTUDIO/raw/despues" EKO_BENCH_OUT="$ESTUDIO/banco/despues" \
  node scripts/benchmarkBModeWebgl2.mjs
```

## Análisis de las capturas

```sh
for version in antes despues
do
  python scripts/measureCineSpeckle.py --raw "$ESTUDIO/raw/$version" \
    --manifests "$ESTUDIO/banco/$version" --out "$ESTUDIO/speckle-$version.json"
done
python scripts/verifyWebglEdges.py --raw "$ESTUDIO/raw" --bench "$ESTUDIO/banco" \
  --out "$ESTUDIO/bordes-webgl2.json"
python scripts/illustrateBMode.py --raw "$ESTUDIO/raw/despues" \
  --bench "$ESTUDIO/banco" --out "$ESTUDIO/lectura"
```

La correlación temporal es el coeficiente de Pearson entre fotogramas consecutivos del gris presentado, tras restar un suavizado gaussiano de σ = 2 px. Sólo entran las cuatro etiquetas de pared del VI y píxeles del interior. Se descartan bordes, hileras discontinuas y paredes con menos de 80 correspondencias. Cada pareja compara los mismos píxeles por dos vías. Una conserva la posición en la pantalla. La otra los traslada usando la altura relativa y el espesor local de la etiqueta en los dos cortes, con interpolación bilineal. Esta última es una aproximación geométrica al movimiento dentro del plano. Un giro fuera del plano o una deformación real pueden reducir la correlación. El resultado incluye persistencia y procesado de consola. Se toma la mediana por grupo de pares, con latido continuo y con la sonda fija o en movimiento según el ángulo registrado. Los 155 pares de cada cine no son observaciones clínicas independientes.

La prueba de bordes WebGL2 usa los RGBA sin comprimir y comprueba sus SHA-256, el reloj, la pose, las dimensiones y la identidad exacta de las máscaras cartesianas. Extrae perfiles radiales en cada cuarta línea, en el primer fotograma PLAX y cada sexto fotograma del barrido A4C. Evalúa las transiciones entre sangre y pared/valva, y la raíz aórtica. Filtra los perfiles de rango basal inferior a 12 niveles, busca la mejor coincidencia normalizada a intervalos de medio píxel y registra también el contraste y los casos extremos. Un cambio de textura entre formadores puede cambiar la mejor coincidencia local, aun con las mismas etiquetas. El criterio para aceptar el ajuste dentro de cada formador es p95 del desplazamiento absoluto ≤ 1 px y |mediana firmada| ≤ 0,25 px.

La [prueba de mediciones](mediciones/PROTOCOLO.md) contiene los comandos para las medidas de producción y perfiles CPU.

Para repetir la comprobación del ZIP en macOS, sigue las instrucciones del [paso 1](../paso-1/offline/README.md) con `EKO_OFFLINE_METAL=1` y `CHROMIUM_EXECUTABLE` apuntando al ejecutable de Chromium Headless Shell con Metal disponible. Chrome completo en este equipo también cargó las cuatro variantes, pero sus servicios propios de cuenta y actualización intentaron salir por el proxy. Headless Shell permitió completar la prueba estricta con el único intento externo del control negativo.
