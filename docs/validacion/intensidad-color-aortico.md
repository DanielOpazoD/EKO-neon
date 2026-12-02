# Visibilidad de la insuficiencia aórtica severa en Doppler color

En PLAX, el chorro diastólico de Rodero se fragmentaba en puntos. A los 520 ms del latido, el caudal era de 162 mL/s. El cuello estaba en el lugar correcto. Buena parte de la sangre que pasaba por él desaparecía en el detector porque un espectro ancho reduce la autocorrelación de pulsos sucesivos. [Mismo cuadro antes y después](intensidad-color-aortico/plax.jpg) · [Latido y maniobra completos](intensidad-color-aortico/plax.mp4)

La revisión anterior exigía que un paquete poco coherente llegara a 2,5 veces el umbral de escritura, sin considerar cuánta potencia había sobrevivido al filtro de pared. Ahora se miden la energía recibida y la que queda después del filtro, sobre las mismas ocho pulsaciones y la misma celda. En la banda de paso, el receptor usa la envolvente de potencia de la sangre con señal suficiente respecto del ruido. La transición se calibró en el simulador entre 6 y 10 veces la potencia del ruido. Los ecos que el filtro suprime siguen sujetos al rechazo de fondo. El modo M color comparte el detector.

La GPU conserva en 32 bits la velocidad y la dispersión con las que sintetiza los ocho pulsos. En el PLAX de insuficiencia aórtica, a la fase 0,56 del latido, esto redujo la diferencia máxima frente a CPU de 0,01363 a 0,00015 m/s en Metal. La prueba de paridad también pasó en Linux.

## Qué se midió

Los dos simuladores adquieren el mismo latido, uno con todas las fuentes y el otro con la regurgitación seleccionada silenciada. En sangre, entre 0,05 y 2,5 cm hacia el ventrículo desde el orificio aórtico 3D, se seleccionan las muestras donde la fuente aporta al menos 0,5 m/s de velocidad axial. Se comprueba el píxel mostrado en cada posición. El criterio visible exige una diferencia de 80 niveles entre los canales RGB más y menos intensos y un cambio de al menos 22 niveles frente al cuadro con la fuente silenciada. El porcentaje mide visibilidad en el simulador. Cuenta muestras polares y un píxel puede representar más de una muestra.

| Anatomía, vista y ajustes | Antes | Después |
| --- | ---: | ---: |
| Rodero, PLAX centrado para el informe anterior | 28,0 % | 89,7 % |
| Analítica, PLAX centrado para el informe anterior | 47,2 % | 94,0 % |
| Rodero, PLAX canónico con la caja de la consola | 15,5 % | 88,7 % |
| Rodero, A5C canónica con la caja de la consola | 38,6 % | 93,3 % |
| Rodero, A3C canónica con la caja de la consola | 16,6 % | 59,6 % |

La tabla reúne los cuadros con regurgitación de la primera y la última pasada por el centro. La ganancia era de 0 dB, el límite de Nyquist de ±0,68 m/s y la persistencia de 35 %. Con la sonda reorientada directamente al orificio desde A5C Rodero, la energía recibida fue mucho menor y sólo el 0,2 % del núcleo cumplió el criterio. El plano puede mostrar la porción distal sin captar el cuello. Los diez casos, las dos anatomías y las cuatro estaciones quedan registrados en la [tabla por caso y posición](intensidad-color-aortico/casos.csv).

En la prueba temporal de Rodero, el primer cuadro limpio tras el cese volvió a aparecer a los 47–81 ms con persistencia del 1 % y a los 81–146 ms con el 35 %. Se emparejaron las cuatro transiciones centrales. En el sano se comprobaron ambas válvulas durante 176 cuadros. El control pareado conservó el flujo fisiológico y detectó cero cuadros atribuibles a regurgitación.

El vídeo clínico de *CASE* muestra cómo se siguen el origen diastólico y la expansión hacia el VI. El ejemplo publicado tiene una raíz muy dilatada y sirve para reconocer ese patrón. La ecogenicidad y el mapa de color dependen del equipo, la escala y la proyección. Para graduar la insuficiencia hacen falta otros parámetros. [Vídeo clínico 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9120853/) · [Guía de la British Society of Echocardiography](https://pmc.ncbi.nlm.nih.gov/articles/PMC11773781/)

## Reproducción

Servir cada revisión por Vite. Con Chrome sobre Metal y las variables `CHROMIUM_EXECUTABLE` y `PLAYWRIGHT_MODULE`, ejecutar el capturador de la revisión nueva sobre ambas URL. `signal` reproduce la sonda y caja del informe anterior. `signal-canonical` usa la sonda, profundidad y caja de la vista al entrar desde la consola.

```sh
node scripts/replayColorJet.mjs http://127.0.0.1:44642 build/antes aortic-regurgitation-severe analytic,rodero 0.35 plax,a3c,a5c standard signal
node scripts/replayColorJet.mjs http://127.0.0.1:44641 build/despues aortic-regurgitation-severe analytic,rodero 0.35 plax,a3c,a5c standard signal
python3 scripts/renderColorJet.py build/antes/aortic-regurgitation-severe/rodero/plax build/despues/aortic-regurgitation-severe/rodero/plax build/comparacion.mp4 --still 4
```
