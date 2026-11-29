# Línea basal de tres maniobras

Caso normal de ventana excelente, semilla 101. Cada adquisición inicia un núcleo nuevo, con el mismo instante del ciclo (fase 0,03484), calidad alta y la misma anatomía analítica con formador de red. Se contabilizaron los hitos en las 51.520 muestras polares de cada plano. Son muestras del etiquetado interno. El reconocimiento de estructuras por un operador requiere lectura del cine sin superposiciones.

| Barrido desde el inicio canónico | Resultado de la maniobra aislada | Destino canónico como comparación |
|---|---|---|
| A4C → A5C, inclinación −15° a +15° | Para 0°, +5°, +10° y +15°, el TSVI ocupa respectivamente 0, 239, 196 y 0 muestras. | El preset A5C incluye 247 muestras de TSVI. |
| A4C → A2C, rotación ±60° | A −60° aparecen VI y AI, salen VD y AD y el plano queda a 11,6° de la orientación objetivo. El recuento de pared anterior es cero. A +60° desaparecen las cavidades izquierdas. | El preset A2C incluye ambas cavidades izquierdas y 2.236 muestras de pared anterior. |
| PLAX → PSAX papilar, rotación ±90° | En ambos extremos el recuento de músculo papilar es cero. A +90° se pierde también la cavidad del VI. | La colocación completa PSAX papilar incluye 318 muestras de músculo papilar y 5.874 de cavidad VI. |

Los signos son los de la interfaz del simulador. Según su convención, la rotación positiva es horaria desde el operador. El archivo JSON conserva la orientación del marcador, la normal del plano y todos los controles, incluidas posición y presión. Alcanzar un nivel de eje corto específico puede requerir un segundo movimiento. Estos resultados indican qué maniobra y qué estructuras conviene volver a observar con un especialista.

```sh
node --import tsx scripts/baselineManeuvers.ts > docs/paso-1/maniobras/basal.json
```
