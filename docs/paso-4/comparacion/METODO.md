# Comparación de espectros Doppler

Se comparan la traza automática del último latido completo elegido por la consola EKO y las polilíneas que el operador del equipo clínico guardó en EchoXFlow. La etiqueta «Manual» admite inicialización por el software del escáner. PW exige la anotación aórtica `LVOT Trace/Manual`. CW exige `AV Trace/Manual` y al menos una traza con Vmáx ≥4,0 m/s en la misma grabación. Se conservan los otros latidos trazados de cada grabación elegible. El umbral define un grupo aórtico de alta velocidad. El archivo público contiene exámenes hospitalarios y las etiquetas de traza no otorgan por sí mismas un diagnóstico individual de normalidad o de estenosis severa. [Estudio EchoXFlow](https://arxiv.org/abs/2605.05447) · [Guía ASE/EACVI de estenosis aórtica](https://doi.org/10.1093/ehjci/jew335)

## Calibración y forma

Las columnas usan segundos del reloj espectral y las filas se ubican en los centros de los bins de velocidad, en m/s. EchoXFlow suministra calibración por columna. Si permanece constante, se conserva un único eje vertical. Las anotaciones guardan coordenadas de tiempo y velocidad. El exportador marca como indeterminadas la resolución del segmento de procedencia y la aplicación de corrección angular. Se superponen las trazas en sus coordenadas originales, sin desplazar el reloj ni corregir de nuevo la velocidad por coseno. EKO entrega los tiempos de las columnas del búfer en orden cronológico y la correspondencia exacta de cada punto del trazado con su columna. Las figuras representan la magnitud de salida en sentido ascendente. [Lector espectral oficial](https://github.com/Ahus-AIM/EchoXFlow/blob/e0af26af/src/echoxflow/spectral.py)

- **Vmáx y VTI.** Se conserva la dirección dominante y se toma como cero una pequeña excursión al otro lado de la línea basal. Vmáx es el mayor valor de salida. La integral sigue la polilínea original, en sus tiempos originales, con trapecios y conversión a cm. Los segmentos verticales del operador tienen duración cero.
- **Duración y pico.** Se mide el intervalo entre los dos extremos trazados. La posición del pico se expresa como porcentaje de ese intervalo hasta el primer máximo. Depende de dónde cada método sitúa la apertura y el cierre.
- **Gradiente medio CW.** Se integra 4v² a lo largo de la traza y se divide por la duración trazada. La integración usa la velocidad lineal entre puntos consecutivos. El resultado en mmHg es el gradiente simplificado derivado de esa envolvente.
- **Forma.** Se interpola cada traza a 101 puntos entre sus extremos y se divide por su Vmáx. Se calcula la raíz del error cuadrático medio frente a la curva mediana de cada examen. Al comparar entre dos y tres exámenes se dibuja también la curva mediana de cada uno. A partir de cuatro se muestra la banda P25–P75. Los dos paneles adyacentes conservan las magnitudes absolutas en m/s y ms.
- **Unidad de análisis.** Se toma primero la mediana de los latidos de un examen y después los percentiles entre exámenes. Si dos registros de un mismo examen contienen una polilínea idéntica en tiempos absolutos y velocidades dentro de la misma modalidad, el CSV conserva ambas referencias e identifica la repetición con `duplicate_of`. Sólo una contribuye al resumen. Si sólo hay un examen, cada valor externo del resumen es la mediana de sus latidos. La figura ilustra la traza clínica de Vmáx más cercana a la mediana clínica del grupo, con desempate por identificador. EKO no interviene en esta elección.

## Intensidad y ventana espectral

Para describir brillo y relleno se miden niveles de la matriz espectral. Se usa un denominador interno, el percentil 95 de intensidad entre el 80 % y el 105 % de la velocidad trazada instantánea, entre el 20 % y el 80 % de la duración trazada. En cada región se comunica el cociente entre su P95 y el P95 de esa banda de señal. Un cociente de 0,30 significa que el P95 de la región alcanza el 30 % del P95 de la señal en la misma tira.

| Región | Muestras que intervienen |
|---|---|
| Fondo tras la eyección | 40–100 ms después del fin de la traza, a 65–85 % de la Vmáx en el mismo sentido de flujo. En la figura la indica un recuadro. |
| Relleno interno | Entre el 25 % y el 55 % de la velocidad instantánea, durante el 20–80 % central de la eyección. |
| Control exterior en sístole | Más allá de la traza, a una distancia del 25–45 % de la Vmáx, durante ese mismo intervalo. |
| Control en sentido opuesto | Entre el 15 % y el 35 % de la Vmáx en sentido opuesto al chorro durante ese mismo intervalo. |

El análisis registra la fracción de píxeles con brillo que supera el 10 %, 15 % y 20 % del brillo de referencia. Para las bandas sistólicas se exigen al menos dos filas por región y columna y cobertura completa de la banda en ≥50 % de las columnas del intervalo central. Para el fondo poseyectivo se exige incluir los 100 ms de contexto, al menos 12 píxeles de señal y 12 de fondo. Los datos sin soporte figuran vacíos. La banda de referencia sistólica usa las mismas columnas admitidas para cada control. La ganancia, el rechazo, la compresión y el muestreo pueden variar entre equipos. Estos cocientes describen el nivel de fondo visible y el relleno dentro del espectro. Su unidad es adimensional y no representan potencia acústica, SNR de RF o decibelios. Para visualizar las matrices se ajusta el blanco al P99,8 del recorte de cada tira. Los cálculos usan las intensidades nativas previas a ese ajuste.

## Reproducir

Desde el repositorio, con Python 3, NumPy 2, Pillow y Matplotlib, se leen las tiras EKO y el índice generado por el extractor de EchoXFlow. [Instrucciones de extracción](../echoxflow/README.md)

```sh
python3 scripts/compareStep4Doppler.py \
  --eko docs/paso-4/eko \
  --echo-index build/paso4-externo/extraido/index.json \
  --out build/paso4-comparacion
```

La figura y los resultados derivados de EchoXFlow incluyen transformación de ejes, integración, estadísticas y recortes de sus espectros. Se atribuyen a Stenhede, Sulkowska, Orstad, Schirmer y Ranjbar (2026) y se distribuyen bajo CC BY-NC-SA 4.0. [Base de datos y nota de licencia](https://huggingface.co/datasets/Ahus-AIM/EchoXFlow) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
