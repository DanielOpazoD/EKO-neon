# Morfología de la aurícula izquierda en los diez casos

La geometría analítica tiene un techo convexo y una pared posterior que se curva a ambos lados de la aorta descendente. El diámetro anteroposterior, el volumen máximo y la excursión del anillo de cada caso determinan sus dimensiones. En el taponamiento se limita el cambio posterior para conservar la relación con el seno oblicuo y el saco pericárdico. Las curvaturas y la respuesta al derrame son aproximaciones geométricas.

En Rodero, la longitud del VI fijaba la escala de toda la TC y la AI seguía únicamente el cambio relativo del ciclo. Eso daba una AI de 107,5 mL en el caso sano. Ahora se adapta en tres dimensiones la cavidad reconstruida en telediástole. El ajuste conserva las inserciones mitrales y los tejidos vecinos, y mueve la pared, la orejuela y los manguitos venosos de forma continua. El recuento de volumen utiliza solo la sangre del cuerpo auricular. La TC media procede de adultos sanos y cada patología es una adaptación sintética. [Rodero y cols., 2021](https://doi.org/10.1371/journal.pcbi.1008851)

## Volumen tridimensional

Se integró el clasificador de producción en una rejilla independiente de 1,6 mm, en telediástole y 4 ms antes de la apertura mitral. La tabla recoge el segundo instante. El objetivo de cada caso es su volumen máximo nominal. Todas las cavidades quedaron dentro del dominio de integración.

| Escenario | Objetivo (mL) | Analítico (mL) | Rodero anterior (mL) | Rodero actualizado (mL) |
|---|---:|---:|---:|---:|
| Sano | 52 | 51,7 | 107,5 | 51,5 |
| IC con FEVI reducida e IM funcional | 98 | 94,9 | 129,3 | 94,8 |
| Infarto inferior antiguo | 56 | 55,3 | 108,3 | 55,5 |
| Estenosis aórtica severa | 78 | 76,5 | 109,5 | 73,5 |
| Miocardiopatía hipertrófica obstructiva | 74 | 73,0 | 96,3 | 72,7 |
| Prolapso mitral con IM primaria | 86 | 83,6 | 112,8 | 82,7 |
| Hipertensión pulmonar con disfunción del VD | 46 | 46,6 | 72,6 | 43,7 |
| Derrame pericárdico con taponamiento | 42 | 42,9 | 79,1 | 41,9 |
| Insuficiencia aórtica severa | 62 | 59,7 | 129,0 | 61,9 |
| Estenosis mitral severa | 98 | 96,2 | 88,3 | 93,0 |

El error absoluto medio frente al objetivo pasó de 36,0 a 2,1 mL en Rodero y de 1,7 a 1,5 mL en el analítico. La mayor diferencia individual en la revisión fue de 5,0 mL, en Rodero con estenosis mitral. La componente conexa principal contenía al menos el 99,8 % del volumen en los 40 muestreos. El CSV incluye ambas fases y el volumen indexado por superficie corporal.

## Contornos en cine

Se adquirieron 80 cines por versión con WebGL2 físico sobre Apple M5 Max. Cada combinación de caso, anatomía y vista contiene 19 fotogramas con la sonda quieta y siete con inclinación de −4° a +4°. A4C, A2C y A3C emplearon 20 cm de profundidad. PLAX empleó 16 cm. El sector fue de 80°. El formador, la ganancia y la resolución se conservaron entre versiones.

- Antes de la intervención, la AI llegaba al límite del sector en PLAX en 12 de las 20 combinaciones de caso y anatomía. Tras ajustar la dirección del sector dentro del plano, el borde auricular quedó dentro en los 2.080 fotogramas de las cuatro vistas. La sonda conserva su posición y el eje corto medio se obtiene con el giro de 90°.
- La línea verde agua es la que proporciona el trazador apical del simulador cuando encuentra las inserciones mitrales. El ámbar muestra la frontera de la cavidad en la sección adquirida. Los vídeos permiten distinguir ambas incluso cuando la mitral está abierta o la sonda se inclina. La medición formal se realiza en A4C y A2C al final de la sístole ventricular.
- En las 40 automediciones apicales, los polígonos cubrieron entre el 96,86 % y el 99,98 % de la superficie ocupada por la etiqueta de AI. Entre el 98,34 % y el 99,98 % de la superficie trazada pertenecía a esa etiqueta. Ninguna incluyó el centro de una muestra de orejuela ni de vena pulmonar. El menor solapamiento ocurrió en A2C de Rodero con insuficiencia aórtica. En ese cuadro, 78 de las 79 muestras omitidas quedaban del lado ventricular de la recta entre ambas inserciones mitrales. Estas métricas se refieren a la segmentación del simulador y a su resolución espacial.
- El ensayo adicional con distintas profundidades, zoom y sector evaluó 106 adquisiciones. Aceptó 79 y rechazó 27. Los contornos aceptados del modelo analítico superaron el 97 % de cobertura y precisión. En la consola del paquete se ejecutaron los dos botones de medición en los diez casos.
- En 40 comparaciones independientes de CPU y WebGL2 coincidieron las 60.645 muestras de cavidad y 8.783 de las 8.784 muestras de pared auricular.

## Referencias humanas

El cierre del trazo entre las inserciones mitrales y la exclusión de la orejuela y las venas pulmonares siguen las recomendaciones de cuantificación de cámaras. [ASE/EACVI, 2015](https://www.asecho.org/wp-content/uploads/2016/02/2015_ChamberQuantificationREV.pdf#page=25)

Se examinaron 40 contornos manuales de los primeros diez estudios consecutivos de CAMUS, en A4C y A2C en ambas fases. En dos estudios se inspeccionó también el contorno sobre la ecografía original. Como descriptor de forma se midió la anchura al 80–90 % del eje definido por los centroides VI→AI, dividida por la anchura máxima. En telesístole, entre los contornos humanos que quedaban dentro del rectángulo de imagen, la mediana fue 0,83 en A4C (7 estudios) y 0,85 en A2C (6 estudios). En el modelo analítico las medianas fueron 0,69 y 0,78. La región superior del modelo todavía resulta más estrecha en esta comparación. Los estudios humanos y los escenarios simulados no están emparejados por patología. El paquete contiene únicamente anatomía sintética y el atlas Rodero distribuido por el proyecto. La revisión humana ciega de estos cambios queda pendiente. [Protocolo de CAMUS](https://www.creatis.insa-lyon.fr/Challenge/camus/evaluation.html) · [S. Leclerc, E. Smistad, J. Pedrosa, A. Ostvik y cols., IEEE TMI 38(9), 2198–2210, 2019](https://doi.org/10.1109/TMI.2019.2900516)

## Navegador 3D y rendimiento

El navegador genera las superficies con la anatomía seleccionada y representa por separado el límite externo y la cavidad. Al congelar un cuadro utiliza la anatomía registrada en él. Se corrigió también la máscara del plano de corte. Three.js duplicaba el plano al clonar los materiales de la máscara, de modo que el relleno continuaba en el plano inicial mientras el resto de la malla seguía a la sonda.

Se verificaron 40 cortes renderizados por el navegador, en dos fases y ambas anatomías. Se comparó el número de píxeles de la cavidad con el área de intersección calculada sobre los triángulos de la malla, usando la misma cámara y el mismo plano. La diferencia máxima fue del 0,72 %. El atlas local incluye 80 vistas 3D y diez vídeos con los cuatro cortes ecográficos.

En A4C se midió el tiempo por fotograma con el caso sano y el de insuficiencia cardiaca. Se alternaron las versiones en orden anterior, actual, actual y anterior. Tras calentar el render se midieron 176 cuadros por anatomía y versión. La mediana y el percentil 95 fueron 5,5 y 6,9 ms en el analítico, frente a 5,7 y 7,3 ms antes. En Rodero fueron 15,0 y 20,8 ms, frente a 14,5 y 20,8 ms antes. La preparación mediana de Rodero pasó de 3,49 a 3,63 s en este equipo.

## Reproducción local

Desde la raíz del repositorio, con Chromium, Playwright, ffmpeg y Python con NumPy, SciPy, Matplotlib y Pillow. `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` permiten indicar instalaciones locales. Los capturadores requieren WebGL2 físico con ANGLE Metal en macOS. Las carpetas de entrada deben corresponder a versiones identificadas, con el mismo protocolo de adquisición.

```sh
node scripts/captureAtrialMorphology.mjs "$DESPUES" .
node --import tsx scripts/verifyAtrialShape3d.ts "$DESPUES"
node scripts/captureAtrialNavigator.mjs "$INFORME"
node --import tsx scripts/verifyAtrialCoverage.ts "$INFORME/cobertura.json"
python scripts/renderAtrialMorphology.py "$ANTES" "$DESPUES" "$INFORME"
```

Para reproducir el estado previo, adquiera los cines con la copia de referencia como segundo argumento y ejecute allí el integrador 3D. Para el contraste opcional con CAMUS, el último comando acepta `--camus` y una carpeta con las máscaras NIfTI autorizadas para investigación, con nibabel instalado. El atlas se abre mediante `index.html` dentro de la carpeta de informe.
