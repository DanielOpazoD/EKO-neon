# Decisión sobre el Doppler y la fiabilidad de las mediciones

Conservamos la textura del PW del TSVI y el tiempo al pico del CW ajustado. La corrección de esta entrega afecta al uso de las mediciones. La consola y el informe conservan el VTI registrado fuera del TSVI para poder revisarlo. Cuando la evaluación de la captura marca la colocación como inválida, excluyen ese PW del volumen sistólico Doppler, del área valvular aórtica por continuidad y del índice adimensional (DVI). El DVI se puede mostrar cuando hay dos VTI utilizables, incluso antes de medir el diámetro del TSVI.

## Qué ocurrió al mover la sonda

Se adquirieron 50 tiras en Chrome con WebGL2/Metal. Se exploraron los cinco casos de la edición EKO-AEA86D2D16, con cinco inclinaciones y dos modalidades por caso. La puerta PW y el cursor CW se fijaron en el A5C central de cada caso. Al inclinar sólo se modificó la sonda. Se comprobaron todos los ejes de tiempo y velocidad y los demás controles frente a la toma central de la misma serie. La imagen 2D se formó en GPU y la tira Doppler con el sintetizador de producción en CPU. [Protocolo y criterios previos](PROTOCOLO.md) · [Las 50 mediciones](adquisiciones.csv)

| Caso sintético | PW con autotrazado, de 5 | CW con autotrazado, de 5 |
|---|---:|---:|
| Normal | 5 | 5 |
| Estenosis aórtica severa | 4 | 5 |
| Miocardiopatía hipertrófica obstructiva con SAM | 1 | 5 |
| Disfunción sistólica con insuficiencia mitral severa | 3 | 5 |
| Alteración segmentaria inferior | 4 | 5 |

El PW produjo 17 trazados. En 11, el centro de la muestra ocupaba el TSVI en más de la mitad de los cuadros de eyección central. Las otras seis tomas también dieron un número. Por ejemplo, en el caso normal el VTI pasó de 17,94 cm en el centro a 4,89 cm al inclinar −6°. La muestra ocupó el TSVI en 21 de 27 cuadros en el centro y en 3 de 27 tras inclinar. De los ocho intentos sin trazado, cinco tuvieron señal sistólica insuficiente y tres presentaron aliasing, los tres en la MCHO. El criterio temporal de esta auditoría describe el cine. La corrección del producto utiliza el juicio de colocación ya registrado para cada captura.

| Inclinación de la sonda | Pico CW en EA severa (% de eyección) | Pico CW en MCHO (% de eyección) | Vmáx EA (m/s) | Vmáx MCHO (m/s) |
|---:|---:|---:|---:|---:|
| −6° | 38,5 | 80,0 | 0,49 | 1,18 |
| −3° | 43,2 | 72,3 | 0,82 | 1,81 |
| 0° | 31,9 | 79,2 | 4,15 | 3,68 |
| +3° | 31,9 | 77,1 | 4,22 | 3,62 |
| +6° | 29,8 | 77,3 | 3,44 | 3,63 |

El pico de la obstrucción dinámica fue posterior al de la EA en las cinco posiciones. El margen mínimo fue 29,2 puntos porcentuales. En la EA a −3°, el máximo del rayo central correspondió a la cavidad del VI y la Vmáx medida bajó de 4,15 a 0,82 m/s. El signo y el orden temporal persistieron al perder el chorro rápido. La posición del pico describe la forma de la envolvente y la velocidad depende de qué flujo intercepta el haz.

![Envolventes CW de ambos casos en A5C central y posición del pico en cada inclinación](cw-inclinacion.png)

## Contraste con otros exámenes de EchoXFlow

Tras excluir los 21 exámenes de la calibración original, el cribado aportó tres exámenes con máxima velocidad aórtica trazada entre 3,5 y menos de 4,0 m/s. Se recuperaron y verificaron siete polilíneas de cuatro grabaciones y se dio el mismo peso a cada examen. La mediana del tiempo al pico fue 26,5 % de la eyección. El ajuste de la EA se acercó a los tres exámenes y redujo el error absoluto mediano de 20,3 a 5,4 puntos porcentuales. Estos registros proceden del mismo conjunto y de una banda de velocidad adyacente. Su diagnóstico valvular individual carece de adjudicación. [Resultados por examen](resultados.json) · [Publicación de EchoXFlow](https://arxiv.org/abs/2605.05447)

## Corrección comprobada en la consola

El problema se producía cuando todos los intentos PW se habían calificado como técnicamente inválidos. La función de promedio recuperaba entonces los intentos disponibles para conservarlos en la hoja docente. El panel y el informe utilizaban ese mismo promedio para calcular el flujo. Ahora ambos consultan una función que comprueba la colocación antes de construir los derivados. Las advertencias y los registros históricos sin evaluación de colocación conservan su tratamiento previo.

En un perfil de prueba se reprodujeron las coordenadas y la orientación tridimensional de la sonda del caso normal. Se pulsaron los botones ordinarios de autotrazado PW y CW. El PW con la muestra en el septo dio 2,60 cm y quedó visible en la hoja. Al recentrarla en el TSVI se obtuvieron 18,42 cm. Con un VTI aórtico de 20,44 cm, el simulador calculó un DVI de 0,90 antes de medir el diámetro. Al medir 2,10 cm en PLAX aparecieron también el volumen sistólico y el área por continuidad. Al retirar la captura PW centrada, el informe retiró los tres derivados y la consola indicó recolocar la muestra. [Lecturas de la consola](consola.json) · [Aviso con el valor bruto visible](pw-fuera-del-tsvi.png)

Las 524 pruebas del proyecto pasaron. Se repitieron las once adquisiciones de referencia después de la corrección. Los once PNG y los doce JSON, incluido el índice, coincidieron byte por byte con los del paso 4 ajustado. El paquete general se abrió desde su lanzador de macOS en Chromium con Metal y con las conexiones exteriores bloqueadas. La prueba cubrió arranque en frío, recarga, las cuatro combinaciones de anatomía y formación de imagen y un cambio de caso con Doppler color. A la fecha de esta entrega sigue pendiente la evaluación por especialistas. [Verificación del paquete](paquete-offline.json)

## Entrega y reproducción

El paquete de escritorio verificado en esta revisión incorpora la corrección. La edición ciega de lectores tiene sus propios ZIP y su correspondiente clave. [Paquete de terreno de esta revisión](../../../build/decision-tecnica/EKO-OPENAI-offline-macOS.zip) · [Cincuenta PNG, manifiestos e índice de adquisición](../../../build/decision-tecnica/barrido-cinco-casos.zip)

Los comandos se ejecutan desde la raíz del repositorio con el entorno de Chrome/Metal y Python del paso 4.

```sh
node scripts/captureStep4Doppler.mjs --pilot-sweep --out build/paso4-barrido-piloto
python3 scripts/analyzePilotSweep.py --salida build/decision-repetida
node scripts/verifyLvotFlow.mjs build/paso4-barrido-piloto build/decision-consola
```

El ZIP de evidencia clínica existente en `build/paso-4/EchoXFlow-validacion-offline.zip` contiene los fragmentos requeridos por el analizador. Las estadísticas clínicas derivan de EchoXFlow, de Stenhede, Sulkowska, Orstad, Schirmer y Ranjbar, y se distribuyen bajo CC BY-NC-SA 4.0. [Procedencia y licencia](../echoxflow/README.md)
