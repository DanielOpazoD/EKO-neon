# Repetir la comparación sin conexión

Desde la raíz de EKO-OPENAI, descomprime el paquete local de evidencia. Incluye los espectros clínicos en su escala nativa, las polilíneas, los rangos TAR originales que se usaron, los fragmentos del cribado, la atribución a EchoXFlow y su licencia. Los JSON y los PNG de las once adquisiciones del simulador están en `docs/paso-4/eko/`. Los materiales clínicos y sus derivados se utilizan bajo CC BY-NC-SA 4.0. [Procedencia](echoxflow/README.md) · [Licencia](echoxflow/LICENCIA-EchoXFlow.txt)

```sh
unzip -q build/paso-4/EchoXFlow-validacion-offline.zip -d build/paso4-externo
```

Con Python 3.12, NumPy 2, numcodecs 0.16.5, Pillow y Matplotlib instalados, estos comandos vuelven a generar la comparación, verifican el cribado CW y calculan el índice adimensional de los exámenes que aportaron ambas modalidades.

```sh
python3 scripts/compareStep4Doppler.py \
  --eko docs/paso-4/eko --echo-index build/paso4-externo/extraido/index.json \
  --out build/paso4-comparacion

python3 scripts/referencias/cribar_cw_echoxflow.py \
  docs/paso-4/echoxflow/cribado-cw.json build/paso4-externo/cribado

python3 scripts/referencias/indice_adimensional_echoxflow.py \
  docs/paso-4/echoxflow/rangos-pw-pareados.json build/paso4-externo/pw-pareados \
  build/paso4-comparacion/mediciones.csv build/paso4-comparacion/indice-adimensional.json
```

El último cálculo toma la mediana de las VTI del TSVI y la divide por la mediana de las VTI aórticas de alta velocidad del mismo examen. Conserva una sola copia de cada polilínea idéntica. Ambas adquisiciones se hicieron en momentos diferentes. Las muestras PW emparejadas se reservan para este cálculo y se identifican por su grabación de origen.

Para comprobar además la búsqueda de candidatos, añade `--catalogo /ruta/a/croissant.json` al comando de cribado, con el catálogo de la revisión publicada en el manifiesto. El verificador comprueba su SHA-256 y recalcula la lista completa de candidatos. [Catálogo oficial fijado](https://huggingface.co/datasets/Ahus-AIM/EchoXFlow/blob/6e2d58e5d465578306fd2d52882395705bbdadad/croissant.json)

Los rangos TAR incluidos permiten repetir dos controles independientes de la medición. El primero vuelve a descomprimir los datos de origen y reconstruye los ejes. El segundo los abre con el lector oficial. [Extracción de las referencias](echoxflow/README.md) · [Comprobación con el lector oficial](QA.md)
