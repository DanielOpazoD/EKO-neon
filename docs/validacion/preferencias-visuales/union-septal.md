# Unión del tabique interauricular con el techo de la AI en A4C

El cuadro 107 de la insuficiencia aórtica severa de Rodero, a −4° y al 51,8 % del latido, abre la revisión. En el eco original se pierde el lado septal de la AI al seguirlo hacia el techo. El corte 3D conserva tejido entre las dos aurículas. La comparación usa como original el hombro posterior elegido en la ronda anterior.

Las tres alternativas mueven las dos caras de la pared y los reservorios contiguos con una transformación común en las coordenadas del volumen telediastólico. Una gira progresivamente el extremo septal hacia la AI. Otra eleva el techo y acorta la bóveda. La tercera curva el tramo medio hacia la AD y devuelve el extremo distal hacia el techo. Un campo de velocidad de divergencia nula distribuye el desplazamiento entre secciones vecinas. Antes de renderizar se comprueban los contactos de la sangre con los anillos, las desembocaduras y la orejuela. El volumen de AI y AD cambia como máximo un 0,41 % después de discretizar las 30 reconstrucciones.

Se recalcula la distancia a la partición desplazada. Las tres variantes comparten un ajuste empírico de la dispersión difusa en tejido de la inserción posteroseptal cuando el haz es tangente. El motor conserva la dependencia con el ángulo, el moteado, la atenuación y el espesor del haz. Una toma adicional en la geometría de giro permite comparar el retorno acústico manteniendo la máscara de tejidos idéntica.

## Comparación y límites

En cada uno de los diez casos y las dos anatomías se registra el sector con el mismo control de sonda y los mismos tiempos a 0°, +4°, −4° y de regreso. Se adquieren 3.016 cuadros por versión en WebGL2 físico a 20 cm y 0 dB. El visor presenta 80 latidos completos y 956 cuadros sincronizados por versión a 15 Hz. La anatomía analítica es un control común readquirido. El estado de la consola, las áreas auriculares en los mismos cuadros, la FE del VI y la FAC del VD se registran junto con el plano. Una segunda adquisición a 12 cm comprueba cómo responde la consola al recortar el techo.

La diferencia de gris entre pared y sangre se calcula en el modo B mediante tres muestras a cada lado de la interfaz a lo largo de su normal en el tramo septal. La distancia de forma resume el percentil 90 de las distancias en ambos sentidos entre bordes de las propuestas en el tramo septal y el techo adyacente. Movimiento de superficie, contraste de píxeles y juicio ciego se pueden consultar por separado en la evidencia local. El corte y el eco sintéticos comparten la anatomía que los genera. Tres secuencias apicales humanas de CAMUS sirven de referencia cualitativa de la variación de visibilidad durante el latido. [CAMUS, CREATIS](https://www.creatis.insa-lyon.fr/Challenge/camus/databases.html)

En el primer ensayo ciego apareció una segunda línea que atravesaba el fondo de la AI en la propuesta más profunda. Al aislar el plano central con la misma geometría, bajó el brillo dentro de la sangre en los 13 cuadros. Se sustituyó ese bolsillo por un arco con retorno distal y se volvió a sortear la terna. Las dos huellas SHA-256 identifican el pronóstico de cada lectura. La predicción y el informe del lector se revelan en el visor después de votar. [Sello del ensayo](union-septal/ensayo-previo.sha256) · [Sello de la ronda](union-septal/pronostico.sha256)

## Reproducción

Se necesitan las capturas y los volúmenes nativos de las dos rondas anteriores, Chromium con aceleración WebGL2, FFmpeg y las dependencias de captura. `primera` y `segunda` corresponden a las salidas del [estudio del hombro posterior](techo-posterior.md). La referencia es la carpeta de la forma `hombro` de la segunda ronda, con las dos anatomías. La receta de captura utiliza la revisión del motor que originó esos cuadros. Desde la raíz del proyecto se pueden generar los volúmenes, adquirir las tres alternativas y ejercer el control de profundidad con los siguientes comandos.

```sh
python3 scripts/preferencias/union_septal.py primera/volumenes segunda/superficies/hombro.json ronda/superficies
python3 scripts/preferencias/capturar_union.py segunda/capturas/hombro ronda/superficies ronda/fuentes ronda/capturas
python3 scripts/preferencias/capturar_union.py segunda/capturas/hombro ronda/superficies ronda/fuentes ronda/recorte --profundidad 12
```

Para reproducir la votación se usa el orden privado de esa ronda. En una ronda nueva se sortean los tres nombres `giro`, `boveda` y `arco` entre A, B y C. Se puede readquirir el control con las fuentes que creó la segunda ronda.

```sh
export EKO_REPLAY_CINE="$PWD/segunda/capturas/hombro"
export EKO_CINE_CONSOLE_PRESET=1 EKO_CINE_QUALITY=high EKO_CINE_DEPTH_CM=20 EKO_CINE_GAIN_DB=0
node segunda/fuente-hombro/scripts/captureAtrialMorphology.mjs ronda/control segunda/fuente-hombro "" rodero rv-wall a4c
node segunda/fuente-control-analitico/scripts/captureAtrialMorphology.mjs ronda/control segunda/fuente-control-analitico "" analytic rv-wall a4c
python3 scripts/preferencias/cines_ai.py --base segunda/capturas/hombro --variants ronda/capturas --key ronda/orden.json --media ronda/medios --meta ronda/matriz.json
python3 scripts/preferencias/auditar_union.py segunda/capturas/hombro ronda/capturas ronda/control ronda/orden.json ronda/bordes.json
node --import tsx scripts/preferencias/releer_union.mjs segunda/capturas/hombro ronda/capturas ronda/orden.json ronda/cuadros-fijos.json
```
