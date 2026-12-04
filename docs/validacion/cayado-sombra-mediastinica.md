# Sombra supraesternal sobre la aorta descendente

En el sano con Rodero, el cuadro 20 a 0° y al 40,3 % del latido mostraba una cuña que partía la aorta descendente en el dibujo. El modo B conservaba gran parte de su eco. En la vista supraesternal longitudinal la arteria pulmonar derecha se ve en corte transversal por debajo del arco. [Referencia anatómica y cine de OLVG](https://www.echocardiografie.nl/physics/scan-views/)

![Modo B y dibujo del mismo cuadro antes y después de corregir el estrechamiento del mediastino](cayado-supraesternal-cuadro-20.jpg)

El clasificador 3D, muestreado cada 0,2 mm a lo largo de cinco haces contiguos, encontró aire entre el borde posterior de la aorta ascendente y el mediastino superior. En el haz 42 el pulmón empezaba a 9,53 cm de la sonda y terminaba a 9,83 cm. El vaso descendente empezaba a 16,35 cm. La envoltura de tejido que conecta los grandes vasos se estrechaba con la pared lateral del mediastino y volvía a ensancharse. Su radio sigue ahora el crecimiento de la envoltura desde la raíz y conserva el receso pleural lateral.

La comparación en WebGL2 físico cubrió 3.016 pares de cuadros en diez casos y ambas anatomías, a 0°, +4°, −4° y al volver al centro. En el cuadro de referencia, la franja de luz aórtica oculta entre haces vecinos pasó de 7,8 mm a 0. La cobertura de la arteria pulmonar y del arco coincidió en los 3.016 pares. Durante el prolapso en Rodero, al pasar por −3° en el cuadro 80, el haz 42 atraviesa 11,6 mm de pulmón antes de llegar al vaso. La sombra permanece visible en ese corte lateral.

La regresión en `mediastinumRegions.test.ts` comprueba la continuidad de la envoltura periaórtica y el espacio del receso pleural a distintas alturas. El control de paridad incluye la función correspondiente del shader.
