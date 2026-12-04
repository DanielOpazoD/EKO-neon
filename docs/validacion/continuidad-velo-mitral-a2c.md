# Continuidad del velo mitral desde el anillo en A2C oblicua

Al inclinar −4° la sonda en la insuficiencia cardíaca con IM funcional y anatomía analítica, costaba seguir la base del velo en la parte derecha de la imagen. El cuadro 91 corresponde al 90,56 % del ciclo. Se comparó con la versión que ya atenuaba el punto brillante de la apertura. [Control del anillo en los cuadros 17 y 18](apertura-mitral-a2c.md)

El volumen de tejidos se volvió a cortar en la posición y fase del haz, con pasos de 0,25 mm en el plano y 0,55 mm en elevación. En el 91 se ve un tramo corto del velo **posterior** a continuación del anillo. El velo anterior discurre más arriba. Sus porciones visibles en el plano distan como mínimo 5,30 mm entre sí. La regla de formación de imagen atenuaba demasiado el eco difuso del tejido basal cuando una lámina gruesa solo ocupaba parte del haz o quedaba oblicua. Se corrigió la contribución de potencia difusa y la respuesta angular de la inserción mural blanda en los trazadores CPU y WebGL2. La ponderación usa la distancia material desde la bisagra y el grado de mineralización del caso.

| A2C analítica con IM funcional | Longitud visible antes | Longitud visible después | Longitud proyectada en el plano |
|---|---:|---:|---:|
| +4°, cuadro 51 | 0,7 mm | 4,2 mm | 4,2 mm |
| −4°, cuadro 90 | 0,1 mm | 2,4 mm | 2,4 mm |
| −4°, cuadro 91 | 2,1 mm | 2,8 mm | 2,8 mm |
| −4°, cuadro 92 | 2,1 mm | 2,1 mm | 2,1 mm |

El trayecto se obtuvo del tejido y de la coordenada material de la fibra, independientemente del brillo. La longitud se estimó por interpolación hasta el primer descenso bajo el percentil 90 de la sangre vecina, con el umbral fijado en el cuadro basal. En el 91 ese umbral fue 86/255. De diez píxeles nativos de imagen etiquetados como velo posterior cerca del anillo, seis lo superaban antes y diez después. Procedían de cinco muestras polares distintas. El máximo a 3,3 mm del anillo fue 137/255 en ambas versiones. El intervalo oscuro entre los dos velos midió 1,70 y 1,64 mm. Son medidas del simulador, con resolución limitada por la adquisición.

![Cuadros 90, 91 y 92 a −4°. Misma ampliación del velo posterior, antes en la fila superior y después en la inferior.](continuidad-velo-mitral-a2c.jpg)

Se volvieron a adquirir los 10 casos con anatomía analítica y Rodero en WebGL2. En cada cine se reprodujeron el centro, +4°, −4° y el regreso con la misma pose por cuadro. Los 3016 pares compartieron fase, mapa de tejidos, ganancia de 0 dB, profundidad de 20 cm, armónicos de 2,5 MHz y persistencia de 0,35. De 849 aperturas con ambos extremos en el plano, se ganó un contacto directo velo–anillo. Los 793 contactos evaluables entre anillo y soporte conservaron su clasificación. Al extender la prueba hasta el cuerpo del velo, 20 cuadros recuperaron un recorrido continuo y se conservaron todos los ya visibles. Las dos películas de estenosis mitral severa coincidieron píxel a píxel con sus referencias.

En los controles al centro, el máximo local pasó de 206 a 207 en el cuadro 17 y de 165 a 167 en el 18. Antes del ajuste del anillo estos valores eran 219 y 186. Las 80 adquisiciones por medición dieron 78 trazados de VI y 63 mediciones de AI, con iguales extremos, valores, cuadros, calidades y rechazos. También coincidieron las mediciones en 2048 cuadros pareados de vistas vecinas (PLAX de cinco casos y A4C de dos, en ambas anatomías).

Fable 5.2 xhigh recibió secuencias cronológicas anónimas con A/B aleatorio. En las láminas con el sector de referencia y un latido por posición calificó de indistinguibles los 20 pares y cinco controles idénticos. En ampliación prefirió la corrección a +4° en los cuadros 49–51, con confianza media, y a −4° por el cuadro 90, con confianza baja. En el 91 no distinguió de forma fiable las versiones. Para el aspecto humano de la apertura se usó la vista A2C de Turku como referencia cualitativa. [Cine A2C, J. Palmu y V. Langén](https://sites.utu.fi/sydanultra/en/projections/apical/apical-extra-views/)

La regresión en `acousticsPsf.test.ts` recupera el mismo haz a −4°. Comprueba la identidad del velo posterior en tres muestras de rango consecutivas y su amplitud frente a la sangre ventricular del mismo cuadro. Falla con el formador anterior y pasa con el corregido. El test contiguo vigila el límite de brillo del anillo al abrirse.
