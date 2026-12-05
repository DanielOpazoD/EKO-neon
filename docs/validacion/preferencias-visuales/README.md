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

1. Delimitar el tramo anatómico y el error observable. Registrar fase, sonda, escala, tejidos a ambos lados y el comportamiento de las estructuras adyacentes. Conservar cualquier dibujo del revisor vinculado a su cuadro de origen.
2. Construir tres formas o mecanismos diferenciables en el modelo tridimensional. Mantener una adquisición idéntica para las tres y comparar el modo B sin rótulos con el mapa tisular y la medida clínica. Una terna que el revisor independiente apenas puede distinguir vuelve al taller.
3. Sortear la presentación. Escribir la letra prevista y su motivo antes de la primera lectura externa. Mostrar al segundo lector solo los sectores y los fotogramas consecutivos bajo identificadores propios. Recoger su descripción de lugar, forma y fase antes de compartir la clave.
4. Sellar las huellas de los cines, la predicción, las alternativas y la lectura independiente. La preferencia explícita del autor aporta el antecedente de la ronda siguiente. Revisar la concordancia por estructura, vista y anatomía antes de generalizar una regla.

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
