# Rondas de preferencia visual

La revisión presenta tres alternativas con letras aleatorias sobre un mismo latido. Se abre en el cuadro que motivó la ronda. Se puede alternar entre el detalle sin guías, el sector completo, el corte anatómico y el original manteniendo la fase. El original siempre ocupa su propio panel.

## Abrir y votar

**Dibujar** pausa el cine en el cuadro visible. El rojo señala algo que corregir, el azul propone el borde esperado, el verde indica algo logrado y el amarillo pide revisión. Cada trazo admite un comentario. **Mis marcas** vuelve a la misma ronda, caso, anatomía, inclinación, encuadre, columna y cuadro. **Deshacer trazo** retira el último trazo del cuadro visible.

**Abrir imagen** permite anotar una captura PNG, JPEG o WebP del equipo. **Descargar PNG** guarda la imagen o la columna visible con los trazos y su identificación. La captura importada y las coordenadas se guardan en el registro local de la ronda. Para recuperar el material desde la consola, usa `python3 scripts/preferencias/revision.py marcas r003`. Cada trazo se puede abrir con `/?id=r003&marca=<uid>`. Dibujar y comentar son independientes del voto.

El deslizador distingue el cuadro dentro del latido y el identificador del registro de la adquisición. Al avanzar desde un cuadro marcado, **Volver al trazo** recupera ese instante en un clic.

El PNG incluye el significado del color y el comentario del trazo seleccionado en el pie de la imagen, además de los trazos visibles.

Con la ronda local instalada, abre `scripts/preferencias/Abrir revisión.command`. El visor funciona en `127.0.0.1:43724` y utiliza Python 3 y los cines locales. También admite `python3 scripts/preferencias/revision.py servir`. Una elección hecha en conversación se registra con `python3 scripts/preferencias/revision.py elegir r002 B --motivo "texto"`, sustituyendo el identificador, la letra y el motivo por la respuesta real.

El primer voto de cada ronda queda registrado en `.eko-revision-visual/preferencias.sqlite3`. El visor actualiza `.eko-revision-visual/memoria.md` al recibirlo. El marcador divide aciertos entre rondas votadas. Un empate o un rechazo cuenta como una ronda con cero aciertos. Las propuestas descartadas en el desarrollo y las pendientes quedan fuera del denominador. El recibo permite verificar con SHA-256 la apuesta previa y los archivos de la ronda.

## Preparar otra ronda

1. **Mirar el latido.** Reproducir el sector completo a velocidad normal con guías y contornos apagados. Registrar en qué lado y fase aparece el defecto y hasta qué estructura vecina se puede seguir el borde. Abrir el trazo del revisor en su caso, anatomía, vista, ángulo y cuadro originales. Superponerlo al corte del volumen 3D en esa misma fase. Si imagen y mapa comparten geometría, documentar esa dependencia y contrastar con un cine humano comparable cuando se cuestione la anatomía o el movimiento.
2. **Construir tres alternativas.** Describir el mecanismo de cada una y qué debería distinguirse a simple vista. Por ejemplo, contrastar el arco de una cúpula, un hombro ancho que llega a un techo corto y una pared oblicua que se prolonga hacia el techo. Si apenas se distinguen en el caso que abrió la ronda, rehacer las propuestas. En un control deliberadamente idéntico, admitir el empate.
3. **Comparar en las mismas condiciones.** Capturar el original y las tres alternativas en WebGL2 con la misma sonda, escala, ganancia y fases. Recorrer los diez casos y ambas anatomías a 0°, +4°, −4° y regreso al centro. Mostrar sector y detalle sincronizados, con acceso al mapa de tejidos y al dibujo 2D. Repetir las mediciones afectadas en los mismos cuadros y documentar qué pasa si el plano recorta la estructura.
4. **Hacer dos lecturas independientes.** Sortear las letras y fijar por escrito el pronóstico de GPT y su motivo antes de la lectura externa. Fundarlo en un rasgo observado en elecciones previas. Fable 5.2 xhigh recibe el sector limpio y el latido bajo códigos sorteados por serie. El dibujo del revisor, el mecanismo, el pronóstico y las preferencias quedan ocultos. Pedir qué ve, en qué lado y fase, qué comparten las propuestas y qué distingue a cada una. Registrar su elección o empate, confianza y límites por serie. Si recibe fotogramas consecutivos, indicar esa modalidad en el informe.
5. **Cerrar la ronda con el voto humano.** Sellar cines, opciones, pronóstico y primera lectura. Tras el voto, revelar la clave y actualizar una sola vez el marcador de aciertos de GPT. Conservar el trazo, el original y el corte registrado en la memoria local. Guardar qué forma eligió el revisor, bajo qué condiciones y qué quedó pendiente. Una lectura posterior de otro caso conserva su propia fecha y resultado. La coincidencia con Fable y el acierto del pronóstico se informan por separado.

Para elegir el siguiente borde, volver al tramo peor resuelto, también en la opción preferida. En la AI se puede seguir la pared desde el anillo al techo y volver por el lado septal. Un hombro lateral convincente puede coexistir con una unión septal que desaparece a mitad del latido.

La primera ronda estudia la pared anterolateral de la aurícula izquierda en A4C. El ejemplo principal es la insuficiencia cardíaca con VI dilatado e IM funcional, Rodero a +4°. La reconstrucción CT actúa sobre la pared antes de recalcular sus distancias y normales. La verificación identifica la mayor masa conectada de sangre. Comprueba que siga tocando las mismas caras nativas de las cuatro venas pulmonares, la orejuela y la inserción mitral después de reconstruir la pared. Si una boca queda en un bolsillo aislado, la superficie gana espacio alrededor del trayecto y se repite la comprobación. Las referencias cinemáticas se toman del volumen original. En la anatomía analítica, una deformación tridimensional local transporta la pared y sus uniones. Las tres alternativas se pueden inspeccionar en el corte anatómico y en modo B.

## Reproducir los cines de la primera ronda

Se necesita la revisión `004f5edb0d6d7e5b1cd9608085a4e4948c18f854` en la historia local, las dependencias de EKO, Chromium con WebGL2 acelerado, Playwright, FFmpeg y Python con NumPy, SciPy, Pillow y Matplotlib. La captura de esta ronda se hizo con ANGLE Metal. Si Playwright está instalado por separado, indicar su módulo en `PLAYWRIGHT_MODULE`. Desde la raíz del proyecto, con una carpeta de salida nueva:

```sh
python3 scripts/preferencias/capturar_ai.py /ruta/de/trabajo/ronda
python3 scripts/preferencias/cines_ai.py \
  --base /ruta/de/trabajo/ronda/capturas/original \
  --variants /ruta/de/trabajo/ronda/capturas \
  --key /ruta/de/trabajo/ronda/orden-privado.json \
  --media /ruta/de/trabajo/datos/medios/r002 \
  --meta /ruta/de/trabajo/ronda/matriz.json
```

La matriz recoge el área de AI y AD, FE del VI y FAC del VD, el cuadro de cada medida y la profundidad del entrante en el contorno lateral. Esta última mide en milímetros la distancia perpendicular del borde a una cuerda local, usando puntos situados a 4,5–7,5 mm a cada lado en profundidad de imagen. En un corte oblicuo puede incluir el techo o una entrada venosa. La cifra siempre se lee junto al mapa de tejidos.

El operador prepara un manifiesto público con `id`, `numero`, `titulo`, `tarea`, `fps`, `inicio` y los `tracks` de la matriz, y un manifiesto privado con `opciones`, `prediccion`, `medios` y la lectura de Fable, si se realizó. `python3 scripts/preferencias/revision.py --datos /ruta/de/trabajo/datos sellar publica.json privada.json` verifica los archivos antes de aceptar el voto. Las respuestas y su clave viven en el equipo del revisor.

La segunda ronda examina por qué el techo de la AI se afila al inclinar la apical sana de Rodero a −4°. Incluye tres superficies posteriores, un control analítico readquirido y la comparación con el volumen que abrió la ronda. [Reproducir la revisión del techo posterior](techo-posterior.md)

La tercera ronda parte del hombro posterior elegido y sigue la unión del tabique con el techo. El cuadro de apertura pertenece a la insuficiencia aórtica severa de Rodero a −4°. [Reproducir el estudio de la unión septal](union-septal.md)

El revisor delimitó después la luz sanguínea esperada al final del mismo latido. La comparación distingue el resultado de la variante B del que da la consola habitual. [Reconstrucción de la luz de la AI en el cuadro 113](luz-auricular.md)

El cuadro 113 motiva una comparación de tres uniones septo–techo desde la consola habitual. [Reproducir la ronda de la esquina auricular](esquina-113/README.md)
