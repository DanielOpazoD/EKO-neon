# Referencias espectrales de EchoXFlow

Stenhede, Sulkowska, Orstad, Schirmer y Ranjbar publicaron las grabaciones de ecocardiografía de práctica habitual y sus anotaciones en el conjunto **EchoXFlow**, bajo **CC BY-NC-SA 4.0**. La revisión de los datos utilizada fue `6e2d58e5d465578306fd2d52882395705bbdadad`. El identificador SHA-256 de su catálogo Croissant es `8e90e77079cce8804073ff281558d6c4b5f343117ab042e8791427cd0e369454`. [Datos y términos de uso](https://huggingface.co/datasets/Ahus-AIM/EchoXFlow/tree/6e2d58e5d465578306fd2d52882395705bbdadad) · [Artículo del conjunto](https://arxiv.org/abs/2605.05447) · [Licencia](https://creativecommons.org/licenses/by-nc-sa/4.0/)

## Selección del PW

Se ordenaron los registros de cada examen por su identificador anonimizado. En 33 exámenes, el primer registro era un Doppler pulsado con un array de puntos de medición. Se leyó el manifiesto de cada uno, incluidos sus documentos fusionados. Doce contenían al menos una polilínea del operador con la etiqueta `Cardiac/SD/Aortic/LVOT Trace/Manual`. También se inspeccionó el examen de menor tamaño del catálogo que contenía al menos cuatro registros Doppler espectrales con mediciones. Aportó otro TSVI etiquetado. Se conservaron las 28 polilíneas de los 13 exámenes, sin seleccionar por concordancia con EKO. Los archivos describen la señal del TSVI. La colección pública carece de una adjudicación individual de corazón sano. [Detalle del cribado PW](seleccion-pw.json)

## Selección del CW

En el catálogo se identificaron 279 grabaciones CW de 254 exámenes con al menos una polilínea de medición de 25 puntos o más. La lectura del manifiesto y sus documentos fusionados recuperó 516 envolventes con etiqueta `Cardiac/SD/Aortic/AV Trace/Manual` en 248 grabaciones. Diez grabaciones de ocho exámenes tenían al menos una envolvente aórtica cuyo pico absoluto alcanzaba 4 m/s. Se conservaron las 15 envolventes de estas diez grabaciones, incluidos los latidos con gradiente medio limítrofe. El umbral se aplicó antes de la comparación con el simulador. La selección documenta un patrón de alta velocidad. El conjunto público carece de un diagnóstico adjudicado de estenosis por examen. [Cribado completo del CW](cribado-cw.json)

## Lectura del registro público

Los trazos proceden del campo `annotations` del manifiesto y de `merged_documents`. Las etiquetas `LVOT Trace/Manual` y `AV Trace/Manual` identifican la asignación por el operador. El exportador puede marcar `init_from_cad` en parte de las mediciones. La geometría conserva sus puntos de control y sus unidades nativas de segundos y m/s.

El script descomprime la matriz Zarr con su códec, conserva los valores espectrales del escáner y registra el reloj original. Reconstruye la velocidad en el centro de cada bin con la calibración publicada por columna, según `echoxflow.spectral.column_velocity_axes`. Conserva los eventuales cambios de línea de base o Nyquist durante la tira. El ángulo de corrección se guarda tal como figura en el origen. El exportador declara incierta la corrección angular de las velocidades anotadas. Los rangos suplementarios contienen bloques de calibración que el TAR original comparte entre distintas adquisiciones del mismo examen. [Lector espectral oficial](https://github.com/Ahus-AIM/EchoXFlow/blob/e0af26af6e7b6fed17611a04966cdf18f877a23a/src/echoxflow/spectral.py)

## Reproducir la extracción

Desde el repositorio EKO-OPENAI, con Python 3.12, NumPy y numcodecs 0.16.5 instalados, ejecutar lo siguiente. Se necesita internet en la primera ejecución para obtener exclusivamente los rangos especificados. El mismo comando puede ejecutarse con la caché completa sin conexión.

```sh
python scripts/referencias/extraer_echoxflow.py docs/paso-4/echoxflow/rangos.json \
  build/paso4-externo/extraido --cache build/paso4-externo/rangos
```

`rangos.json` guarda el identificador de examen y registro, la modalidad, la etiqueta clínica, el inicio y final inclusivos en su TAR congelado y el SHA-256 del fragmento. El índice de salida enlaza la matriz `spectrum.npz` y las polilíneas por registro. Las figuras y estadísticas que empleen esta referencia deben mantener la atribución y las condiciones de la licencia de EchoXFlow. [Manifiesto de las referencias utilizadas](rangos.json)
