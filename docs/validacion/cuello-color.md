# El cuello del chorro en color durante el latido

En PLAX Rodero con insuficiencia aórtica severa, la sonda centrada atravesaba la abertura entre las cúspides. Antes de la corrección, el color atribuible a la regurgitación faltaba en los 12 cuadros diastólicos con flujo de las dos pasadas centrales. Tras situar el flujo en los bordes libres de las cúspides aparecía en 12/12, a una distancia mediana de 0,97 mm del centro del orificio. En la anatomía analítica esa distancia pasó de 2,67 a 0,25 mm. La medición incluye la distancia fuera del plano. El recorte muestra el mismo cuadro diastólico antes y después. [Cuadro ampliado](cuello-color/orificio.jpg) · [Resultados por caso, válvula, anatomía y posición](cuello-color/geometria.csv)

El modelo de flujo empezaba en el anillo analítico. Rodero desplaza y orienta su válvula según el anillo segmentado en la tomografía y la deforma con el latido. Además, la sangre entre el borde libre y el anillo aún puede llevar la etiqueta de raíz aórtica aunque ya haya cruzado el orificio hacia el VI. El campo corregido usa la sección de los extremos libres y la dirección de la raíz en esa fase. La convergencia y el chorro se distinguen por el lado del orificio. A 1 mm hacia el VI, un control independiente en el volumen de fin de diástole exigía 1,86 m/s y encontraba cero en la revisión anterior.

## Adquisición y lectura

Se adquirieron 1.576 pares de cuadros de producción en WebGL2 sobre Apple M5 Max, con los 10 casos, las anatomías analítica y Rodero, A4C mitral y PLAX aórtico. Cada secuencia recorrió centro, +4°, −4° y regreso en un reloj continuo. En cada estación, dos consolas compartieron el estado 3D, la hemodinámica, la fase, la sonda y las semillas. En la segunda se silenció únicamente la fuente regurgitante que se estaba midiendo. Así, la eyección, el llenado, el aliasing y el color de otras estructuras se conservan como controles. El sano no mostró diferencias atribuibles a regurgitación mitral ni aórtica. En el prolapso Rodero se pudo medir el cuello en los nueve cuadros centrales con regurgitación de ambas adquisiciones.

Para localizar la señal se requiere un grupo conectado de píxeles cromáticos en el lado receptor con al menos 0,012 cm² o cuatro píxeles. La distancia se mide contra la referencia valvular 3D proyectada sobre el cuadro, incluyendo el desplazamiento fuera del plano. Se registra por separado la presencia de color hasta 1,6 cm aguas abajo y la detección dentro de 5 mm del orificio. Este umbral sirve para auditar la continuidad. La anchura clínica de la vena contracta requiere otra medición. Al inclinar puede quedar visible únicamente la porción distal.

Se fijaron la espiración, profundidad de 18 cm, 2,5 MHz, ganancia 0 dB, Nyquist ±0,68 m/s y sin inversión. El reloj de cada línea incluye su posición en el barrido de la caja. El cese se determina por interpolación del umbral de 1 mL/s de la fuente en su tabla de flujo y se contrasta con la velocidad local en sangre a 1,8 mm del orificio. El instante de un cambio en la imagen queda acotado por cuadros adquiridos consecutivos. En el prolapso se conserva el patrón sistólico propio de este caso y en la insuficiencia aórtica, su regurgitación diastólica. [Recomendaciones ASE sobre regurgitación valvular](https://www.asecho.org/wp-content/uploads/2017/04/2017VavularRegurgitationGuideline.pdf)

## Reproducción

Con Vite sirviendo cada revisión en localhost, usar los mismos archivos de adquisición en ambos checkouts. Las variables `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` apuntan a Playwright y a Chrome con Metal. La comparación gráfica usa Pillow y FFmpeg.

```sh
node scripts/replayColorJet.mjs http://127.0.0.1:44632 build/color/antes
node scripts/replayColorJet.mjs http://127.0.0.1:44631 build/color/despues
python3 scripts/auditColorJet.py build/color/antes build/color/despues build/color/resultados
python3 scripts/renderColorJet.py build/color/antes/aortic-regurgitation-severe/rodero/ar build/color/despues/aortic-regurgitation-severe/rodero/ar build/color/ia-rodero.mp4 --still 4
```

Los argumentos opcionales del capturador son casos, anatomías, persistencia, válvulas y adquisición (`standard` o `rapid`). La rápida estrecha la caja y usa el nivel de calidad medio. Permite distinguir el intervalo entre adquisiciones de la duración del barrido de color. Los JSON guardan las poses, el orificio independiente, el caudal, la apertura de la válvula y cada cuadro. Los CSV conservan latidos y estaciones con visibilidad insuficiente.

## Persistencia y desaparición del flujo

En la válvula aórtica Rodero encontramos una segunda discrepancia con la geometría ya corregida. Al seleccionar un 1 % de persistencia, la imagen seguía mostrando el cuello hasta 146 ms después del cese. La retención del filtro al faltar un paquete tenía un término fijo que conservaba aproximadamente el 45 % de la potencia del eco anterior incluso con un ajuste muy próximo a cero. Ahora esa retención se aproxima a cero con el control. La misma regla opera en CPU y en el paso diferido WebGL2. La prueba de regresión conserva el comportamiento de una pérdida aislada de paquete en flujo débil.

| Persistencia | Primer cuadro limpio antes | Primer cuadro limpio después |
| --- | --- | --- |
| 0 % | 47–81 ms | 47–81 ms |
| 1 % | 164–229 ms | 47–81 ms |
| 35 % | 164–229 ms | 81–146 ms |
| 70 % | 214–247 ms | 214–247 ms |

Los intervalos resumen cuatro ceses centrales de la insuficiencia aórtica severa en Rodero. El barrido de la caja rápida duró 30,8 ms y la mediana entre imágenes adquiridas fue de 83 ms. Para atribuir color residual se exigieron píxeles cromáticos contiguos a menos de 5 mm del orificio, grises en la consola gemela sin esa fuente. En el 1 % corregido, el primer cuadro posterior al cese ya estaba limpio en las cuatro observaciones. Al 35 %, el último cuadro con residuo se registró hasta 63 ms después del cese. El alumno puede ver la imagen anterior hasta que el ecógrafo presenta la siguiente.

Con el 35 %, el cuello aórtico apareció entre 7 y 118 ms después del inicio del flujo en los cuatro nacimientos observables en Rodero. En el prolapso mitral de la misma anatomía apareció entre 4 y 70 ms, y el primer cuadro limpio llegó entre 43 y 59 ms después del cese. A −4° dejó de verse el cuello mitral del prolapso, a una distancia mediana de 7,8 mm del plano durante el flujo en la adquisición estándar. Volvió a verse al recentrar la sonda. Estos son tiempos del simulador y de la adquisición elegida.

El capturador también registra la señal distal y las transiciones sin un cuadro de referencia suficiente. Para reproducir la comparación de persistencia, guardar los pares de cada ajuste bajo `tiempos-0`, `tiempos-0.01`, `tiempos-0.35` y `tiempos-0.7` para el filtro anterior, y con el prefijo `final-` para el corregido. Ambos se ejecutan sobre la geometría registrada. Después ejecutar `python3 scripts/compareColorPersistence.py build/color build/color/resultados`. [Transiciones observadas](cuello-color/transiciones.csv) · [Cuadro de eyección con el filtro al 1 %](cuello-color/persistencia.jpg)
