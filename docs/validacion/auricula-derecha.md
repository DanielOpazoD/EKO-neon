# Aurícula derecha en diez escenarios

En **Medir → Área AD** la consola busca una apical de cuatro cámaras enfocada en la aurícula derecha, ajusta el encuadre y guarda la planimetría sobre el fotograma usado. En examen se evalúa la adquisición del usuario. El contorno va de una inserción tricuspídea a la otra siguiendo el endocardio, pasa por el techo, cierra el anillo con una recta y excluye cavas, seno coronario y orejuela. Se busca el final de la sístole ventricular, antes de la apertura tricuspídea. La vista subcostal permite inspeccionar pared y pericardio. [Guía de corazón derecho de la ASE, 2025](https://www.asecho.org/wp-content/uploads/2025/03/PIIS0894731725000379.pdf)

## Volumen del modelo y área del cine

Se integró el cuerpo de la aurícula en una rejilla independiente de 1,6 mm en telediástole y 4 ms antes de la apertura tricuspídea. La tabla recoge el segundo instante. Cada objetivo procede de la ficha del escenario. Las áreas proceden de la automedición del cine y dependen de la forma y del plano de corte.

| Escenario | Objetivo (mL) | Rodero anterior (mL) | Analítico actual (mL) | Rodero actual (mL) | Área analítica (cm²) | Área Rodero (cm²) |
|---|---:|---:|---:|---:|---:|---:|
| Sano | 45 | 101,7 | 45,2 | 41,1 | 16,1 | 12,5 |
| Insuficiencia cardíaca con FEVI reducida e IM funcional | 58 | 120,0 | 57,4 | 56,6 | 19,0 | 14,8 |
| Infarto inferior antiguo | 45 | 97,4 | 44,9 | 39,3 | 16,0 | 12,7 |
| Estenosis aórtica severa | 45 | 96,6 | 45,1 | 40,8 | 15,7 | 12,0 |
| Miocardiopatía hipertrófica obstructiva | 45 | 84,2 | 45,9 | 40,8 | 16,3 | 12,1 |
| Prolapso mitral con IM primaria | 42 | 101,8 | 43,4 | 40,3 | 16,0 | 13,3 |
| Hipertensión pulmonar con disfunción del VD | 78 | 71,9 | 78,9 | 77,8 | 22,8 | 19,0 |
| Derrame pericárdico con taponamiento | 40 | 99,7 | 39,9 | 39,9 | 15,0 | 12,8 |
| Insuficiencia aórtica severa | 45 | 116,3 | 46,4 | 41,3 | 17,2 | 13,8 |
| Estenosis mitral severa | 54 | 79,2 | 52,9 | 48,8 | 17,6 | 13,4 |

El error absoluto medio frente al objetivo pasó de 48,4 a 3,0 mL en Rodero y de 3,2 a 0,7 mL en el modelo analítico. La mayor diferencia residual fue de 5,7 mL, en el infarto inferior de Rodero. El ajuste conserva el anillo tricuspídeo y las conexiones venosas. La TC media procede de adultos sanos y su adaptación a cada patología es sintética. La desembocadura de la orejuela derecha se estima geométricamente porque el atlas carece de una etiqueta independiente. [Rodero y cols., 2021](https://doi.org/10.1371/journal.pcbi.1008851)

## Cine y planimetría

Se adquirieron 80 cines en WebGL2 físico sobre Apple M5 Max. Se cruzaron los diez casos y las dos anatomías con A4C, apical enfocada en el corazón derecho, apical dedicada a la AD y subcostal de cuatro cámaras. Cada cine tiene 19 fotogramas de latido con sonda quieta y siete con inclinaciones entre −4° y +4°. La profundidad de captura fue de 20 cm con un sector de 80°. La referencia previa contiene 60 cines en los tres planos que ya existían.

- La planimetría dedicada se obtuvo en las 20 combinaciones de caso y anatomía. El trazado cubrió entre 99,1 % y 100 % de la sangre visible del lado auricular de la línea que une los anclajes. Si se incluye la sangre vestibular del otro lado de esa recta, la cobertura del cuerpo completo fue de 93,8 % a 99,9 %. Entre 93,5 % y 100 % de la superficie trazada correspondió a sangre auricular. En ninguna medición entraron píxeles de cavas, seno coronario u orejuela.
- Las 20 adquisiciones a 9 cm y las 20 con un sector de 20° se rechazaron. Con zoom de 2,5× se rechazaron 18, y las otras dos aún contenían la cavidad completa. En la consola de producción, las diez pruebas guiadas empezaron a 12 cm y llegaron a 16 cm antes de guardar el área.
- En la subcostal se ajustaron la interfaz hígado-diafragma y el plano de Rodero a su propia geometría. El ajuste respeta las sombras pleurales. La AD fue visible en todos los fotogramas del latido estacionario de los 20 cines subcostales. La galería permite revisar los planos y los barridos laterales fotograma a fotograma.

## Pared libre y taponamiento

Se repitieron los mismos haces y fases con la inversión local de la pared derecha desactivada. El dorado del vídeo de control representa esa posición de referencia y el turquesa la pared adquirida. El cálculo mantiene la ventana acústica visible. La penetración se expresa como percentil 98 de la distancia desde la zona de sangre desplazada hasta la cavidad que sigue visible en ese mismo plano. Es una medida geométrica del simulador, dependiente del corte.

En la apical enfocada del taponamiento la penetración máxima fue de 6,2 mm en el analítico y 6,3 mm en Rodero. En la subcostal fue de 2,8 y 5,6 mm. En el sano y en la hipertensión pulmonar el mismo control dio 0 mm. En ambos modelos se comprobó la presencia de líquido entre el epicardio y el saco parietal en los cines del taponamiento. La inversión se verifica como fenómeno de la pared a lo largo del ciclo. [Gillam y cols., estudio ecocardiográfico de inversión auricular derecha](https://pubmed.ncbi.nlm.nih.gov/6861307/)

## Navegador y entregables

El navegador generó la vista exterior y un corte de la cavidad en telediástole y telesístole para cada caso y anatomía. Se corrigió una malla abierta en el caso de insuficiencia cardíaca que hacía rebosar el relleno del corte. En las 40 secciones, la diferencia máxima entre los píxeles pintados y el área calculada de la sección de la malla fue de 0,35 %.

La [galería local con los diez cines](../../build/auricula-derecha/galeria/index.html) incluye la [tabla de mediciones](../../build/auricula-derecha/galeria/mediciones.csv), las imágenes antes y después y los cortes tridimensionales. El [cine de taponamiento](../../build/auricula-derecha/galeria/taponamiento-pared.mp4) compara pared y control. La comprobación usa la anatomía y las etiquetas del simulador. La comparación ciega con ecocardiografistas sigue pendiente.

## Reproducción

Se requieren las dependencias del proyecto, Playwright, Chromium con WebGL2 físico, ffmpeg y Python con NumPy, SciPy, Matplotlib y Pillow. El segundo argumento del capturador identifica la copia de código que se quiere evaluar. Las carpetas ANTES y FINAL deben corresponder a las versiones respectivas.

```sh
node scripts/captureAtrialMorphology.mjs "$FINAL" . '' analytic,rodero ra a4c,rv-focused,ra-focused,subcostal-4c
node --import tsx scripts/verifyAtrialShape3d.ts "$FINAL" '' ra
node scripts/captureAtrialNavigator.mjs "$FINAL" '' ra
node --import tsx scripts/verifyRightAtrialMotion.ts "$FINAL"
python scripts/renderRightAtrialMorphology.py "$ANTES" "$FINAL" "$GALERIA"
node --import tsx scripts/verifyAtrialConsole.mjs "$URL_LOCAL" "$CONSOLA" webgl2 ra
```
