# Recuperación del VTI del TSVI, Simpson y FAC

En **Medir**, el VTI del TSVI muestra los centímetros y la evaluación técnica del último intento. **Ver trazado PW** abre el espectro adquirido con la envolvente y la escala. **Volver a la muestra** recupera la posición y la orientación de la sonda, el volumen de muestra, la profundidad y los ajustes PW. **Medir en esta muestra** conserva el intento anterior en **Estudio**. Un PW marcado fuera del TSVI sigue visible para revisar la técnica y queda excluido del cálculo de flujo.

Simpson ofrece completar la vista apical que falta y permite abrir telediástole y telesístole por separado en A4C y A2C. La FAC muestra el porcentaje de cambio de área y da acceso a las dos áreas del VD en cm². En la imagen guardada se puede ocultar el trazado para examinar el endocardio y volver a mostrarlo. La hoja **Estudio** distingue mediciones e imágenes guardadas y vuelve a abrirse al regresar del informe.

La captura PW espera a que el visor confirme la congelación de la tira. En las mediciones ventriculares guiadas, el selector exige que las dos fases provengan de la vista solicitada con la sonda estable. El reconocimiento de vista se actualiza cada cinco cuadros. Durante una transición A5C → A4C podía quedar la etiqueta anterior en la diástole y la nueva en la sístole. El simulador espera otro latido si falta el par.

## Prueba en cine

Se adquirieron los diez casos con WebGL2 y ambas anatomías. En cada estudio se recorrieron los botones habituales para obtener un espectro PW, cuatro contornos del VI y dos del VD. Cada imagen archivada se comparó con el cuadro original congelado en la pantalla del simulador. Se cambió a CW, se inclinó la sonda, se modificaron la profundidad y el cursor y se dejó correr el cine hasta que los siete cuadros quedaron fuera de su memoria. Se pasó de Libre a Guiado y de vuelta, se abrió el informe y se recuperó cada trazado con teclado desde **Estudio**.

| Medición | Por estudio | Cuadros recuperados en los 20 estudios |
| --- | ---: | ---: |
| VTI del TSVI en PW | 1 envolvente | 20 |
| Simpson A4C y A2C | 2 fases por vista | 80 |
| FAC del VD | 2 fases | 40 |

En los 140 trazados coincidieron la imagen PNG y el cuadro de procedencia. La mayor diferencia observada en un vértice fue 0,000031 píxeles, por el redondeo de coordenadas del navegador. El límite de la prueba fue 0,001 píxeles. Se verificó la FAC mostrada con las dos áreas originales. En los 20 retornos a PW se verificaron la posición de la sonda, el cursor, la profundidad y longitud de la muestra, los límites de velocidad y la escala temporal sobre la nueva adquisición congelada. En un control adicional de Simpson adquirido con Doppler color, coincidieron también los píxeles de diástole y sístole del paciente con insuficiencia cardíaca e insuficiencia mitral funcional. El archivo por trazado contiene la vista, el cuadro, la huella del PNG y el desplazamiento observado. [Resultados por trazado](mediciones-recuperables/trazados.csv)

## Cobertura técnica del PW

Si la adquisición guiada no producía una tira medible, se conservó el rechazo y se adquirió un PW en la posición proximal del barrido anatómico de A5C. La nueva medición pasó por los mismos controles de escala y de envolvente. El cuadro de la muestra y su resultado técnico permanecen juntos aunque la técnica sea insuficiente. El CSV identifica estos intentos y conserva el motivo del primer rechazo. La prueba evalúa la recuperación durante el estudio abierto. La adecuación clínica de la colocación automática del PW merece una revisión independiente, especialmente en Rodero.

| Anatomía | PW obtenido con la colocación guiada inicial | PW adquirido tras recolocar la muestra | Revisar técnica | Técnica no válida |
| --- | ---: | ---: | ---: | ---: |
| Analítica | 9 | 1 | 4 | 6 |
| Rodero | 0 | 10 | 0 | 10 |

En la MCHO analítica, el flujo de la primera muestra superó la escala PW disponible sin ambigüedad. Los diez intentos proximales de Rodero conservaron la marca de técnica no válida. Los 20 espectros sirvieron para comprobar qué quedó registrado y dónde se situó la muestra. Ninguno recibió la calificación de técnica adecuada en esta corrida.

## Paquete local

En la compilación de producción para macOS se repitió el recorrido sobre el caso normal, con una ventana de 390 × 844 píxeles para la revisión. Al volver del informe se recuperaron las siete imágenes desde la hoja de estudio. Tras regresar a PW se repitió el VTI y se conservaron ambos intentos. El lanzamiento sin Internet se comprobó en frío y tras recargar con un proxy que rechazaba las salidas externas. Las cuatro combinaciones de anatomía y formación de imagen terminaron la prueba.

![VTI con el valor, el estado técnico y las acciones para revisar o repetir la toma](mediciones-recuperables/valor-y-calidad.png)

![Revisión del área del VD en telesístole en la pantalla móvil](mediciones-recuperables/fac-movil.png)

## Reproducción

Desde la raíz del repositorio, con Node, las dependencias del proyecto y un navegador Chromium con WebGL2. La prueba de cine se ejecutó con Chrome y Metal en macOS. `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` permiten seleccionar la instalación de Playwright y el ejecutable del navegador.

```sh
node --import tsx scripts/verifyMeasurementRecovery.mjs build/mediciones-recuperables/cine-final analytic
node --import tsx scripts/verifyMeasurementRecovery.mjs build/mediciones-recuperables/cine-final rodero
npm run check
```
