# EKO-OPENAI · Resultados del paso 1

Ejecución local del 28 de noviembre de 2026 sobre la base `333ee68`, en macOS 26.6 ARM64.

## Cines A4C → A5C

El [barrido por inclinación](cines/comparacion-4-variantes.mp4) muestra el caso normal de ventana excelente con el corazón latiendo. El mosaico presenta anatomía analítica arriba y Rodero abajo, formador de red a la izquierda y COLE a la derecha. Cada uno de los cuatro MP4 individuales contiene 156 fotogramas a 24/s. Las variantes comparten semilla, reloj cardíaco, controles y calidad de adquisición. Las capturas individuales se entregan limpias para lectura ciega.

Desde A4C, la sonda aumenta la inclinación a +8°, mantiene el plano, avanza hasta +15° y regresa a +8°. La [interpolación entre las vistas predefinidas](cines/entre-presets/comparacion-4-variantes.mp4) documenta también la transición hasta los seis controles de la pose A5C que usa el programa. Los dos recorridos permiten examinar por separado la maniobra del operador y el destino del botón de vista predefinida. Los [manifiestos de cine](cines/LECTURA.md) conservan los controles, las fases y las huellas de los artefactos.

En la anatomía analítica hubo muestras etiquetadas como tracto de salida del ventrículo izquierdo (TSVI) en los 61 fotogramas de permanencia a +8°. En Rodero apareció la raíz aórtica en los 61. La clasificación volumétrica Rodero usa otras etiquetas en esa región, por lo que el contador TSVI entre anatomías requiere una correspondencia de clases. La visibilidad en el cine y la recuperación del plano quedan para lectura por operadores. Los 24 fotogramas/s son la cadencia de reproducción de la exportación CPU.

## Maniobras que conviene revisar con especialistas

La [línea basal de los tres movimientos](maniobras/basal.json) fija caso, pose inicial, fase, semilla y formador. En apical, un giro aislado de −60° conservó las cavidades izquierdas y eliminó las derechas, aunque la pared anterior recibió cero etiquetas frente a 2.236 en el A2C predefinido. En PLAX, ninguno de los giros aislados de ±90° produjo etiquetas papilares en esa fase; el preset PSAX a nivel papilar sí produjo 318. En el próximo piloto se puede observar si el operador encuentra los papilares con el giro y los ajustes de nivel que usaría en la práctica. El resultado actual se limita a una fase del caso normal y depende de las clases internas.

## Calibración acústica

A 2,5 MHz y 60 mm, la medición independiente con PyMUST reproduce la diferencia lateral observada frente al DAS interno. En este punto el modo habitual genera un reflector más estrecho que la simulación de canal independiente. COLE se acerca más a esa referencia. La siguiente decisión sobre el modo habitual requiere más profundidades, armónicos, medidas de bordes y rendimiento en el equipo de terreno.

| Medida | Red | COLE | Referencia |
|---|---:|---:|---:|
| FWHM lateral, mm | 1,914 | 2,354 | PyMUST 2,396 en malla fina y 2,406 remuestreado a la malla EKO |
| FWHM axial, mm | 0,697 | 0,563 | PyMUST 0,605 en malla fina y 0,540 remuestreado |
| Primer lóbulo lateral de EKO, dB respecto al pico | −35,33 | −26,68 | En PyMUST el máximo secundario dentro del intervalo de +8 mm no alcanzó la prominencia mínima de 3 dB |
| CNR del quiste, 16 realizaciones | 1,873 | 1,872 | Quiste de radio 6 mm y fondo difuso común a ambos modos |
| Media/desviación de la envolvente del fondo | 1,918 | 1,926 | Rayleigh ideal 1,913 |

El banco aplica los filtros de producción a la misma entrada compleja. El contraste externo usa SIMUS, RF2IQ y DASMTX de PyMUST 0.1.9 con 64 elementos, 14 mm de apertura y un disparo enfocado por línea. El modelo externo tiene elementos de anchura finita y ancho de banda de pulso-eco del 75 %. El contraste externo cubre el reflector puntual. Las métricas del quiste y de Rayleigh proceden del ensayo de envolvente sintética. [Fantoma, regiones e IQ](fantoma/README.md) · [Perfiles comparados](referencias/PyMUST/contraste.png) · [Resultados con muestreo igualado](referencias/PyMUST/contraste.json)

Para revisar la apariencia en PLAX se entregan [una adquisición EKO](referencias/PLAX-EKO/plax-normal-eco-armonica.png), [una captura humana de exploración](referencias/TUe/plax-sujeto-002.png) y [otra de un sujeto reservado](referencias/TUe/plax-sujeto-006.png). Estas capturas son fotogramas publicados por los autores de TU/e, extraídos sin ajuste de intensidad. Corresponden a adquisiciones y procesados de presentación distintos de los de EKO. Se documentan [autoría, licencia CC BY 4.0 y hashes](referencias/TUe/procedencia.json).

## Arranque sin internet

El paquete de terreno funciona desde su ZIP extraído. La prueba abrió el lanzador macOS, bloqueó en Chromium todo el tráfico ajeno a la interfaz local y verificó el bloqueo con una petición externa de control. Con un perfil vacío arrancó, recargó, abrió ambas anatomías con ambos formadores, cambió a estenosis aórtica severa y activó Doppler color. El examinador comprobó que las variantes cargadas producían fotogramas sucesivos con imagen.

El recorrido usó **15 recursos locales**, con **0 solicitudes externas de la aplicación**, **0 recursos faltantes** y **0 errores de página**. Chromium 153 usó renderizado de software y el simulador recurrió al trazador CPU. La respuesta de la GPU del portátil de destino sigue pendiente de medición. [Auditoría sobre el ZIP](offline/paquete-extraido.json) · [Cómo repetirla](offline/README.md)

SHA-256 del ZIP macOS probado: `6a3545f60a68f73eb86a7deb72450c9a678e093a7761461801ae1f93fd834215`. La suite general pasó 515 pruebas y compiló la aplicación de producción. Se aplazó la decisión de licencia del código propio por indicación del titular.
