# Diámetro del TSVI en el eje largo paraesternal

La revisión posterior comprueba el centrado del calibre cuando se inclina la sonda durante la adquisición. [Barrido del TSVI con retorno y control 3D](tsvi-centrado.md)

En el caso de insuficiencia cardíaca con fracción de eyección reducida e insuficiencia mitral severa, ensanchar el sector de 80° a 100° llevaba el calibre del tracto de salida del VI (TSVI) hacia una valva aórtica abierta. En alta resolución, el diámetro pasaba de 2,14 a 2,62 cm. Con la misma integral velocidad-tiempo, esa diferencia aumentaría un 50 % el volumen sistólico calculado. El calibre corregido dio 2,175 y 2,208 cm en los mismos dos cuadros. [Comparación visual](tsvi-plax/comparacion.jpg) · [Cine con pausa en el cuadro medido](tsvi-plax/cine-insuficiencia.mp4)

## Localización de la medida

La medición clínica se hace de borde interno a borde interno en mesosístole, paralela al plano anular, con atención a la correspondencia entre el nivel de medida del diámetro y el del Doppler pulsado. Esta prueba evalúa el calibre 2D del simulador. [Guía EACVI/ASE, apartado «LVOT diameter»](https://www.asecho.org/wp-content/uploads/2025/04/2017ValveStenosisGuideline.pdf)

La versión previa orientaba el calibre con el centro de la aorta visible. Al ampliar el sector entraba más aorta en el corte y cambiaba ese eje. El lector también admitía tejido de la valva y de la raíz dentro del trayecto medido. El lector actual estima el plano de la válvula abierta en el cuadro polar adquirido y busca los dos bordes internos por el lado ventricular. Empieza a 4,2 mm del plano y admite estaciones entre 1,2 y 6 mm si la cavidad dilatada se confunde con el tracto. Exige apertura reconocible, sangre subvalvular, contacto con las dos paredes y contraste local. La decisión solo usa el cine adquirido. Cuando faltan referencias, la consola identifica lo que conviene revisar.

Al congelar la mesosístole en el motor procedimental y consultar el tejido 3D, el centro del calibre anterior a 100° quedaba 0,6 mm del lado aórtico. El nuevo quedó 2,4 mm del lado ventricular. Las cinco consultas interiores a lo largo del calibre corregido identificaron sangre en ambos anchos. El parámetro nominal del caso es 2,10 cm. La luz recorrida en el modelo 3D sobre la recta final midió 2,21 y 2,18 cm a 80° y 100°, respectivamente.

| IC con FE reducida, PLAX central | Antes a 80° | Antes a 100° | Después a 80° | Después a 100° |
| --- | ---: | ---: | ---: | ---: |
| WebGL2, baja resolución | 2,240 cm | 2,520 cm | 2,171 cm | 2,175 cm |
| WebGL2, alta resolución | 2,140 cm | 2,620 cm | 2,175 cm | 2,208 cm |
| Procedimental, con consulta de tejido en el mismo cuadro | 2,240 cm | 2,420 cm | 2,180 cm | 2,177 cm |

## Verificación en cine

Se adquirieron 112 pares de cines en WebGL2 físico sobre Metal. Se emparejaron el sector, la pose, la geometría polar, la ganancia y los cuadros por su tiempo de adquisición. En los 12 348 pares de cuadros coincidieron todos los píxeles de modo B y todas las etiquetas anatómicas. En las 172 posiciones de lectura también coincidieron, incluidos sus extremos y su cuadro, los otros 1 014 calibres PLAX disponibles. El tiempo de la solicitud PLAX completa, medido al final de cada posición del barrido, pasó de 4,6 a 4,9 ms en la mediana y de 5,9 a 7,1 ms en el percentil 95. [Una fila por posición y caso](tsvi-plax/mediciones.csv)

- **Sector centrado.** Se midieron los diez casos con ambas anatomías, a 80° y 100°, en baja y alta resolución. En la anatomía analítica se obtuvo diámetro en 40 de 40 cortes. Entre los diez casos, el máximo cambio al ensanchar el sector pasó de 2,8 a 0,33 mm en baja resolución y de 4,8 a 0,33 mm en alta. Las medianas respectivas pasaron de 0,60 a 0,042 mm y de 1,20 a 0,028 mm.
- **Inclinación y regreso.** Se adquirieron nuevos latidos a 0°, +4°, −4° y de vuelta a 0°. En la anatomía analítica hubo lectura en 39 de las 40 posiciones. En la estenosis aórtica severa a +4° la apertura resultó insuficiente para situar el anillo. El diámetro reapareció al volver al centro. Una sección excéntrica todavía puede ofrecer dos bordes convincentes y una cuerda corta. En taponamiento se obtuvieron 2,00 cm al inicio, 1,43 cm a +4° y 2,02 cm al volver. En insuficiencia aórtica severa las dos lecturas centrales de distintos latidos difirieron 0,17 cm, con fases de 0,259 y 0,301 del ciclo. La instrucción de la consola pide barrer en busca del mayor diámetro reproducible.
- **Rodero.** En estos cortes el modelo de TC no identifica el tracto como una estructura separada. Sus 86 posiciones quedaron pendientes de calibre automático del TSVI. La consola permite medir a mano cuando se reconocen ambas paredes. Se comprobó el aviso en los diez casos de la versión de producción. Una reconstrucción exploratoria a partir de la cavidad y la valva solo consiguió dos contactos en 28 de los 40 cortes centrales y se descartó.
- **Ganancia.** En el caso sano, la insuficiencia cardíaca y la estenosis aórtica severa, la ganancia de −12, 0 y +12 dB dio los mismos diámetros en la anatomía analítica y la misma decisión de abstención en Rodero. En esos cines los tres ajustes del equipo también daban resultados estables con el lector anterior. Se aisló además la dependencia del brillo en una repetición del mismo mapa polar de insuficiencia cardíaca. A 100°, con niveles sangre/pared de 20/125 y 65/245 sobre 255, el lector anterior dio 2,78 y 2,42 cm. El actual mantuvo 2,177 cm en esos dos pares, en 5/50 y en 140/255. Ante una imagen completamente saturada el calibre quedó pendiente.

La sugerencia de aislar la ganancia procede de una revisión técnica anterior de Fable 5.2 con esfuerzo xhigh. Para esta iteración se prepararon ocho comparaciones A/B aleatorias con cinco cuadros contiguos y clave separada. El servicio informó que se había agotado la cuota tanto en la consulta técnica nueva como en la solicitud visual. La lectura ciega independiente queda pendiente.

## Reproducción

El script de captura de esta revisión puede ejecutarse sobre dos árboles del repositorio con dependencias instaladas. El árbol de referencia es el commit dddf1a0. Se requiere Chrome con WebGL2 físico y Playwright Core. Se pueden indicar sus rutas en CHROMIUM_EXECUTABLE y PLAYWRIGHT_MODULE. El siguiente bloque se ejecuta desde la raíz de la revisión corregida, indicando las rutas al árbol anterior y a una carpeta para los resultados.

~~~sh
prev=/ruta/al/arbol-dddf1a0
salida=/ruta/a/los/cines
casos_ganancia=normal-excellent-window,hfref-severe-mr,aortic-stenosis-severe
for version in antes final; do
  origen=.
  if [ "$version" = antes ]; then origen="$prev"; fi
  for calidad in low high; do
    for ancho in 80 100; do
      EKO_CINE_QUALITY="$calidad" node scripts/captureAtrialMorphology.mjs \
        "$salida/$version-$calidad-$ancho" "$origen" '' analytic,rodero walls plax fixed 80 native 0 0 20 "$ancho"
    done
  done
  EKO_CINE_QUALITY=low node scripts/captureAtrialMorphology.mjs \
    "$salida/$version-inclinacion" "$origen" '' analytic,rodero tsvi plax sweep 80 15hz 0 0 20 100
  for ganancia in -12 12; do
    EKO_CINE_QUALITY=low EKO_CINE_GAIN_DB="$ganancia" node scripts/captureAtrialMorphology.mjs \
      "$salida/$version-ganancia-$ganancia" "$origen" "$casos_ganancia" analytic,rodero walls plax fixed 80 native 0 0 20 100
  done
done
python3 scripts/auditLvotCalipers.py "$salida" "$salida/mediciones.csv"
node --import tsx --test src/simulator/measurements/autoPlaxAndLa.test.ts
~~~
