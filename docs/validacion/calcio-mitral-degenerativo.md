# Calcio mitral degenerativo en la estenosis aórtica severa

En A2C y A3C, durante la apertura mitral, los extremos blancos podían parecer fragmentos separados del anillo. El corte 3D de A2C en el cuadro 36, al 74 % del latido, conservaba la inserción de los velos. La señal se concentraba hacia los extremos porque el modelo aplicaba un perfil distal de calcio tanto a la estenosis mitral reumática como a la calcificación mitral concomitante del caso degenerativo aórtico. El segundo caso ahora concentra su componente de calcio cerca del anillo, con mayor señal basal en el velo posterior. La guía de la BSE describe la distribución anular y basal de la calcificación degenerativa y la distribución distal en la enfermedad reumática. [Guía BSE sobre evaluación ecocardiográfica de la válvula mitral](https://pmc.ncbi.nlm.nih.gov/articles/PMC8495880/)

Se cotejaron 28 cines WebGL2 en Apple Metal. En A2C se incluyeron los diez casos en las dos anatomías. En A3C y PSAX mitral se añadieron la estenosis aórtica y el control reumático. La comparación emparejó 4.296 cuadros con la misma sonda, fase, ganancia y profundidad. En cada cine se recorrieron 0°, +4°, −4° y regreso al centro. Los mapas de tejidos, las automediciones disponibles y las áreas de orificio encerradas en los cuadros PSAX comparables coincidieron. Los controles acumularon 147 píxeles con una diferencia de un nivel de gris sobre 255.

En el cuadro 36 de A2C, la mediana distal del velo anterior bajó de 207 a 146,5 en analítica y de 199 a 138 en Rodero. En el velo posterior analítico la punta pasó de 229 a 189,5 y la inserción de 151 a 171. El mayor contraste residual medido fue en el velo posterior analítico al volver a 0°, cuadro 142. Allí la punta pasó de 69 a 20,5 niveles por encima de la inserción. En A3C persiste una punta visible. El orificio sigue delineable en PSAX y las imágenes de la estenosis mitral reumática conservan su aspecto.

## Reproducción

Desde la raíz del repositorio, con Chrome local, WebGL2 físico, `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` disponibles, y Python con NumPy, SciPy, Pillow y Matplotlib:

```sh
git worktree add --detach ../mitral-base 1652451
npm --prefix ../mitral-base ci
mkdir -p ../capturas-calcio-mitral

EKO_CINE_DEPTH_CM=18 node scripts/captureAtrialMorphology.mjs \
  ../capturas-calcio-mitral/a2c-antes ../mitral-base '' analytic,rodero visual a2c sweep 80 native 0 0 18 80
EKO_CINE_DEPTH_CM=18 EKO_REPLAY_CINE=../capturas-calcio-mitral/a2c-antes node scripts/captureAtrialMorphology.mjs \
  ../capturas-calcio-mitral/a2c-despues . '' analytic,rodero visual a2c sweep 80 native 0 0 18 80

casos_mitral=aortic-stenosis-severe,mitral-stenosis-severe
node scripts/captureAtrialMorphology.mjs \
  ../capturas-calcio-mitral/cruce-antes ../mitral-base "$casos_mitral" analytic,rodero visual a3c,psax-mv
EKO_REPLAY_CINE=../capturas-calcio-mitral/cruce-antes node scripts/captureAtrialMorphology.mjs \
  ../capturas-calcio-mitral/cruce-despues . "$casos_mitral" analytic,rodero visual a3c,psax-mv

python3 scripts/auditMitralCalcium.py ../capturas-calcio-mitral/a2c-antes ../capturas-calcio-mitral/a2c-despues
python3 scripts/auditMitralCalcium.py ../capturas-calcio-mitral/cruce-antes ../capturas-calcio-mitral/cruce-despues
```

Las áreas de PSAX se calculan únicamente si el mapa cierra el orificio en la vista adquirida. Son comparaciones geométricas pareadas, con un trazado clínico manual pendiente.
