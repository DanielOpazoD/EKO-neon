# Valvas, techo auricular y origen del flujo mitral

Se compararon los diez pacientes en anatomía analítica y Rodero con el mismo reloj, sonda, ganancia y formador en cada par de modo B. Se adquirieron 120 cines antes y otros 120 después en WebGL2 físico, con 18.096 cuadros por versión. En PLAX, A3C, A4C, A2C, apical enfocada del VD y PSAX papilar la maniobra fue centro, +4°, −4° y vuelta al centro. El antes corresponde a `ea3f95c`. Los cambios de foco de la práctica de insuficiencia mitral se evaluaron además desde su nueva ventana en color y CW.

## Valvas y bordes medibles

El grano de la cúspide aórtica queda ligado al mismo punto de la valva durante su apertura. La respuesta especular de la mitral utiliza la curvatura en sus dos direcciones. En PLAX analítico, la mediana del cambio absoluto de gris fue 6,9 niveles sobre 255 en la valva anterior mitral y 13,1 en la aórtica. La superposición mediana de sus etiquetas en las cuatro vistas comprobadas fue 1,00. La comparación visual con PLAX humano aún muestra tramos de borde continuo. [Antes y después en PLAX](valvas-cavidades-flujo/valvas-plax.jpg) · [Referencia humana TU/e](https://github.com/open-h/Open-H-RF/blob/main/datasets/tue-cardiac/README.md)

En 78 posiciones medibles la FAC del VD dio la misma cifra. En 68 pares biplanos válidos de Simpson, las diferencias máximas fueron 0,80 mL en telediástole, 1,26 mL en telesístole y 1,17 puntos de fracción de eyección. En 30 diámetros de TSVI medibles la diferencia fue cero. Hubo dos cambios de aceptación en A2C Rodero a −4°. En insuficiencia aórtica se pudo medir el VI. En MCHO la medición de la AI pidió recuperar el plano y volvió a estar disponible al centrar la sonda. [Mediciones por paciente, vista e inclinación](valvas-cavidades-flujo/mediciones.csv)

## Cavidades y relación con el septo

Se ensanchó la transición entre el techo y las paredes laterales de la AI analítica conservando la inserción mitral. La anchura relativa mediana del techo en telesístole pasó de 0,693 a 0,726 en A4C y de 0,784 a 0,822 en A2C. Las medianas de los contornos humanos disponibles fueron 0,83 en A4C (7 estudios) y 0,85 en A2C (6 estudios). Los pacientes humanos y simulados tienen patologías diferentes. En Rodero los valores fueron 0,571 → 0,561 y 0,550 → 0,555. El techo del atlas sigue siendo más estrecho. [Contornos y definición del descriptor CAMUS](morfologia-auricular.md) · [Publicación de CAMUS](https://doi.org/10.1109/TMI.2019.2900516)

En las 40 apicales centradas a resolución alta se aceptó el área auricular y la cobertura mínima fue 96,98 % del cuerpo auricular etiquetado. La inclusión medida de orejuela y venas pulmonares fue 0 cm². En los 40 cortes de la malla 3D en telediástole y telesístole, la máxima diferencia de superficie entre la intersección geométrica y los píxeles pintados fue 0,73 %. El máximo error de volumen telesistólico respecto al objetivo del escenario fue 4,08 mL. [Área y cobertura de la AI](valvas-cavidades-flujo/auricula.csv) · [Cortes del navegador 3D](valvas-cavidades-flujo/auricula-3d.jpg)

Se volvió a medir el aplanamiento del septo en PSAX papilar. En el caso sano y el de hipertensión pulmonar, los índices de excentricidad telesistólicos fueron 0,96 y 1,25 en la anatomía analítica y 1,25 y 1,83 en Rodero. El atlas sano ya muestra mayor aplanamiento en este corte. Esta revisión del VD fue un control de anatomía y mediciones durante la modificación de la AI.

## Concordancia de color y CW

El chorro excéntrico busca la pared sanguínea de la AI de la anatomía activa en cada fase y gira siguiendo esa pared. El foco de práctica usa la trayectoria del cuello durante la sístole. El trazado automático del VTI comprueba que la envolvente procede de flujo hacia la AI sobre el mismo haz y latido. La escala espectral se conservó.

- El cuello fue visible y medible en las 18 combinaciones de IM funcional, prolapso y MCHO con SAM, dos anatomías y tres vistas (PLAX, A4C y A3C). Se revisaron 1.440 pares 2D/color en los diez casos y se rechazaron las 4.320 colocaciones deliberadamente erróneas de los cálipers.
- En A4C, la Vmáx del trazado CW fue 4,82 y 4,76 m/s en IM funcional y 4,19 y 4,31 m/s en prolapso, en analítica y Rodero respectivamente. Cambiar por separado la ganancia de color y Nyquist conservó el resultado espectral. Las veinte adquisiciones con el cursor desviado 14° rechazaron el VTI mitral.
- En la insuficiencia aórtica severa, el trazador genérico podía seguir una envolvente de 3,39 m/s. El VTI específico rechazó esa atribución en ambas anatomías, tanto en la selección del latido como en la de dos puntos. En MCHO con SAM el color mostró el cuello y el CW de A4C pidió realinear el haz. En una segunda adquisición en A2C Rodero, el trazado aceptó 5,54 m/s y 72,57 cm, también al seleccionar el intervalo con dos puntos. El desvío de 14° volvió a rechazarlo. En la anatomía analítica persistió la ambigüedad en las tres ventanas apicales exploradas. [Barrido adicional en MCHO](valvas-cavidades-flujo/sam-apical.csv)
- En 58 de 60 intentos se adquirió tira. Los 928 cuadros de color se emparejaron con una columna del mismo latido, con un desfase máximo de 2,61 ms. Los dos intentos restantes fueron el PW normal Rodero. La localización automática pidió una vista con TSVI identificable en A5C y A3C. En el modelo analítico se obtuvo 1,01 m/s a 0,49 cm de la válvula y 0,29 m/s al desplazar la muestra 1,8 cm hacia el ventrículo.

[Secuencias de color y modo B](valvas-cavidades-flujo/flujo-mitral.jpg) · [Resultados y abstenciones en los 60 intentos](valvas-cavidades-flujo/duplex.csv) · [Recomendaciones ASE sobre regurgitación valvular](https://www.asecho.org/wp-content/uploads/2017/04/2017VavularRegurgitationGuideline.pdf)

Como control externo del eje de velocidades se repitió el PW del TSVI normal y el CW aórtico de la estenosis severa frente a EchoXFlow. El PW dio 0,979 m/s y 17,94 cm frente a medianas de 0,924 m/s y 19,64 cm (13 estudios). El CW alcanzó el pico al 31,9 % frente al 29,5 % en las referencias (8 estudios). El fondo tras la eyección sigue más oscuro. Estas referencias corresponden al tracto de salida y a la válvula aórtica. [EchoXFlow](https://huggingface.co/datasets/Ahus-AIM/EchoXFlow)

## Reproducción

`scripts/captureAtrialMorphology.mjs` en modo `visual` exporta los barridos y sus contornos. La variable `EKO_REPLAY_CINE` acepta el directorio de la adquisición anterior para repetir la misma sonda. El modo habitual de alta resolución y los scripts `verifyAtrialShape3d.ts` y `captureAtrialNavigator.mjs` generan las series auriculares y cortes 3D. `captureCavalRvMitral.mjs` con los grupos `vd,mitral` obtiene los pares 2D/color y `verifyMitralWallFlow.ts` comprueba las trayectorias 3D. Las capturas requieren WebGL2 con Metal y las variables `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE` apuntando a Playwright y Chrome.

Con las adquisiciones guardadas en `antes`, `despues`, `antes-ai`, `despues-ai`, `antes-flujo` y `despues-flujo`, se pueden repetir las comparaciones usando la carpeta del ensayo como argumento.

```sh
node scripts/captureValveConcordance.mjs "$ensayo/duplex-entrega"
python3 scripts/auditValveFidelity.py "$ensayo" "$ensayo/resultados"
node --import tsx scripts/auditBiplaneReplay.ts "$ensayo"
python3 scripts/auditValveConcordance.py "$ensayo"
python3 scripts/renderValveFidelity.py "$ensayo"
```

La galería ciega contiene diez pares de cinco cuadros consecutivos por secuencia, incluidos dos controles idénticos. El registro de versión y localización se guarda por separado. El decodificador exige el modelo, el esfuerzo y las huellas de las imágenes recibidas. El 30 de noviembre de 2026, Fable 5.2 xhigh y Opus 5.5 xhigh devolvieron el límite semanal de la cuenta sin entregar lectura. La preferencia visual independiente queda pendiente.
