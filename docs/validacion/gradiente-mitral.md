# Gradiente medio transmitral en Doppler continuo

En **Medir → Llenado mitral y diástole del VI → Gradiente medio transmitral**, la adquisición guiada busca en color un haz que atraviese las puntas mitrales. Al cambiar de paciente o de vista, la consola espera a que la sonda llegue a la posición elegida y confirma esa ventana en color. Al medir, comprueba qué flujo contribuyó al espectro a lo largo del haz. La escala se comprueba en el lado del espectro donde se registra el llenado, también al invertir el Doppler. El trazado integra 4v² durante un llenado completo, incluida la diástasis. El resultado lleva la ventana, la frecuencia cardíaca, el ritmo y el número de latidos. [Guía ASE de cardiopatía reumática](https://www.asecho.org/wp-content/uploads/2023/01/PIIS0894731722005211.pdf).

## Resultados en los 10 casos

Se registraron 40 tomas WebGL2 en A4C y A3C, alineadas y con el cursor desplazado +14° respecto del trayecto elegido para esa vista. Se emparejaron los fotogramas, las fases y los ajustes del Doppler entre ambos ángulos. En nueve casos se pudo medir en ambas vistas. En el caso normal se obtuvieron 0,7 mmHg en ambas y en la estenosis mitral severa, 10,1 mmHg en ambas. En la insuficiencia aórtica severa, las dos líneas canónicas recogían también regurgitación aórtica. Se rechazaron esas dos tomas y las 20 tomas desviadas. [Cine de los 10 casos](../../build/gradiente-mitral/Cine-10-casos.mp4) · [Resultados por caso y ventana](../../build/gradiente-mitral/Mediciones-10-casos.csv).

Se añadieron dos controles dirigidos al chorro aórtico en A5C y A3C. En ambos se identificó la señal de IAo y se rechazaron el gradiente y el PHT mitrales. Antes de la corrección, ese mismo cuadro A5C generaba un falso gradiente mitral de 24,1 mmHg. [Cine A5C](../../build/gradiente-mitral/Cines/aortic-regurgitation-severe-aortic-a5c-0.mp4) · [Comparación antes/después](../../build/gradiente-mitral/Controles/Antes-y-despues.json).

Para cada una de las 18 tomas aceptadas se contrastó el resultado con un trazado visual técnico sobre el espectro original del mismo latido. Se marcaron 21 puntos y se integró la presión sobre el mismo intervalo. La diferencia absoluta mediana fue 0,12 mmHg y la máxima 0,63 mmHg. El automático dio valores ligeramente menores en las 18 tomas. La comprobación con lectores clínicos humanos queda pendiente. [Trazados de referencia](../../scripts/fixtures/mitral-gradient-manual.json) · [Superposición en estenosis mitral](../../build/gradiente-mitral/Verificacion-visual.png).

## Reproducción

Con FFmpeg, Chromium, Playwright Core y las dependencias del repositorio disponibles, el verificador abre un servidor local, exige WebGL2 físico y exporta las tiras, los cines por caso y los resultados por cuadro. En macOS usa Metal. `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` permiten indicar instalaciones locales.

```sh
node scripts/verifyMitralGradientCine.mjs build/gradiente-mitral/Cines
```
