# Respuesta de la sonda en PLAX

Al inclinar la sonda en 2D, una adquisición en vivo podía esperar al siguiente temporizador del worker. Incluso con un tick adelantado, el core podía esperar a completar el intervalo entre dos imágenes B. El cambio de sonda despierta el worker y forma en el siguiente turno dibujable el último plano solicitado. La formación respeta la contrapresión de dos imágenes en tránsito y el reloj cardíaco usa el tiempo transcurrido real.

Se midieron 960 maniobras en la consola de producción, en los diez casos y con las dos anatomías, en el mismo Mac con Apple M5 Max. Los cuatro bloques siguieron el orden antes, final, final, antes. Hubo cuatro repeticiones de +4°, −4° y regreso a la posición central seleccionable con el control en cada bloque. Se excluyó la primera maniobra de calentamiento y se tomaron 32 cuadros de reposo por combinación en cada bloque.

Los tiempos se cuentan desde el evento de inclinación hasta que el canvas dibuja el primer bitmap cuya sonda adquirida coincide. Se instrumentaron ambos workers en su URL original y se alinearon sus relojes monotónicos. La cola incluye la espera desde que el worker recibe la entrada hasta el inicio de formación. El tiempo de cine en reposo corresponde al trabajo del worker por cuadro. Los p95 de etapas individuales pertenecen a distribuciones distintas.

| p95 en milisegundos | Analítica antes | Analítica después | Rodero antes | Rodero después |
| --- | ---: | ---: | ---: | ---: |
| Gesto hasta envío | 0,2 | 0,2 | 0,3 | 0,2 |
| Entrada al worker | 0,3 | 0,2 | 15,8 | 0,3 |
| Cola antes de formar | 28,6 | 1,6 | 45,6 | 1,7 |
| Formación y composición | 12,9 | 8,2 | 28,3 | 13,5 |
| Transferencia al hilo principal | 1,0 | 0,3 | 1,9 | 3,0 |
| Recepción hasta dibujo | 0,1 | 0,1 | 0,1 | 0,1 |
| Gesto hasta dibujo | 39,0 | 10,0 | 66,0 | 17,5 |
| Formación en reposo | 11,5 | 9,5 | 34,3 | 24,1 |

En los dos bloques de Rodero con el cambio, el p95 fue 16,4 y 25,9 ms. En los dos bloques de referencia fue 67,4 y 62,9 ms.

El mayor p95 residual en Rodero fue 36,7 ms en mitral-stenosis-severe. La [tabla por caso](casos.csv) conserva las 20 comparaciones. Al regresar al centro en estenosis mitral severa, el coste de formación siguió siendo alto. En ese caso concreto el p95 de formación en reposo fue 30,9 ms antes y 34,8 ms después. La instrumentación también recoge el siguiente refresco de pantalla como aproximación temporal. No mide la emisión de luz física del panel.

Para repetir, organiza las capturas de referencia en `auditoria/{antes,final}/<caso>/<anatomía>/plax/captura.json` y ejecuta `node scripts/verifyRvProbeLatency.mjs auditoria dist-anterior dist-candidato plax lista-de-identificadores-separados-por-comas`. El quinto argumento selecciona la lista de casos. Las [cifras y hashes de ambos builds](resumen.json) identifican esta corrida.
