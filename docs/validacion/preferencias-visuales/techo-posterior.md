# El techo posterior de la AI en A4C

En el sano Rodero a −4°, la pared desciende en diagonal desde la inserción mitral y acaba en un vértice estrecho. La cuña se acentúa entre el 29 y el 58 % del latido. En el plano central se distingue una superficie más ancha. El modelo sitúa el corte a unos 14 mm del centro de la aurícula a −4° y a unos 6 mm al volver al centro alrededor del 40 % del ciclo. La oblicuidad explica parte del aspecto y del área menor.

Las tres propuestas se construyen en el volumen tridimensional de Rodero a partir del hombro lateral estudiado en la ronda anterior. Una transporta secciones vecinas para ensanchar el hombro posterior. Otra une el cuerpo y el techo mediante una cúpula elipsoidal. La tercera deforma el techo oblicuo en los ejes lateral y longitudinal. El espesor de pared se recompone en milímetros y cada superficie se renderiza con el mismo motor acústico y las mismas referencias cinemáticas. La anatomía analítica sirve de control común. El simulador clínico conserva su configuración de publicación durante la votación.

## Comparación en cine

El original y las tres opciones se adquirieron con la misma trayectoria y los mismos tiempos en WebGL2 acelerado por Metal, con profundidad de 20 cm y ganancia de 0 dB. Por versión se registraron 3.016 cuadros y se seleccionó un latido completo en cada una de las 80 posiciones. El visor recoge 956 cuadros a 15 por segundo. Para el sano Rodero se incluye un cine de cuatro columnas que sitúa el original y las tres formas en el mismo instante.

| Sano Rodero a −4° | Original | Tres propuestas, intervalo |
|---|---:|---:|
| Ancho del techo / ancho basal en el cuadro 116, al 43,5 % | 0,43 | 0,58–0,88 |
| Área automática de la AI en el cuadro 117 | 8,94 cm² | 10,65–11,01 cm² |
| Área de la AI al regresar al centro | 15,09 cm² | 15,18–15,57 cm² |

La anchura distal se promedia entre el 72 y el 86 % de la altura de la luz y la proximal entre el 12 y el 30 %. Se midieron del mismo modo seis contornos expertos de CAMUS, de tres personas en telediástole y telesístole. Su cociente fue 0,85–0,97. Esos planos clínicos orientan la comparación de forma. La oblicuidad, la fase y el tamaño de muestra limitan su comparación directa con este corte. [CAMUS, CREATIS](https://www.creatis.insa-lyon.fr/Challenge/camus/databases.html)

La FE monoplana del VI, la FAC del VD y el área de la AD coincidieron con la referencia en cada posición medible. Los estados de aceptación o rechazo coincidieron en los 80 registros. El área de la AI mostró su mayor cambio en el caso con FE reducida e IM funcional a −4° (4,07 cm²). El sano siguió dando un área parcial a −4° que la consola aceptó. El plano dirigido para cuantificar la AI debe recoger su extensión máxima. [Cuantificación de cámaras, ASE/EACVI](https://www.asecho.org/wp-content/uploads/2016/02/2015_ChamberQuantificationREV.pdf#page=25)

En las 30 reconstrucciones se conservaron las caras de contacto de las cuatro venas pulmonares, la orejuela y las inserciones mitrales con la masa principal de sangre. La edición más próxima al tabique quedó a 6,16 mm. El volumen de sangre 3D varió entre −0,01 y +2,02 %. Los 1.508 cuadros analíticos readquiridos y sus mapas de tejido coincidieron con la referencia. La verificación reproduce los tiempos individuales de cada caso. La FAC del taponamiento analítico presenta una diferencia centro–regreso de 14,79 puntos ya presente en la adquisición original.

En la insuficiencia aórtica severa de Rodero a −4°, cuadro 101, una de las propuestas conserva un techo estrecho, con cociente 0,43 frente a 0,35 en el original. En el sano queda por resolver la pérdida de definición de la unión del techo con el tabique a mitad del latido. El lector independiente recibió únicamente los cuadros sintéticos consecutivos y el sector completo bajo códigos propios. La preferencia, el orden y el pronóstico se revelan en el registro local al votar.

## Reproducción

La referencia usa el perfil `hombro` de la primera ronda reconstruida. Requiere la revisión de EKO `5b584a578ef33ab86c2b3ba1144d6ae61a1fea63` y las dependencias de captura descritas en el [protocolo de rondas](README.md). Desde la raíz del repositorio, `primera` y `segunda` representan carpetas de trabajo. La salida de captura se crea en una carpeta nueva.

```sh
python3 scripts/preferencias/capturar_posterior.py \
  --base primera/capturas/hombro --volumenes primera/volumenes \
  --seleccion primera/superficies/hombro.json --salida segunda
python3 scripts/preferencias/cines_ai.py \
  --base primera/capturas/hombro --variants segunda/capturas \
  --key segunda/orden-privado.json --media segunda/medios/r003 --meta segunda/matriz.json
python3 scripts/preferencias/auditar_techo.py \
  --base primera/capturas/hombro --variantes segunda/capturas \
  --orden segunda/orden-privado.json --volumenes primera/volumenes \
  --seleccion primera/superficies/hombro.json --tablas segunda/superficies --salida segunda/evidencia
```

La captura readquiere los diez controles analíticos y comparte esos mismos cuadros entre las tres columnas. En Rodero se readquiere cada forma por separado. La auditoría vuelve a abrir los volúmenes completos, comprueba la continuidad de cada desembocadura con la sangre de la AI y mide el techo en los cines. Los identificadores visuales se sortean en cada ejecución.
