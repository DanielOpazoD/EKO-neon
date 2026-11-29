# Fantoma acústico de EKO-OPENAI

Este banco mide la etapa CPU de filtrado y detección de envolvente en los modos red y COLE. Los dos reciben las mismas muestras complejas de entrada y aplican sus respectivos núcleos de producción. Así se puede atribuir la diferencia de salida al formador. El ensayo comprende una sola mirada, focalización axial y lateral en el plano y transmisión fundamental. El movimiento de dispersores de tejido, la propagación por el tórax, la señal de canal, los armónicos, el ruido del receptor y el procesado de pantalla quedan fuera del ensayo.

![Quiste en coordenadas cartesianas y perfiles de respuesta puntual](fantoma.png)

En las dos imágenes se muestra la primera realización con la misma escala de gris. El círculo azul marca la región de medida interior del quiste y los dorados marcan las regiones de fondo a la misma distancia de la sonda. La línea discontinua de los perfiles corresponde a media amplitud. Los marcadores señalan las muestras reales del perfil.

## Ejecución

Desde la raíz del repositorio, con las dependencias de EKO instaladas:

```sh
npm run --silent calibrate:phantom -- --out docs/paso-1/fantoma
```

Sin `--out`, el comando escribe el resultado JSON en la salida estándar. Devuelve código 1 si detecta una regresión en los criterios descritos más abajo. Se puede regenerar el gráfico opcional con Python, NumPy y Matplotlib:

```sh
python3 scripts/plotPhantom.py docs/paso-1/fantoma
```

## Adquisición y mediciones

- **Punto.** Reflector de amplitud unitaria (I = 0,6; Q = 0,8) en la línea central, a 60 mm. Sector de 60°, 173 líneas y 277 muestras hasta 120 mm. Frecuencia de 2,5 MHz y foco de transmisión a 60 mm. El modelo de referencia COLE tiene 64 elementos puntuales, apertura de 14 mm, recepción F/1 limitada por esa apertura y apodización rectangular. La receta anterior de cinco configuraciones continúa disponible con `npm run calibrate:psf`.
- **FWHM.** Anchura entre los cruces de 0,5 en la envolvente lineal normalizada (−6,02 dB de amplitud), con interpolación lineal entre muestras. Para el perfil axial se toma la línea central. Para el perfil lateral se mide el máximo de cada línea sobre la profundidad y el desplazamiento se expresa en longitud de arco al radio del blanco. El paso axial es de 0,433 mm y el lateral de 0,363 mm a 60 mm. La FWHM axial ocupa pocas muestras y la interpolación limita su precisión.
- **Primer lóbulo lateral.** Se busca el primer máximo de la rama lateral positiva que se alce al menos 3 dB sobre los valles vecinos y alcance −70 dB respecto al máximo central. Se informa 20 log10(amplitud del lóbulo / amplitud máxima), en dB. Si no se distingue un máximo con esta definición, el resultado es `unresolved` y queda sin valor numérico.
- **Quiste.** Medio 2D con I y Q gaussianas independientes de varianza 0,5. La entrada vale cero en un disco de radio 6 mm centrado en (0, 60) mm. Se mide un disco interior de radio 4 mm y dos discos de fondo de igual radio centrados en x = ±15 mm, al mismo radio de 60 mm de la sonda. El CNR adimensional es (media del fondo − media del quiste) / raíz(varianza del fondo + varianza del quiste), sobre la envolvente lineal.
- **Speckle difuso.** Se comparan la media/desviación típica del fondo y su distribución con Rayleigh para 16 semillas fijas. El SNR teórico es raíz[π/(4−π)] = 1,913. La distancia D es la máxima diferencia entre la distribución acumulada empírica y la Rayleigh con escala estimada por el segundo momento. Los píxeles filtrados están correlacionados, por lo que D se informa como discrepancia descriptiva. Al construir IQ circular gaussiana se comprueba el filtrado de un medio ideal; la distribución del speckle de la anatomía requiere otra prueba.
- **Comprobaciones internas.** En la configuración ensayada se exige detección del primer lóbulo lateral; en los datos agregados se exige CNR > 1, error relativo del SNR de fondo < 8 % respecto a Rayleigh y D < 0,06. Son umbrales de regresión del banco. Para una calibración independiente se debe reconstruir la referencia con parámetros comparables y especificar el preprocesado.

## Resultado agregado de las 16 realizaciones

| Formador | FWHM axial (mm) | FWHM lateral (mm) | Primer lóbulo lateral (dB) | CNR | SNR del fondo | D |
|---|---:|---:|---:|---:|---:|---:|
| Red | 0,697 | 1,914 | −35,33 | 1,873 | 1,918 | 0,0067 |
| COLE | 0,563 | 2,354 | −26,68 | 1,872 | 1,926 | 0,0065 |

`resultados.json` registra geometría, semillas, regiones y mediciones por realización y agregadas. `perfiles-puntuales.csv` contiene los dos perfiles normalizados de cada formador. Los cuatro archivos `.f32le` guardan las matrices de la primera semilla (101) en orden línea polar × profundidad, sin cabecera, en coma flotante de 32 bits little-endian. Cada muestra está en el centro de su celda. La unidad de amplitud es arbitraria. Ejemplo de lectura desde esta carpeta:

```python
import json
from pathlib import Path
import numpy as np

spec = json.loads(Path("resultados.json").read_text())["spec"]
amplitud = np.fromfile("envolvente-cole.f32le", dtype="<f4").reshape(spec["lines"], spec["samples"])
```
