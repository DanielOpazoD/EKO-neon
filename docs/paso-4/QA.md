# Comprobación independiente de EchoXFlow

Se abrieron las grabaciones originales con `echoxflow.open_recording` y el descompresor Zarr del lector oficial, versión 1.1.0. Se verificaron los SHA-256 de los rangos TAR y se reconstruyeron en archivos temporales los grupos Zarr y sus bloques compartidos. Se compararon, elemento a elemento, la matriz espectral, el reloj de adquisición, las dos coordenadas de cada polilínea y la calibración de velocidad por columna. Se recalcularon Vmáx, VTI, duración y gradiente medio a partir de las anotaciones. El gradiente se integró con la regla de Simpson sobre el cuadrado de cada segmento lineal. Los resultados y las huellas de los archivos verificados se encuentran en [QA.json](./QA.json). [Revisión exacta del lector](https://github.com/Ahus-AIM/EchoXFlow/tree/e0af26af6e7b6fed17611a04966cdf18f877a23a).

El eje horario crece de forma continua en las grabaciones verificadas. El lector asigna cada punto del trazo a la columna espectral más próxima de su segmento. Algunos puntos caen en el estrecho intervalo entre la última columna de un segmento y la primera del siguiente. Se contabilizan en `pointsBetweenNativeSegments`. Su posición en una celda puntual del raster queda indeterminada. Su tiempo y velocidad ya están expresados en segundos y m/s y se conservaron al integrar las polilíneas. El número bruto de trazas comprobadas incluye las anotaciones repetidas que el análisis clínico identifica en el CSV. [Resolución de tiempos del lector oficial](https://github.com/Ahus-AIM/EchoXFlow/blob/e0af26af6e7b6fed17611a04966cdf18f877a23a/src/echoxflow/plotting/panels.py#L1033).

El lector también reabrió los ocho fragmentos PW correspondientes a los exámenes de la cohorte CW. Se cotejaron las polilíneas TSVI, las medianas de VTI en ambos lugares y el cociente TSVI/aorta. Reprodujo los siete índices publicados y el examen cuyo PW carecía de una polilínea TSVI utilizable.

## Reproducción

Se requiere Python 3.13 o posterior. Tras la [extracción de las referencias](./echoxflow/README.md), pueden reutilizarse sin conexión los rangos y los NPZ locales con el lector oficial ya instalado. La instalación en un entorno virtual y el comando de comprobación desde la raíz del repositorio son los siguientes.

```sh
python -m pip install 'git+https://github.com/Ahus-AIM/EchoXFlow.git@e0af26af6e7b6fed17611a04966cdf18f877a23a'
python scripts/referencias/verificar_echoxflow.py \
  --manifest docs/paso-4/echoxflow/rangos.json \
  --ranges build/paso4-externo/rangos \
  --index build/paso4-externo/extraido/index.json \
  --csv docs/paso-4/comparacion/mediciones.csv \
  --paired-manifest docs/paso-4/echoxflow/rangos-pw-pareados.json \
  --paired-ranges build/paso4-externo/pw-pareados \
  --dvi docs/paso-4/echoxflow/indice-adimensional.json \
  --out build/paso4-externo/qa-recalculada.json
```
