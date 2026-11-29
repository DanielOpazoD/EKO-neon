# Motilidad regional del VI en los diez casos

**Medir → Motilidad VI** permite registrar el engrosamiento y el desplazamiento endocárdico por segmento. El informe conserva el grado elegido, la vista declarada y los identificadores de los cuadros de telediástole (TD) y telesístole (TS) del mismo latido. El índice de motilidad (WMSI) indica cuántos de los 16 segmentos contribuyen. Cada segmento cuenta una vez. Una vista no evaluable queda documentada y las discordancias quedan pendientes de revisión según la regla docente de EKO. [Método de lectura regional ASE/EACVI, §3.2](https://www.asecho.org/wp-content/uploads/2016/02/2015_ChamberQuantificationREV.pdf)

## Resultados

La prueba introdujo lecturas predefinidas en el navegador y comprobó el WMSI resultante. En paralelo, un segundo programa midió el desplazamiento hacia el centro y el engrosamiento relativo de las paredes medias anterior (segmento 7) e inferior (segmento 10) sobre la geometría analítica que usa el simulador. En el infarto, la pared inferior se engrosó un 4,4 % y la anterior un 42,9 %. [Cine A2C del infarto](../../build/motilidad/infarto-A2C.mp4) · [Ejemplo del informe](../../build/motilidad/informe-infarto.png)

| Caso sintético | WMSI de prueba (16/16) | Despl. anterior (mm) | Despl. inferior (mm) | Engros. anterior (%) | Engros. inferior (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Normal | 1,00 | 7,8 | 7,8 | 46,7 | 46,1 |
| FE reducida con insuficiencia mitral funcional | 2,00 | 3,4 | 3,4 | 22,5 | 23,5 |
| Infarto inferior e inferolateral antiguo | 1,50 | 7,8 | 0,8 | 42,9 | 4,4 |
| Estenosis aórtica severa | 1,00 | 8,5 | 8,5 | 35,1 | 36,4 |
| Miocardiopatía hipertrófica obstructiva con SAM | 1,00 | 9,1 | 9,1 | 31,8 | 31,8 |
| Prolapso mitral con insuficiencia mitral primaria | 1,00 | 10,7 | 10,7 | 59,5 | 58,8 |
| Hipertensión pulmonar con disfunción del VD | 1,00 | 6,0 | 6,4 | 41,0 | 42,3 |
| Derrame pericárdico con taponamiento | 1,00 | 6,8 | 5,6 | 38,0 | 40,0 |
| Insuficiencia aórtica crónica severa | 1,00 | 8,4 | 8,4 | 45,5 | 44,6 |
| Estenosis mitral reumática severa | 1,00 | 7,6 | 7,6 | 45,3 | 47,6 |

## Comprobaciones

- Chrome con WebGL2 sobre Metal adquirió 40 cortes. En el ZIP se contrastaron el origen y la dirección del haz con la posición canónica de cada caso. En cada caso se registraron los 16 segmentos desde tres niveles paraesternales de eje corto y se repitió el inferior medio en A2C. La prueba provocó una discordancia en ese segmento, comprobó que el WMSI quedaba en 15/16 y recuperó el 16/16 al revisarlo. También comprobó la edición, la eliminación y la opción **No evaluable**. [Lecturas y cuadros de los diez casos](../../build/motilidad/casos.json)
- En los diez A2C se recuperaron por su identificador los dos cuadros del latido guardado y se comprobó que la imagen cambiaba entre TD y TS. La hoja, el informe, el texto copiado y la vista de impresión conservaron el resultado. En un examen anónimo se comprobó que la comparación con el caso se habilitaba al finalizar y que las lecturas quedaban cerradas. [Verificación del navegador y del examen](../../build/motilidad/entorno.json)
- La medición de bordes muestreó 13 fases entre TD y TS, en reposo y con el corazón analítico. A mitad del eje largo se tomaron cinco radios por pared, con paso radial de 0,1 mm. Se utilizó la mediana y se comprobó la identidad anatómica de cada radio. Los milímetros y porcentajes describen la geometría sintética. La reconocibilidad de los patrones por lectores humanos sigue pendiente de evaluación. [Serie geométrica por caso y fase](../../build/motilidad/geometria.json)
- Pasaron 529 pruebas de regresión y las calibraciones del proyecto. El ZIP arrancó en frío y tras recargar con el tráfico externo bloqueado. Se comprobaron las cuatro combinaciones de anatomía e imagen y se registraron cero solicitudes externas de la aplicación. [Verificación del ZIP sin internet](../../build/motilidad/offline.json)

## Reproducción

Desde la raíz del proyecto con las dependencias instaladas, la geometría se comprueba con `node --import tsx scripts/checkWallMotionGeometry.ts`. Para recorrer la producción en macOS, sirve el ZIP extraído mediante su lanzador y ejecuta `node --import tsx scripts/verifyWallMotion.mjs http://127.0.0.1:43155 build/motilidad`. Ajusta el puerto a la dirección que muestre el lanzador. El script admite la ruta a Playwright Core en `PLAYWRIGHT_MODULE` y la del navegador en `CHROMIUM_EXECUTABLE`. [Comprobación de cine e informe](../../scripts/verifyWallMotion.mjs) · [Comprobación de la geometría](../../scripts/checkWallMotionGeometry.ts)
