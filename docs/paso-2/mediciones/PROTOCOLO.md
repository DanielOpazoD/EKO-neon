# Medidas y bordes de B-mode

Protocolo fijado frente al commit 767eb136c737e41bba43e8ef6c5c7ad9f060272b. Cada pareja usa el mismo caso, reloj, semilla intrínseca del caso, control canónico, calidad, tamaño y formador. Se comparan red y COLE por separado. Se incluyen normal y disfunción sistólica en A4C/A2C, normal y estenosis aórtica severa en PLAX, y estenosis severa en PSAX-AV. El protocolo prueba tanto la anatomía como el borde visible.

* Identidad exacta de todas las máscaras polares de estructura y segmento por fotograma, geometría de adquisición y fase. Identidad exacta de contornos, diámetros e índices devueltos por las rutas de producción del cine y del informe. La planimetría geométrica del orificio valvular se mide adicionalmente sobre el clasificador anatómico al pico de apertura, con cortes paralelos al plano PSAX-AV. El área de un trazado de VI emplea la función usada por la consola.
* Para los bordes visibles se toman perfiles radiales sobre el RGBA presentado, centrados en las interfaces etiquetadas del endocardio, la aorta y las valvas, cada cuatro líneas del haz y cada seis fotogramas. La selección usa sólo el perfil basal central con al menos 12 niveles de rango. El desplazamiento se estima por correlación normalizada con traslaciones de medio píxel, hasta ±3 px. Tolerancias operativas por vista y formador: p95 del desplazamiento absoluto ≤1 px y |mediana del desplazamiento firmado| ≤0,25 px. Se informa la razón de contraste central respecto del basal, la cola de desplazamientos y los perfiles por tejido. Los perfiles de una imagen están correlacionados y no representan observadores independientes.
* La consola se ejecuta por CPU para una captura controlada sin navegador. El banco WebGL2 se registra por separado. Esta prueba de trazabilidad cuantifica coincidencia con la versión basal y no mide la reproducibilidad clínica entre lectores.

## Reproducción offline

Desde la raíz del repositorio, con sus dependencias ya instaladas, ejecutar en una misma sesión de shell. El directorio temporal conserva evidencia basal y candidata completa, incluidos perfiles RGBA, SHA-256 de máscaras y contornos en píxeles.

```sh
repo=$(pwd)
evidence=$(mktemp -d)
mkdir -p "$evidence/base/scripts"
git archive 767eb136c737e41bba43e8ef6c5c7ad9f060272b src public package.json tsconfig.json | tar -x -C "$evidence/base"
ln -s "$repo/node_modules" "$evidence/base/node_modules"
cp scripts/verifyBModeMeasurements.ts "$evidence/base/scripts/"
(cd "$evidence/base" && node --import tsx scripts/verifyBModeMeasurements.ts "$evidence/before")
node --import tsx scripts/verifyBModeMeasurements.ts "$evidence/after"
python3 scripts/compareBModeMeasurements.py "$evidence/before" "$evidence/after" "$evidence/resultados.json"
```

La imagen de prueba mide 640 × 480 px a calidad baja. Cada serie contiene 38 fotogramas de 35 ms, con siete muestreos de perfiles. Las semillas son 101 para normal, 303 para disfunción sistólica con insuficiencia mitral y 606 para estenosis aórtica. Se usa luminancia del canal rojo (presentación acromática), interpolación bilineal y promedio tangencial de tres muestras. La comparación usa 21 muestras centrales en 10 píxeles sobre los 33 niveles de cada perfil. El informe incluye controles sintéticos de desplazamiento de −2, 0 y +2 px con cambios simultáneos de ganancia e intensidad basal. La planimetría del orificio emplea 96 radios, paso radial de 0,1 mm y niveles separados 0,25 mm. La comparación exacta incluye todas sus secciones. El resultado de Simpson biplano se obtiene con los dos contornos que seleccionó el cine, cada uno con su propia escala de píxeles.

## Panel complementario PLAX

El primer candidato desplazó dos cálipers de raíz aórtica, que el algoritmo localiza utilizando el brillo del lumen. Para la aceptación final se exige adicionalmente identidad exacta de extremos, valor, fase y sector de cada cáliper que produzca la consola en **todos los casos** y ambos formadores. Un rechazo o un cáliper ausente se coteja con el basal y se registra como tal. Para reproducir este panel, añadir `--plax-panel` después del directorio de salida en ambas capturas y almacenar sus resultados aparte. Los criterios de los perfiles mantienen los límites anteriores.
