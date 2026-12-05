# La forma elegida para la pared lateral de la AI

La A4C de Rodero incorpora el hombro anterolateral elegido en la primera ronda. En la insuficiencia cardíaca con IM funcional, la reconstrucción prolonga la curva desde la inserción mitral hasta la porción distal de la aurícula. Se aplica al volumen material tridimensional y acompaña a la sonda en todas las vistas.

Las superficies se reconstruyeron después del ajuste de las cavidades de cada caso. La huella del volumen y las dimensiones del atlas identifican los diez campos revisados. Una geometría personalizada conserva su ajuste propio. El movimiento del corazón utiliza las referencias del volumen original. La consola, el mapa de tejidos y el navegador 3D leen la misma superficie de Rodero. En el volumen diastólico de la AI la diferencia es de +3,28 a +4,43 % con respecto al ajuste publicado anteriormente.

La forma analítica de la primera terna se ensayó también en la consola completa. En el taponamiento atravesó 17 de 28.860 puntos del esófago y desplazó una vena pulmonar fuera del A2C de control. En el Doppler se perdió la medición del tiempo de hemipresión de la insuficiencia aórtica en la prueba de regresión. En la aplicación publicada, la anatomía analítica conserva su superficie validada. En la nueva ronda del techo posterior, el control analítico reproduce la referencia experimental de la primera ronda para mantener la comparación ciega.

La prueba de la pared incluye una sección del caso con FE reducida que atraviesa sucesivamente sangre, miocardio auricular y espacio exterior. Las pruebas vecinas cubren el ostio venoso y la continuidad de la pared posterior. La matriz WebGL2 se ejecuta comparando la nueva consola con el cine de la forma elegida para Rodero y con la versión clínica previa para la analítica.

## Regenerar la tabla

Se parte de la carpeta creada por la [primera ronda de preferencias](README.md). La tabla contiene índices diferenciales y el identificador de tejido esperado al final del ajuste. Las etiquetas nativas proceden de la malla media de Rodero et al. (2021), con las modificaciones de EKO-OPENAI. La atribución acompaña al simulador y al paquete offline. [Dataset y licencia](https://zenodo.org/records/4593739)

```sh
python3 scripts/preferencias/empaquetar_hombro_ct.py \
  primera/volumenes primera/superficies/hombro.json \
  src/simulator/anatomy/volume/ctLeftAtrialShoulder.json
```
