# Paso 4 · Doppler del TSVI y de la válvula aórtica

Esta es la línea basal de la revisión `1ec2271`. [Ver los ajustes aplicados y la comparación antes y después](ajustes/RESULTADOS.md)

El caso normal de EKO reproduce valores de velocidad máxima y VTI próximos a los de los PW de TSVI observados en EchoXFlow. El caso de estenosis aórtica severa reproduce una señal CW de alto gradiente en el extremo inferior del grupo clínico seleccionado. **Las diferencias más claras están en la forma de la onda y el fondo espectral**. En EKO los dos picos llegan más tarde, la ventana del PW está más vacía y el fondo tras la eyección es más oscuro. EchoXFlow se utilizó como referencia externa. Se conservaron los parámetros de producción de los diez casos.

![Tiras Doppler de EKO y EchoXFlow, con envolventes absolutas y normalizadas de PW y CW](comparacion/espectros-y-envolventes.png)

La figura muestra una tira clínica que, en cada modalidad, tiene la Vmáx más cercana a la mediana externa. Los paneles derechos resumen todos los exámenes. El eje temporal de las tiras parte del inicio del trazado y los paneles de forma normalizan cada eyección a su propia duración y velocidad máxima. [Figura a resolución completa](comparacion/espectros-y-envolventes.png) · [Mediciones por latido](comparacion/mediciones.csv)

## Magnitud, tiempo y textura

La referencia se expresa como **mediana entre exámenes [percentil 25–75]**. Cada examen aporta una mediana, independientemente de cuántos registros o latidos contiene. La columna EKO procede de un latido completo del caso simulado. El gradiente se calculó integrando 4v² a lo largo de la envolvente CW.

| Medida | EKO · PW normal | EchoXFlow · TSVI, 13 exámenes | EKO · CW EA severa | EchoXFlow · aórtico de alta velocidad, 8 exámenes |
|---|---:|---:|---:|---:|
| Velocidad máxima (m/s) | 0,98 | 0,92 [0,83–1,07] | 4,17 | 4,71 [4,49–5,05] |
| VTI (cm) | 17,96 | 19,64 [16,65–22,42] | 90,80 | 109,80 [101,30–120,65] |
| Gradiente medio (mmHg) | — | — | 42,61 | 57,17 [48,17–66,65] |
| Duración del trazado (ms) | 294 | 304 [280–323] | 294 | 322 [300–331] |
| Tiempo hasta el pico (% de la eyección trazada) | 38,3 | 29,4 [25,0–35,8] | 46,8 | 29,5 [26,3–33,5] |
| Fondo después de la eyección, relativo al borde | 0,094 | 0,249 [0,140–0,393] | 0,067 | 0,320 [0,252–0,406] |
| Relleno interior, relativo al borde | 0,089 | 0,433 [0,415–0,484] | 0,975 | 1,959 [1,621–3,045] |

**PW.** La Vmáx y la VTI del simulador están dentro del intervalo intercuartílico de los 13 exámenes. Su pico llega nueve puntos porcentuales más tarde que la mediana. En los 13 exámenes, el relleno relativo del interior de la ventana fue mayor que en EKO. La ganancia, la compresión y el trazado de la envolvente influyen en esa diferencia.

**CW.** La Vmáx, el gradiente medio y la VTI de EKO caen dentro del rango de los ocho exámenes y por debajo de su primer cuartil. El pico de EKO llega al 46,8 % de la eyección, más tarde que las ocho medianas individuales (22,5–42,5 %). En la muestra externa el fondo poseyectivo relativo va de 0,134 a 0,482, por encima del valor 0,067 de EKO. Estas diferencias combinan la hemodinámica del caso, el lugar de adquisición, los ajustes del escáner y la posición del trazado. El autotrazado de EKO y las polilíneas guardadas por los operadores pueden situar de manera distinta el inicio, el borde y el final de la eyección. [Definición de las regiones y del trazado](comparacion/METODO.md)

El brillo relativo divide el percentil 95 de la región por el percentil 95 de una banda del borde en la misma tira. Puede superar 1 cuando el interior es más brillante que ese borde. Se midió la matriz de intensidad del escáner antes del ajuste de contraste de la figura. El resultado describe lo que aparece en pantalla. [Valores completos, rangos y errores de forma](comparacion/resultados.json)

## Qué respalda la referencia clínica

- **PW.** Se identificaron 28 polilíneas de operador en 13 exámenes con etiqueta explícita de TSVI. EchoXFlow procede de una cohorte hospitalaria y carecemos de una clasificación individual de normalidad para esos exámenes. Sirven para contrastar cómo se ve y cuánto mide una señal del TSVI. [Selección PW](echoxflow/seleccion-pw.json) · [Publicación de EchoXFlow](https://arxiv.org/abs/2605.05447)
- **CW.** En la revisión fijada se cribaron las 279 grabaciones CW de 254 exámenes con alguna matriz de puntos de medición de al menos 25 filas y dos columnas. En 248 grabaciones aparecieron 516 polilíneas explícitas de trazado aórtico. Se conservaron las 10 grabaciones de ocho exámenes que tenían al menos una traza con Vmáx ≥4 m/s. Se incluyeron los 15 latidos trazados de esas grabaciones. Catorce alcanzaron además un gradiente medio ≥40 mmHg. El restante midió 39,47 mmHg. Es una selección por velocidad dentro del archivo, que identifica un perfil Doppler de alta velocidad y alto gradiente. [Cribado completo](echoxflow/cribado-cw.json) · [Guía ecocardiográfica ASE/EACVI](https://www.asecho.org/wp-content/uploads/2017/04/2017ValveStenosisGuideline.pdf)
- **Comprobación del mismo examen.** Se buscaron trazados PW del TSVI en los ocho exámenes con CW aórtico rápido. Siete tenían un PW identificable. Sus cocientes VTI del TSVI/VTI aórtica fueron de **0,125 a 0,250**. En el extremo superior el valor calculado fue 0,24999, limítrofe a la precisión de la medida. El octavo examen carecía de una polilínea PW de TSVI elegible en la búsqueda. Este índice aporta evidencia hemodinámica adicional. La morfología valvular y el diagnóstico individual no recibieron una adjudicación clínica independiente en esta comparación. [Índices y polilíneas por examen](echoxflow/indice-adimensional.json)

## Sensibilidad a la inclinación

En EKO se repitió el mismo barrido de la sonda en cinco posiciones por modalidad. Desde el plano basal, −2° de tilt redujeron la Vmáx CW de 4,17 a 1,26 m/s al salir el rayo central del chorro rápido. Con +2° se obtuvieron 4,24 m/s. En PW un tilt de +4° dio 0,62 m/s al muestrear otra porción del perfil. Al mover la sonda cambian a la vez el ángulo y la región interceptada. Las tiras clínicas incluyen la calibración y la corrección angular registrada por el equipo. Falta una serie con orientaciones 3D conocidas del mismo chorro para medir la caída angular en pacientes. [Once adquisiciones, posiciones y auditoría del rayo](eko/README.md)

## Decisión y verificación

Conservaría la escala de velocidad de ambos casos. El primer ajuste que probaría es aumentar el fondo visible y el relleno del PW a ganancia comparable. Para la forma del CW, separaría el efecto de la adquisición y del método de trazado antes de cambiar el tiempo del pico. La mediana hospitalaria de un grupo seleccionado por alta velocidad no fija la velocidad objetivo de un caso docente. Los resultados actuales quedan como línea basal para repetir esa comparación.

Se verificaron los 279 candidatos contra el catálogo y sus bytes de origen. El lector oficial volvió a abrir las matrices y las polilíneas clínicas. Una segunda adquisición de EKO reprodujo exactamente las once tiras, y la suite del repositorio pasó 519 pruebas, sus calibraciones y la compilación. [Control con el lector oficial](QA.md) · [Reproducir sin conexión](REPRODUCIR.md)

El paquete para la lectura interactiva contiene cinco casos en modo examen y cuatro secuencias con el diagnóstico oculto. Se comprobó en Chromium sin acceso externo. Participación hasta la fecha: **cero ecocardiografistas**. Quedan pendientes la valoración ciega del realismo y la decisión sobre inversiones en 4D o WebGPU. [Protocolo para lectores y coordinación](LECTURA-CIEGA.md)

Los datos clínicos y esta figura derivan de EchoXFlow, de Stenhede, Sulkowska, Orstad, Schirmer y Ranjbar (2026), bajo CC BY-NC-SA 4.0. [Datos, modificaciones y licencia](echoxflow/README.md)
