# Luz auricular en la apical de cuatro cámaras

En la insuficiencia aórtica severa de Rodero a −4°, una banda ecogénica penetraba en la región que el revisor dibujó como sangre. La marca corresponde a la variante B del cuadro 113, al 99,4 % del latido, con 20 cm de profundidad y 0 dB de ganancia. El límite del cuadro 107 pertenece a una fase distinta. Ambos se conservan en el visor local.

El corte de tejidos mostraba pared en la parte posterolateral del interior marcado. El sector clínico habitual mostraba además tejido extracardíaco dentro de ese perímetro. Se reconstruyó el techo en las coordenadas materiales de la tomografía, con una transición curva hacia la pared lateral y un espesor muscular exterior. Una redistribución en el cuerpo de la cámara limita el cambio de volumen. Se comprueban la conectividad con las bocas venosas, la orejuela y la inserción mitral. El ajuste conserva los hitos nativos que mueven la cámara y se identifica por la huella del volumen de entrada.

La marca se digitalizó sobre la captura y se registró con el sector original. En el interior se ponderó cada muestra según la fracción de su superficie incluida. La coincidencia de imagen al registrar el cuadro fue 0,9994. En la variante B, la fracción de sangre en el mapa subió de 91,06 % a 99,98 %. En el interior situado a más de 1,5 mm del trazo quedó únicamente sangre. El brillo del modo B se conserva como medida distinta de la identidad del tejido. El corte y el render proceden de la misma anatomía.

La distancia del borde completo del modelo a la línea digitalizada reveló además una prolongación estrecha hacia el surco auriculoventricular lateral. Se acotó el alcance de la cavidad en esa zona conservando las caras nativas de la inserción mitral y de la orejuela. En la variante B el percentil 95 de esa distancia disminuyó de 6,3 a 2,0 mm, y el máximo de 9,6 a 3,2 mm.

## Reproducir la corrección

Usar los volúmenes de 1 mm y el hombro anterolateral generados por el protocolo de la primera ronda. El generador obtiene la curva de techo según las dimensiones auriculares de cada caso. Requiere Python, NumPy y SciPy.

```sh
python3 scripts/preferencias/luz_auricular.py \
  /ruta/volumenes /ruta/superficies-arco/hombro.json /tmp/luz-ai.json
python3 scripts/preferencias/empaquetar_hombro_ct.py \
  /ruta/volumenes /tmp/luz-ai.json src/simulator/anatomy/volume/ctLeftAtrialShoulder.json
node --import tsx --test src/simulator/anatomy/fitCtLeftAtrium.test.ts
```

Para comparar una alternativa experimental, pasar al generador su propia tabla de la unión septal y cargar la salida en ese mismo modelo de estudio. Leer el sector y el mapa de tejidos en las cuatro posiciones del cine. Comprobar el área auricular en los mismos cuadros, la inserción mitral, las bocas venosas y el comportamiento al recortar la cámara con menor profundidad.
