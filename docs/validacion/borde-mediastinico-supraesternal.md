# Falso borde junto al arco aórtico

En la vista supraesternal, una línea recta y brillante parecía prolongar el borde inferior del arco y cortar la aorta descendente. En el cuadro 15 del sano con Rodero, la línea seguía el límite mediastino–pulmón. Su extremo más lateral estaba a más de 5 cm por encima de la unión anatómica con la aorta descendente. El corte cruzaba la prolongación superior de un volumen que el modelo usaba como soporte periaórtico.

Redondeamos el extremo superior de este soporte y la unión con el mediastino superior. Las superficies se ajustan a la altura de la unión con la aorta descendente de cada caso y son independientes del plano de sonda. Las paredes, los diámetros y las ramas de la aorta conservan su geometría. El contorno del tejido mediastínico sigue siendo aproximado. [Referencia humana supraesternal, figura 15](https://pmc.ncbi.nlm.nih.gov/articles/PMC8493765/#f15-rg.2021200133)

En ese cuadro, el contraste mediano de la raya respecto de sus dos flancos pasó de +90 a −4 niveles de gris sobre 255. La auditoría mide los mismos puntos del antes y el después y cuenta las muestras aórticas visibles para detectar oclusiones acústicas.

## Reproducción

Captura ambos modelos anatómicos con `scripts/captureAtrialMorphology.mjs` en modo `visual`, a 15 Hz y con las guías apagadas en `suprasternal-arch,psax-apex`. Usa `EKO_REPLAY_CINE` en la versión corregida para conservar las poses originales a 0°, +4°, −4° y de regreso. La auditoría compara la posición, el haz, la fase, el reloj y los ajustes de cada par. Exporta los cines sincronizados y los recuentos de tejido por posición.

```sh
python3 scripts/auditSuprasternalCuff.py "$ANTES" "$DESPUES" "$SALIDA"
```
