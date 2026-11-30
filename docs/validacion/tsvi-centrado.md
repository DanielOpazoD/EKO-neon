# Diámetro del TSVI al inclinar la sonda en PLAX

En el caso de taponamiento, una inclinación de +4° dejaba visibles ambas paredes del tracto de salida del ventrículo izquierdo (TSVI). El calibre pasaba de 2,00 a 1,43 cm. Si se usaran estos diámetros para calcular el área circular, el segundo daría aproximadamente la mitad del área del primero. El control independiente del modelo 3D situó el plano a 1,1 mm del eje subvalvular al inicio y a 5,5 mm después de inclinarlo. La referencia se tomó a 3,5 mm del anillo hacia el ventrículo, en la mesosístole del latido analizado. [Comparación de los cuadros](tsvi-centrado/comparacion.jpg) · [Barrido completo, 14 s](tsvi-centrado/barrido-taponamiento.mp4)

| Taponamiento, resolución habitual | Inicio 0° | +4° | −4° | Retorno 0° |
| --- | ---: | ---: | ---: | ---: |
| Distancia del plano al eje 3D | 1,1 mm | 5,5 mm | 3,3 mm | 1,1 mm |
| Diámetro anterior | 2,00 cm | 1,43 cm | 2,13 cm | 2,02 cm |
| Diámetro actual | 2,00 cm | Pendiente | 2,13 cm | 2,02 cm |

## Cómo se obtiene el diámetro

El calibre se apoya en los bordes internos de la luz subvalvular en mesosístole. Para decidir si el plano está acortado, el simulador compara adquisiciones vecinas del mismo estudio y pie de sonda, con igual configuración y en fases equivalentes de eyección. Requiere al menos dos latidos comparables en cada posición. La longitud publicada y sus dos extremos proceden del cuadro que se puede revisar en el cine. El criterio clínico para situar el calibre se describe en la guía de cuantificación de la estenosis aórtica. [EACVI/ASE, apartado «LVOT diameter»](https://www.asecho.org/wp-content/uploads/2025/04/2017ValveStenosisGuideline.pdf)

El umbral de detección propio del simulador es el mayor de 1,6 mm, 1,5 celdas nativas proyectadas sobre el calibre y el 10 % del diámetro mayor repetido. Una diferencia superior deja el diámetro pendiente en ese plano. Con una sola posición, la consola advierte que falta comparar. Si hay evidencia por un solo lado, el informe conserva esa advertencia junto al área. Con latidos de duración muy distinta o respiración libre, el sistema limita lo que puede concluir. El informe da preferencia a las mediciones automáticas con comparación bilateral cuando están disponibles.

En práctica, **Medir → Dimensiones PLAX** busca la ventana, inclina la sonda a ambos lados y vuelve a adquirir en el plano elegido. Solo la adquisición definitiva pasa a la hoja. En examen el estudiante dirige el barrido. Si empieza ya a +4° y conserva únicamente ese plano, puede obtener una cuerda corta identificada como lectura de un solo plano. La verificación bilateral describe el barrido disponible y no demuestra el máximo absoluto de una luz elíptica.

## Comprobación en cine

Se comparó con el commit `87b1e47` en diez casos simulados, con las anatomías analítica y Rodero, en Chrome WebGL2 sobre Metal. Los barridos se adquirieron a 15 cuadros/s, sosteniendo cada posición durante cuatro latidos o más. Se hicieron tres series con un sector de 100°. Las dos versiones produjeron los mismos píxeles de modo B, mapas nativos, poses y tiempos en los **13.112 pares de cuadros**. En las 240 posiciones también coincidieron íntegramente los otros **1.425 calibres PLAX**, incluidos sus extremos y su cuadro. [Resultados por caso, anatomía, posición y resolución](tsvi-centrado/mediciones.csv)

| Serie | Pares de cines | Pares de cuadros | Cuerdas antes aceptadas que quedaron pendientes | Tiempo de lectura PLAX p50/p95, antes → después |
| --- | ---: | ---: | ---: | --- |
| Habitual, 0°, +4°, −4°, 0° | 20 | 4.344 | 8 | 4,9/7,1 → 6,5/11,5 ms |
| Alta resolución, mismo barrido | 20 | 4.344 | 8 | 14,5/18,4 → 16,9/33,0 ms |
| Habitual, +4°, 0°, −4°, +4° | 20 | 4.424 | 5 | 5,0/7,3 → 6,4/11,4 ms |

En las 95 posiciones con diámetro aceptado coincidieron el valor, los extremos y el cuadro con la versión anterior. En los dos barridos que regresaron a 0° se recuperó una lectura en los diez casos analíticos. En la insuficiencia aórtica severa a +4° la diferencia entre latidos no permitió descartar la lectura con el umbral establecido. En cuatro posiciones con estenosis aórtica severa el anillo ya era insuficiente para situar el calibre. Rodero carece aquí de una etiqueta nativa separada para el tracto y dejó el diámetro pendiente en sus 120 posiciones.

Se probó también el ZIP de producción desde el lanzador local con tráfico externo bloqueado. En la revisión de los veinte informes, cada caso analítico guardó un solo diámetro. Ocho indicaron comparación bilateral. La insuficiencia cardíaca con fracción de eyección reducida y la estenosis aórtica severa conservaron la advertencia de comparación unilateral. Los diez informes de Rodero dejaron el diámetro y el área pendientes. En otra prueba de taponamiento, tras inclinar manualmente +4° y pulsar **Dimensiones PLAX**, la consola volvió a localizar PLAX, comparó por ambos lados y guardó un único diámetro de 1,98 cm. El informe dio 3,07 cm². Las dos cifras están redondeadas de forma independiente. El tiempo de la tabla corresponde a la solicitud de medición en el motor. Los latidos necesarios para completar el barrido guiado añaden tiempo de adquisición.

Una revisión técnica previa de Fable 5.2 xhigh señaló el riesgo de mezclar latidos cuando se buscan por separado la telediástole, la mesosístole y la telesístole. Esta revisión compara planos en fases homólogas y mantiene el calibre en su latido de origen. Se enviaron una consulta técnica nueva y ocho láminas A/B aleatorizadas con clave separada. El servicio devolvió el límite semanal en ambos envíos. La lectura ciega nueva queda pendiente.

## Reproducción

Ejecutar desde la revisión corregida con Chrome o Chromium WebGL2 físico, Playwright Core y ambos árboles preparados con sus dependencias. Se pueden indicar sus rutas mediante `CHROMIUM_EXECUTABLE` y `PLAYWRIGHT_MODULE`. Pillow y ffmpeg sirven para generar las figuras.

~~~sh
prev=/ruta/al/arbol-87b1e47
salida=/ruta/a/los/cines
for version in antes despues; do
  origen=.
  if [ "$version" = antes ]; then origen="$prev"; fi
  for serie in habitual alta inversa; do
    calidad=low
    angulos=0,4,-4,0
    if [ "$serie" = alta ]; then calidad=high; fi
    if [ "$serie" = inversa ]; then angulos=4,0,-4,4; fi
    EKO_CINE_QUALITY="$calidad" EKO_CINE_TSVI_TILTS="$angulos" node scripts/captureAtrialMorphology.mjs \
      "$salida/$version-$serie" "$origen" '' analytic,rodero tsvi plax sweep 80 15hz 0 0 20 100
  done
done
python3 scripts/auditPlaxLvotSweep.py "$salida/mediciones.csv" \
  --serie habitual "$salida/antes-habitual" "$salida/despues-habitual" \
  --serie alta "$salida/antes-alta" "$salida/despues-alta" \
  --serie inversa "$salida/antes-inversa" "$salida/despues-inversa"
caso=pericardial-effusion-tamponade/analytic/plax
python3 scripts/renderPlaxLvotSweep.py "$salida/antes-habitual/$caso" "$salida/despues-habitual/$caso" "$salida"
EKO_PLAX_TILT=4 EKO_MEASURES=plax-all node --import tsx scripts/verifyVentricularConsole.mjs \
  http://127.0.0.1:4173 "$salida/informe" pericardial-effusion-tamponade analytic
~~~

Para repetir la comprobación de la consola, la última orden necesita el simulador de producción abierto mediante su lanzador en el puerto indicado. Los resultados de cada caso se guardan en `consola.json`.
