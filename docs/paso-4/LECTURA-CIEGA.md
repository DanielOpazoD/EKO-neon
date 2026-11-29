# Lectura interactiva por ecocardiografistas

La edición integrada con cinco exploraciones, dos comparaciones A/B aleatorizadas y hoja electrónica por lector está en `build/piloto-ciego-doppler/`. Para una nueva sesión utiliza sus cuatro ZIP individuales y su clave. [Protocolo de la edición integrada](../../scripts/piloto/PROTOCOLO.md)

## Primera edición de adquisición

El piloto está preparado para dos a cuatro lectores. Cada lector explora los mismos cinco casos en un orden asignado, con la sonda libre y los controles ordinarios de PW y CW del modo examen. La prueba técnica del paquete abrió los cinco casos de un lector en Chromium con las conexiones externas bloqueadas. Se verificaron los veinte enlaces, las cinco asignaciones distintas de cada lector, la ocultación del diagnóstico y la ausencia de errores de JavaScript. La participación de especialistas y la recogida de valoraciones están pendientes.

Para valorar la versión con la textura PW y el tiempo al pico CW ajustados, utiliza el ZIP y la clave del directorio `build/paso-4/ajustes/lectura/`. El paquete basal y su clave corresponden a la primera comparación. [Resultados de los ajustes](ajustes/RESULTADOS.md)

## Coordinación

1. Entrega al lector el ZIP **EKO-lectura-interactiva-macOS.zip** y un único código R1 a R4. Conserva la clave de correspondencias en una carpeta de coordinación separada.
2. El lector descomprime el archivo completo, abre **Iniciar-EKO.command** y selecciona su código en el índice. Puede descargar la hoja CSV y registrar una fila por exploración.
3. En cada caso, el lector mueve la sonda, obtiene y guarda un PW del TSVI y un CW aórtico, y registra el tiempo de adquisición. Anota Vmáx y VTI en cada modalidad, el gradiente medio CW y su interpretación libre. Si no consigue una tira interpretable, marca la adquisición fallida y deja vacías sus mediciones.
4. Tras explorar la alineación del haz, puntúa por separado la forma de la envolvente, el fondo y el comportamiento al desalinear. La escala va de 1 (muy distinto de su experiencia clínica) a 5 (muy parecido). Guarda la fila y vuelve al índice con **Atrás**. «Finalizar examen» muestra la corrección del simulador y rompe el cegamiento.
5. Recoge las hojas antes de abrir la clave. Resume los éxitos por lector y caso, las mediciones y la dispersión de las puntuaciones. Registra las adquisiciones fallidas. Cada lector evalúa varias tiras del mismo simulador y el número de lectores es pequeño.

La clave local está en `build/paso-4/coordinador/`, fuera del archivo del lector. El cegamiento oculta el diagnóstico asignado durante la exploración. Los lectores saben que evalúan un simulador. Para generar otra asignación, desde la raíz del repositorio:

```sh
node scripts/packageStep4Readers.mjs build/nueva-lectura
```

Cada ejecución genera códigos, órdenes y una clave propios. Conserva juntos los resultados y la clave de la misma ejecución.
