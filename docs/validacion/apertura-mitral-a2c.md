# Eco de la inserción mitral durante la apertura en A2C

En la insuficiencia cardíaca con IM funcional, al abrirse la valva aparecía un foco redondeado en la inserción derecha de la imagen. La ganancia era 0 dB, la frecuencia 2,5 MHz con armónicos, la profundidad 20 cm y la apertura del sector 80°. En el cuadro 17, al 67,4 % del ciclo, el pico local era 219/255. Al suprimir en una adquisición de diagnóstico solo la contribución de las valvas seguía en 219. Al suprimir la del anillo bajaba a 185. El corte 3D localiza el anillo fibroso junto a la valva y a la cortina aortomitral. El caso tiene calcificación mitral cero.

El formador atribuía al anillo un coeficiente especular de 0,8 y la respuesta difusa angular de una lámina. En el anillo blando, el nuevo modelo usa el contraste de impedancia del colágeno con la sangre como límite superior de reflexión y gradúa la retrodispersión entre músculo y colágeno según la distancia al núcleo fibroso. El límite es 0,036 en la escala de reflexión normalizada contra pulmón del simulador. El componente difuso del anillo blando conserva señal con incidencia oblicua. En el aparato mineralizado se conserva progresivamente la respuesta anterior y los depósitos locales siguen su propia ley de retrodispersión.

| Cuadro | Fase | Pico local previo | Pico local corregido |
|---|---:|---:|---:|
| 17 | 67,4 % | 219 | 206 |
| 18 | 77,3 % | 186 | 165 |

El pico es el máximo de la imagen de 8 bits a 3,3 mm o menos del centro registrado del anillo. El mismo píxel de referencia, ángulo, fase, sonda y ajuste se usan en cada par. Las cifras describen esta adquisición. El cine humano de Turku sirvió para juzgar la relación visual entre pared, inserción y valva durante la apertura. Los niveles de gris de equipos con distintas ganancias no son equivalentes. [A2C de la Universidad de Turku, J. Palmu y V. Langén](https://sites.utu.fi/sydanultra/en/projections/apical/apical-extra-views/)

![Mismo recorte antes y después en los cuadros 16, 17 y 18](apertura-mitral-a2c.jpg)

En `acousticsPsf.test.ts`, la regresión vuelve a formar los primeros dos cuadros abiertos con el trazador CPU. Mide la envolvente del anillo con un límite inferior relativo a la sangre auricular y un límite superior obtenido de la adquisición de referencia. La base supera el límite superior en el cuadro 17. Se comprueba también la respuesta de los casos con calcio degenerativo basal y estenosis mitral.
