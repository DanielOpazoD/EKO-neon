# La unión septal del techo en la consola habitual

El trazo corresponde al cuadro 113 en la insuficiencia aórtica severa, Rodero, A4C a −4°, al 99,4 % del latido. En la consola de la revisión `37951fe`, el punto más alejado queda junto a la unión del tabique y el techo. El borde del corte tisular sobrepasa la tinta en 5,92 mm. La luz del volumen también se prolonga en ese lugar. Se usaron los tres cines humanos A4C de CAMUS como referencia cualitativa de movimiento. El dibujo del revisor es la referencia cuantitativa únicamente en su plano y fase. [CAMUS](https://www.creatis.insa-lyon.fr/Challenge/camus/databases.html)

La ronda compara una unión de radio corto, una sección oval con curvatura continua y una pared oblicua construida con secciones interpoladas. Cada superficie se ajusta en el volumen tridimensional de cada caso. Se conserva la conectividad del reservorio con las venas, la orejuela y la mitral. Las tres usan el mismo ajuste de dispersión en tejido de la unión septal, calculado con la separación de las paredes después del ajuste auricular. La incidencia del haz, la respuesta espacial y el moteado siguen actuando. Se readquirió por separado un control con la geometría modificada y la acústica original.

## Reproducción

Desde el repositorio, con sus dependencias de Node instaladas, Chromium con WebGL2 por hardware, Playwright y Python con NumPy y SciPy, ejecutar lo siguiente. La salida debe ser una carpeta nueva. Si Playwright reside fuera del proyecto, indicar su módulo en `PLAYWRIGHT_MODULE`.

```sh
python3 scripts/preferencias/capturar_esquina.py /ruta/de/trabajo/esquina
```

Se reproducen el control de sonda central guardado por caso y anatomía, un latido completo en las cuatro posiciones y la adquisición a 20 cm, 0 dB y 15 Hz. El recorrido pasa por 0°, +4°, −4° y vuelve a 0°. La fuente clínica de comparación está fijada por revisión. El exportador obtiene las etiquetas nativas anteriores a la tabla del techo. Cada tabla comprueba la huella del volumen que recibe. Las tres reconstrucciones se aplican en una copia de la consola.

## Comprobaciones del visor

El punto de partida es el original de la consola habitual. El visor permite revisar sector, detalle y corte anatómico a la misma fase. La distancia se calcula desde el endocardio del corte central hasta el píxel más cercano de la tinta y en sentido inverso. La esquina se evalúa en el sector nativo con x menor que 252 e y mayor que 215 dentro del recorte registrado. Se informa también del peor punto de todo el contorno. Los máximos del arco dependen de la resolución nativa de 0,63 mm por píxel. El interior de la marca se mide con cobertura fraccionaria, excluyendo la tinta.

Cuando el revisor pide continuar una ronda pendiente, el manifiesto público de la siguiente puede indicar el identificador anterior en `continua`. Ambos votos permanecen independientes. La elección se hace en el visor y revela la predicción y la lectura por serie. [Compromiso previo de esta ronda](pronostico.sha256)

Las consolas interactivas se compilan con `scripts/preferencias/consolas_esquina.py`, pasando las carpetas del original, tablas, archivo de orden privado y carpeta nueva de salida. El prefijo de publicación se puede indicar con `--prefijo`. Cada consola abre con la sonda del cuadro 113 y el latido en marcha. La fase exacta se compara en los cines sincronizados.
