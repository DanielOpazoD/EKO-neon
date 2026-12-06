# Unión del tabique con el techo auricular en A4C centrada

La referencia es la forma elegida en la ronda del cuadro 113. El sector clínico se adquiere a 20 cm y 0 dB, con formación en red y calidad alta. La IAo severa de Rodero vuelve a mostrar una pérdida de borde en el cuadro 19, al 51 % del latido y a 0°. La adquisición de regreso permite comprobar el mismo gesto en el cuadro 144, al 50 %. El trazo rojo se evalúa exclusivamente en el cuadro y la inclinación donde se dibujó.

El corte registrado del volumen muestra músculo auricular delgado y una desembocadura pulmonar en el tramo posteromedial. Las tres variantes modifican la unión en el volumen telediastólico. Una traslada el hombro y aplana el fondo, otra curva la bóveda y una tercera gira la inserción en profundidad. Una pequeña manga rígida acompaña a cada orificio en su recorrido. Fuera de la manga, el desplazamiento se integra suavemente en el tejido. La consola recalcula las normales y las distancias del modelo. El término difuso en el músculo depende de la incidencia y de la posición respecto a la pared común y el ostio pulmonar. Las venas y la sangre conservan sus propiedades acústicas.

Para repetir la matriz desde este repositorio, con las dependencias de la consola y NumPy y SciPy instalados, ejecuta lo siguiente en una carpeta de salida nueva. La captura utiliza Chromium con WebGL2 y la instalación local de Playwright.

```sh
python3 scripts/preferencias/capturar_techo_central.py /ruta/a/la/salida
```

Se puede reutilizar el volumen nativo ajustado de cada caso mediante `--volumenes`. Con `--orden` y la clave local de letras, el mismo script compila tres consolas interactivas con la posición de la sonda del cuadro 19.

La comparación comprende diez casos, dos anatomías, 0°, +4°, −4° y regreso a 0°. Se exige igualdad de sonda, fase y ajustes en los cuatro recorridos. La vuelta se compara con su propio original. Las áreas se releen en las mismas máscaras polares que usa la consola. Se comprueba además la apertura individual de las cuatro venas y la integridad del tabique junto a la aurícula derecha y la inserción mitral.

`auditar_techo_central.py` sigue el arco septal y distal de la AI en el corte A4C orientado de forma habitual. Sobre las normales al borde compara el músculo visible con la sangre adyacente y excluye la boca venosa. El tramo tenue es el recorrido muscular continuo con menos de 12 niveles de contraste en una escala de gris de 0 a 255. Es una métrica descriptiva del simulador. Los cines sin guías permiten juzgar las protuberancias, el movimiento, la relación con la otra aurícula y los ecos dobles que una cifra aislada puede ocultar.

El pronóstico del revisor se fijó antes de consultar al segundo lector. El visor local conserva por separado las claves y la lectura por serie. [Compromiso de la ronda](pronostico.sha256)
