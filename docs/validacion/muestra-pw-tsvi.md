# Muestra PW para el VTI del TSVI

El botón **Medir → VTI TSVI** busca el tracto de salida en el cine de eyección de la anatomía activa. Antes, en Rodero, parte de la sangre subaórtica tenía la etiqueta de cavidad del VI. La adquisición automática se detenía en los diez escenarios. Ahora el localizador usa el plano móvil del anillo del volumen TC, la luz visible y la dirección del flujo anterógrado. En la anatomía analítica utiliza la geometría del anillo y el flujo de ese modelo.

La discrepancia de la MCHO con SAM registrada en esta serie motivó una segunda corrección. [VTI proximal y controles del gradiente obstructivo](vti-proximal-sam.md)

## Comparación en los diez escenarios

| Anatomía | Versión | Muestra PW / 10 | VTI obtenido / 10 | Técnica adecuada | Con aviso | No válida con valor | Ángulo mediano al pico |
|---|---|---:|---:|---:|---:|---:|---:|
| Analítica | Antes | 10 | 9 | 0 | 9 | 0 | 26,4° |
| Analítica | Después | 10 | 10 | 6 | 4 | 0 | 17,5° |
| Rodero | Antes | 0 | 0 | 0 | 0 | 0 | — |
| Rodero | Después | 10 | 10 | 8 | 2 | 0 | 19,4° |

El ángulo de la tabla se reconstruyó entre el haz y el vector de velocidad 3D en el cuadro de mayor velocidad anterógrada de la muestra. La columna de técnica recoge la calificación mostrada al usuario en el latido trazado. El cine de verificación se adquirió inmediatamente después con la muestra y el haz fijos. La cadencia de muestreo y el latido pueden producir diferencias entre el ángulo del cuadro registrado y el de la calificación. En Rodero basal faltaba la muestra para estimar el ángulo.

| Escenario | Analítica antes, ° | Analítica después, ° | Bajo el anillo, cm | VTI analítica, cm · técnica · vista | Rodero después, ° | Bajo el anillo, cm | VTI Rodero, cm · técnica · vista |
|---|---:|---:|---:|---|---:|---:|---|
| Normal | 26,3° | 17,4° | 0,82 | 17,8 · adecuada · A3C | 19,7° | 0,76 | 20,3 · adecuada · A5C |
| IC con FE reducida e IM funcional | 28,0° | 16,7° | 0,84 | 9,8 · adecuada · A3C | 20,4° | 0,67 | 11,5 · con aviso · A5C |
| Infarto inferior e inferolateral | 26,2° | 17,7° | 0,77 | 16,7 · con aviso · A3C | 19,7° | 0,81 | 18,2 · adecuada · A5C |
| Estenosis aórtica severa | 26,3° | 20,8° | 0,57 | 21,7 · con aviso · A5C | 19,3° | 0,52 | 18,6 · adecuada · A3C |
| MCHO con SAM | 26,1° | 17,7° | 1,10 | 23,8 · adecuada · A3C | 14,0° | 0,99 | 10,8 · adecuada · A3C |
| Prolapso mitral con IM severa | 27,2° | 17,4° | 0,67 | 12,4 · adecuada · A3C | 17,2° | 0,85 | 12,0 · adecuada · A5C |
| Hipertensión pulmonar | 27,6° | 18,6° | 0,78 | 16,1 · adecuada · A3C | 17,8° | 0,90 | 14,8 · adecuada · A3C |
| Derrame con taponamiento | 26,5° | 20,6° | 0,75 | 12,4 · con aviso · A3C | 20,8° | 0,78 | 12,2 · con aviso · A3C |
| Insuficiencia aórtica severa | 26,9° | 16,8° | 0,79 | 36,0 · con aviso · A3C | 19,4° | 0,72 | 28,1 · adecuada · A5C |
| Estenosis mitral severa | 26,4° | 17,0° | 0,73 | 18,1 · adecuada · A5C | 17,8° | 0,72 | 18,4 · adecuada · A3C |

En la serie corregida, el centro quedó en el TSVI en el pico de eyección en **20/20** estudios y dentro del tracto en **215/215** fotogramas de eyección. El centro y ambos extremos estuvieron dentro del tracto 3D y sobre sangre ventricular en la máscara de la imagen en los **215/215** fotogramas. En la serie analítica basal los tres habían caído sobre sangre en **87/111**. La distancia de la tabla se mide perpendicularmente al anillo móvil en mesoeyección. El CSV también incluye la distancia hasta la primera imagen del tracto o válvula a lo largo del haz, una medida que depende de la oblicuidad del plano.

## Lectura del resultado

- La muestra mide 3 mm. El localizador examina el centro y los dos extremos en la eyección temprana, media y tardía. Busca un sitio ventricular próximo al anillo y una ventana apical con acceso al flujo. En los nueve escenarios distintos de MCHO, la mediana por estudio en mesoeyección estuvo entre 0,52 y 0,90 cm. La referencia para la adquisición es la medición PW proximal propuesta por ASE/EACVI. [Guía ASE/EACVI, sección de adquisición del TSVI](https://www.asecho.org/wp-content/uploads/2017/04/2017ValveStenosisGuideline.pdf#page=11)
- Si el espectro se pliega, el modo guiado puede retirar la muestra hacia el VI y volver a adquirir un latido o probar la otra ventana apical. En la MCHO con SAM el VTI final fue de **23,8 cm en la analítica y 10,8 cm en Rodero** frente a **18,7 cm** del modelo hemodinámico. En una adquisición independiente anterior, Rodero no emitió un VTI por aliasing. En este escenario, una posición correcta y una técnica puntuada como adecuada siguen siendo insuficientes para demostrar exactitud cuantitativa del VTI.
- La calidad del VTI usa la dirección sistólica anterógrada. En la insuficiencia aórtica, la calificación distingue esa señal del chorro diastólico. Cuando hay cine suficiente de la adquisición, la vista se califica sobre los fotogramas de la eyección trazada.
- **Control manual.** Desde «Medir en esta muestra» se desplazó el volumen 2,5 cm hacia la cavidad del VI en el caso normal y en la insuficiencia aórtica severa de ambas anatomías. De cuatro controles, 2 terminaron sin VTI y 2 con técnica no válida. Una adquisición adicional desde 8 cm de profundidad inicial amplió el campo a 16 cm en la IC con FE reducida de Rodero.
- La verificación en cine cubre los diez escenarios sintéticos. El paquete offline arrancó en frío y mostró ambas anatomías con red y convolución, sin solicitudes externas. La referencia hemodinámica empleada en esta comparación procede del simulador.

![Cine Rodero en mesoeyección. Antes a la izquierda, después a la derecha. De arriba abajo, normal, insuficiencia cardíaca con FE reducida y MCHO con SAM.](muestra-pw-tsvi/rodero-eyeccion.jpg)

[Datos por adquisición y fotogramas de eyección (CSV)](muestra-pw-tsvi/comparacion.csv) · [Datos completos con avisos y rangos (JSON)](muestra-pw-tsvi/comparacion.json)

## Reproducir la comparación

Se accionó el botón público en Chrome con WebGL2 sobre Metal y se registraron al menos 2,05 ciclos con el haz fijo por adquisición. Los MP4 emparejados muestran un latido completo de cada versión sincronizado por fase. Los MP4 individuales conservan la secuencia completa. En las versiones antiguas de la captura se reconstruyen los tiempos de las imágenes con la misma cadencia de exportación. Para reproducir el ensayo en macOS hacen falta Node, Chrome con aceleración gráfica, Playwright Core, ffmpeg y, para los pares de vídeo, Python con Pillow 10.1 o posterior.

Desde un checkout de la versión corregida, se puede reproducir el basal usando un segundo checkout del commit `adef115`. Las dependencias del proyecto deben estar instaladas en ambos. `CHROMIUM_EXECUTABLE` selecciona el Chrome del equipo y `PLAYWRIGHT_MODULE` permite indicar la ruta de Playwright Core. Los directorios de salida deben ser nuevos para cada serie.

```sh
git worktree add --detach ../eko-pw-basal adef115
(cd ../eko-pw-basal && npm ci)
npm ci
npm install --prefix ../eko-pw-herramientas playwright-core@1.62.1
export CHROMIUM_EXECUTABLE="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
export PLAYWRIGHT_MODULE="$(cd ../eko-pw-herramientas && node -p "require.resolve('playwright-core')")"
for anatomia in analytic rodero; do
  EKO_SOURCE="../eko-pw-basal" node --import tsx scripts/verifyLvotPwGateCine.mjs build/pw-basal "$anatomia"
  EKO_PW_NEGATIVE=normal-excellent-window,aortic-regurgitation-severe node --import tsx scripts/verifyLvotPwGateCine.mjs build/pw-corregido "$anatomia"
done
node --import tsx scripts/compareLvotPwCine.ts build/pw-basal build/pw-corregido build/pw-comparacion
python3 scripts/pairLvotPwCines.py build/pw-basal build/pw-corregido build/pw-pares
```
