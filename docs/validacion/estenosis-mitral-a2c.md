# El velo anterior y el anillo en la estenosis mitral severa

En la anatomía de Rodero, al abrirse la mitral en A2C a +4°, la base del velo anterior se confundía con la sangre. El cuadro 46 corresponde al 66,86 % del latido. El clasificador 3D identifica anillo y velo en vóxeles contiguos, separados 0,25 mm entre centros. El anillo nativo omitía la mineralización basal que el mismo caso ya aportaba al anillo analítico. El formador también atenuaba el eco difuso del tejido basal parcialmente ocupado en presencia de calcio.

![Sector completo y ampliación sincronizada del cuadro 46](estenosis-mitral-a2c-46.jpg)

Se aplicó la misma fracción anular y el mismo modelo de ocupación en CPU y GPU. Los depósitos de los velos conservan su distribución por caso. Se compararon la sangre y el tejido a igual sonda, fase y ganancia en WebGL2 Metal. El percentil 90 de la sangre local basal fijó el umbral en 112/255. En el anillo, el percentil 90 pasó de 94,2 a 133,0 y se recuperó el contacto directo con el velo. Solo el depósito llevaba el percentil a 131 y dejaba un píxel oscuro. Con ambos cambios hay continuidad. La pared auricular adyacente conserva una interrupción visible estimada en 1,59 mm.

| Contacto velo–anillo en apertura | Antes | Después |
| --- | ---: | ---: |
| Estenosis mitral severa en Rodero | 51/67 | 63/67 |
| Diez casos y dos anatomías | 832/849 | 844/849 |

Cada contacto exige que ambos tejidos se vean por encima del umbral de sangre. Se admite una interrupción menor o igual que la separación lateral local de dos líneas de adquisición. En el cuadro 46 el contacto final se alcanza con cero píxeles oscuros. En Rodero persisten los cuadros 59, 70 y 71 a +4° y el 86 a −4°. Los mapas de tejidos de los 3016 cuadros emparejados y los 28 volúmenes locales coincidieron. En 80 posiciones por medida coincidieron los trazados y valores del VI y la AI, así como los rechazos. En la estenosis aórtica analítica al centro cambió únicamente el indicador de ganancia de la AI de 97 a 95. Los ocho casos sin mineralización mitral conservaron todos sus píxeles.

La lectura ciega de Fable 5.2 xhigh prefirió la nueva serie completa en la estenosis mitral de Rodero. En el detalle ampliado prefirió el centro, −4° y el regreso. En los cuadros 44–49 a +4° describió un puente tenue en el 46 en ambas versiones y no logró distinguirlas. También expresó una preferencia de baja confianza en un par sano idéntico. Esa respuesta limita la interpretación de las preferencias aisladas.

La figura clínica 1c muestra la A2C en estenosis mitral reumática con afectación subvalvular. Se utilizó como referencia de la forma y la movilidad restrictiva. Las intensidades y distancias anteriores corresponden al simulador. [Figura y cine de Kemaloğlu Öz y colaboradores](https://www.anatoljcardiol.com/article/AJC-01575)

La prueba de regresión en `acousticsPsf.test.ts` reproduce la sonda registrada y el cuadro 46. Dos líneas atraviesan consecutivamente velo y anillo. Se comparan sus cuatro ecos con la mediana de la sangre auricular próxima. La prueba falla en la revisión de partida y pasa al corregir el material y la formación del eco.
