# Resultados del cine

Chrome 158.0.8127.89 con WebGL2/ANGLE Metal en Apple M5 Max. Se exportaron 126 cines de modo B, 63 por revisión. Cada revisión contiene 2.880 fotogramas de maniobra y 1.188 a pose histórica fija, para un total de 8.136 fotogramas adquiridos. Las máscaras y los tiempos por fotograma se entregan con cada MP4. [Definiciones y reproducción](PROTOCOLO.md) · [Resultados numéricos](resultados.json)

## Maniobras

| Maniobra | Firma alcanzada, basal | Firma alcanzada, final | Deriva máxima del eje que debería quedar fijo, basal / final |
|---|---:|---:|---:|
| A4C → A5C | 10/10 | 10/10 | 3,04° / <0,00001° |
| A4C → A2C | 0/10 | 10/10 | 34,56° / <0,00001° |
| PLAX → PSAX papilar | 0/10 | 10/10 | 22,75° / <0,00001° |

El contacto no se desplazó durante las maniobras. En el candidato se compararon los seis diales y el haz del fotograma final con los del preset de destino en cada caso. La tolerancia angular es 0,0001° y la del origen es 0,00000001 cm. La desviación angular indicada en la tabla es el máximo en todo el recorrido del marcador durante el tilt y de la dirección central del haz durante los giros.

### Dos mesetas del tilt en el caso normal

Recuentos medianos en la malla polar. La primera meseta debe conservar las cuatro cavidades y mostrar el tracto de salida. El extremo más anterior se usa para alinear la adquisición Doppler.

| Inclinación respecto de A4C | VI | VD | AI | AD | TSVI | Válvula aórtica | Raíz aórtica |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0° | 10878 | 3375,5 | 2223,5 | 2850 | 0 | 0 | 0 |
| +4,25° | 11135 | 3698 | 781 | 2127 | 229 | 13 | 550 |
| +8,5° | 9729 | 3731 | 0 | 766 | 275 | 68 | 1197 |

### Reconocedor durante las mesetas

Cuadros en los que la etiqueta del reconocedor coincide con la vista solicitada, sumados en los diez casos. La etiqueta y la presencia de estructuras en los píxeles se evalúan por separado.

| Meseta | Etiquetas coincidentes / cuadros |
|---|---:|
| Primera aparición de A5C | 232 / 250 |
| A5C anterior | 310 / 310 |
| A2C | 310 / 310 |
| PSAX papilar | 308 / 310 |

En la meseta inicial del tilt, 18 de 250 cuadros aún se etiquetaron A4C (4 en disfunción sistólica y 14 en prolapso). Al concluir los dos giros, el único desacuerdo residual fue el rótulo mitral en 2 de 31 cuadros papilares del caso de prolapso. El mismo caso sí cumplió los criterios de la imagen papilar. En insuficiencia aórtica, los 31 cuadros de la meseta final se reconocieron papilares.

## Aparato valvular

Para cada caso y familia, el primer número indica fotogramas con diferencia geométrica de etiqueta. El segundo indica fotogramas con cambio visible de señal en la unión de sus máscaras (al menos tres píxeles con diferencia de cuatro niveles o más). Cada fotograma de una vista se cuenta una vez por familia. Dos vistas pueden cortar el mismo tejido.

| Caso | Fotogramas emparejados | Valvas, geometría / señal | Cuerdas, geometría / señal | Anillos, geometría / señal |
|---|---:|---:|---:|---:|
| Normal — ventana excelente, sinusal 65 lpm | 108 | 12 / 99 | 72 / 59 | 108 / 98 |
| Insuficiencia cardíaca con FE reducida — VI dilatado, IM funcional | 108 | 8 / 94 | 73 / 73 | 105 / 100 |
| Alteración segmentaria inferior e inferolateral (infarto antiguo) | 108 | 12 / 97 | 63 / 59 | 104 / 101 |
| Estenosis aórtica severa con flujo conservado | 144 | 68 / 144 | 70 / 59 | 105 / 108 |
| Miocardiopatía hipertrófica obstructiva con SAM | 108 | 13 / 81 | 47 / 46 | 102 / 94 |
| Prolapso mitral con insuficiencia mitral primaria severa | 108 | 105 / 108 | 72 / 72 | 103 / 86 |
| Hipertensión pulmonar con dilatación y disfunción del VD | 108 | 10 / 96 | 60 / 54 | 103 / 96 |
| Derrame pericárdico severo con signos de taponamiento | 108 | 14 / 94 | 45 / 42 | 103 / 96 |
| Insuficiencia aórtica crónica severa con dilatación del VI | 144 | 48 / 117 | 66 / 65 | 98 / 89 |
| Estenosis mitral reumática severa con dilatación de la AI | 144 | 21 / 120 | 71 / 68 | 74 / 60 |

La comparación anatómica exige posiciones y fases emparejadas, incluso si los presets del paso 3 se abren con otra orientación. En los planos oblicuos de estudio se interceptan las hendiduras entre los festones de la valva posterior. Los resultados detallan los perfiles de cada vista y estructura. Los umbrales cuantifican cambios locales de geometría y presentación, sin inferir que un lector experto identifica cada estructura sin ayudas.

Se verificaron por decodificación los 126 MP4: todos los 8.136 cuadros están presentes y cada cuadro difiere de los demás dentro de su cine. El registro contiene los hashes SHA-256 por archivo. [Integridad de las copias de lectura](verificacion-archivos.json)
