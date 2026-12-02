# Mezcla del chorro de insuficiencia aórtica en el VI

Con el encuadre amplio, el extremo del chorro de Rodero se veía tan brillante y moteado como el cuello, incluso en diástole tardía. En el campo 3D el perfil transversal ganaba anchura al avanzar hacia el VI y mantenía la velocidad central del orificio. Integrar el cuadrado de la velocidad axial en planos transversales libres reveló una ganancia de aproximadamente diez veces entre 0,2 y 4 cm. [Cuadro antes y después a 707 ms](plax.jpg)

El chorro conserva el núcleo de la vena contracta y transfiere progresivamente el flujo de cantidad de movimiento a la sangre que incorpora. Al dilatar el perfil radial por un factor, la velocidad del componente mezclado disminuye en la misma proporción. La suma ponderada de los dos perfiles de velocidad al cuadrado conserva su integral. La desviación hacia la mitral ocurre dentro del plano transversal local, también en la aorta oblicua de Rodero. La dispersión atribuida al chorro disminuye cuando su velocidad local se desvanece en otro flujo. El componente mezclado tiene un perfil gaussiano cuya integral se obtiene por cuadratura del perfil real del cuello. Se conserva el modelo anterior de disipación al final del chorro. La prueba de sección libre termina antes de ese tramo. Esta es una aproximación a la mezcla, con un solo campo de velocidades medias en cada muestra. [Experimento de chorros turbulentos de Hussein, Capp y George](https://turbulence-online.com/Publications/Papers/HCG94.pdf)

Se midieron cinco secciones de 6 × 6 cm en dos fases de cada anatomía, muestreando el campo 3D. En la zona libre el cociente de momento distal/proximal pasó de 9,86–10,12 a 0,99 a los 4 cm. La velocidad del cuello de la válvula fue 3,76 y 2,55 m/s en las dos fases, idéntica antes y después. [Valores por sección y fase](perfil.csv)

En el cine WebGL2 de sector amplio se emparejaron los mismos cuadros, tiempos de barrido, tejido, sonda y controles de color. A los 707 ms en Rodero los píxeles de señal atribuible a la regurgitación a partir de 2,5 cm del orificio pasaron de 1.872 a 1.322 y la velocidad muestreada junto al orificio se conservó en 2,32 m/s. A los 423 ms hubo 160 y 365 píxeles distales, respectivamente. El encuadre dirigido final abarcó el 100 % de la señal del barrido amplio en el centro de Rodero. A +4° sólo quedaron 636 píxeles de referencia al sumar los dos latidos. Ese plano corta casi todo el chorro. [Cuatro posiciones de cada anatomía](encuadre.csv)

En el PLAX dirigido al orificio, a los 707 ms, el eje se separa 1,02 cm del plano a 4 cm del cuello. La porción proximal y la distal aparecen separadas en una parte del latido. Girar la sonda desde la misma ventana para incluir el eje redujo esa distancia a menos de 0,1 cm y permitió seguir el núcleo hacia el VI. El mismo giro se aplicó a las dos versiones. [Cuadro con el eje en el plano](eje.jpg) · [Adquisiciones en el eje](eje.csv) · [PLAX habitual en los diez casos](consola.csv)

La imagen clínica de referencia corresponde a otra persona con insuficiencia aórtica y raíz dilatada. La extensión de color depende del plano, de los ajustes y de cómo llega el chorro al VI. [Cine clínico de CASE, video 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9120853/) · [Guía de la British Society of Echocardiography](https://pmc.ncbi.nlm.nih.gov/articles/PMC11773781/)

Para reproducir la prueba de momento y guardar las cifras, ejecutar la orden siguiente desde la raíz del proyecto. Para la comparación en imagen, usar el modo `wide` con el mismo capturador en ambas revisiones. El cine comparativo admite `--still-ms 707` para recuperar el cuadro coincidente. [Captura de las tres cajas](../encuadre-color/README.md)

```sh
EKO_JET_MOMENTUM_REPORT=1 node --import tsx --test src/simulator/doppler/flow-primitives/aorticJetMomentum.test.ts
```

La revisión posterior comparó el mosaico de este cuadro con la dispersión de velocidades dentro de la muestra de color, conservando el flujo medio. [Tres versiones del mismo latido](../textura-distal-aortica/README.md).
