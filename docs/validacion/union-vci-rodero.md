# Unión de la vena cava inferior con la aurícula derecha en Rodero

En la subcostal de cava del sano, durante la inspiración, la vena parecía terminar antes de llegar a la aurícula derecha. En el cuadro 61, al 49 % del ciclo, el corte oblicuo del volumen de Rodero muestra pared y pericardio entre las dos luces. La distancia entre las muestras de sangre más próximas era de 3,08 mm con un muestreo tridimensional de 0,5 mm. La cava y la aurícula pertenecían a componentes distintos. [Mismo corte del volumen antes y después](union-vci/mismo-corte.jpg)

La cava estaba registrada a una posición fija de su desembocadura en la TC. La aurícula se movía durante el latido. Ahora el tramo proximal sigue ese movimiento con el mismo mapa usado por el tejido auricular. La transición termina a 6,5 mm de la desembocadura. En la sección situada a 1,7 cm, la prueba geométrica conserva el calibre esperado y vuelve a encontrar un trayecto de sangre continuo hasta la aurícula durante el olfateo. La clasificación comparte los mismos parámetros en CPU y WebGL2.

## Verificación

La comparación empareja la fase, el haz y los ajustes de cada adquisición. En cada sector se mide la distancia mínima entre las etiquetas de cava y de sangre auricular derecha. La cifra en píxeles depende del corte y de la sombra. La continuidad del lumen se comprobó aparte en el volumen. El registro contiene espiración e inspiración a 0°, las dos pausas desviadas +14° y respiración libre al volver a 0°.

Se ensayó también una sonda fija orientada hacia el punto medio del recorrido de la desembocadura. El encuadre mejoró en el sano, pero en la insuficiencia aórtica severa Rodero se perdió el diámetro de inspiración a 0°. Se conserva el preset original, con el que se pueden repetir los mismos haces.

En los 20 cines y 1.262 cuadros WebGL2 emparejados, las 10 pistas analíticas conservaron la imagen y las etiquetas. En Rodero, entre los 517 cuadros a 0° con ambas luces visibles, las separaciones mayores de dos píxeles pasaron de 161 a 108. En la estenosis aórtica severa, cuadro 13 a 0° en espiración, la separación bajó de 1,10 a 0,22 cm con la misma sonda. [Comparación del cuadro sin guías](union-vci/misma-sonda.jpg)

En el sano persiste sombra en la unión, en especial durante la inspiración. En el cuadro 61 la separación aparente pasa de 1,18 a 1,09 cm. Tras volver al centro, el cuadro 249 del ciclo respiratorio libre pasa de 0,93 a 1,03 cm. En la MCHO con SAM, los cuadros 57 y 61 en inspiración a 0° pasan de 1,36 a 1,67 cm. La mayor separación aparente final es de 1,71 cm en insuficiencia aórtica severa, cuadro 61 inspiratorio a 0°. El plano puede dejar de mostrar una parte del trayecto ya continuo en 3D.

Las 60 mediciones al centro se mantienen disponibles y las 40 a +14° se rechazan en ambas revisiones. El mayor cambio con el mismo preset fue de 1,4 mm en la espiración del caso de hipertensión pulmonar Rodero, en el cuadro 12. Su diámetro espiratorio e inspiratorio pasó de 2,56 y 1,88 cm a 2,42 y 1,88 cm. En el sano pasó de 1,56 y 0,66 cm a 1,60 y 0,68 cm. En insuficiencia aórtica severa mantuvo ambos resultados, de 1,52 y 0,40 cm a 1,56 y 0,34 cm. [Resultados de consola por adquisición](union-vci/mediciones.csv)

Para repetir las adquisiciones con la versión correspondiente, ejecuta `node scripts/captureCavalRvMitral.mjs "$SALIDA" . cava '' analytic,rodero` en dos checkouts. El registro `cine.json` conserva las fases e identificadores de cada cuadro y `etiquetas.gz` guarda el mapa polar. La prueba `src/simulator/anatomy/ivcOstium.test.ts` comprueba la continuidad 3D y el calibre en la sección de medición.
