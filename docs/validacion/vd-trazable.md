# Trazado manual del VD durante el latido

En la apical enfocada del sano y de la hipertensión pulmonar aumentó el contraste mediano respecto de la sangre de la pared libre, el septo y el anillo en las dos anatomías, tanto en sístole como en diástole. El área y la FAC automáticas de cada posición válida fueron idénticas entre versiones. En el sano analítico, el extremo apical en sístole sigue siendo fino. En A4C convencional hubo cortes en los que la inserción fue difícil de distinguir. [Telesístole con y sin contorno](vd-trazable/pared-y-anillo.jpg) · [Cine completo de hipertensión pulmonar en Rodero](vd-trazable/hipertension-pulmonar.mp4)

Una revisión posterior corrigió la inserción apical en el VD dilatado de Rodero y repitió las medidas de esta serie. [Unión apical y FAC actualizadas](union-apical-vd.md)

## Qué cambió en la imagen

La pared libre del VD aporta dispersión adicional cuando el haz llega oblicuo a sus fibras. En el septo, la mezcla difusa aumenta hacia la superficie que da al VD. En Rodero, esa profundidad se calcula a partir de los perfiles endocárdico y epicárdico de la TC en las coordenadas de referencia. El anillo tricuspídeo analítico refleja según la orientación local de su superficie curva y su textura acompaña el descenso del tejido. Estas correcciones se aplican a los motores CPU y WebGL2.

La primera pasada mejoró la pared y el anillo, pero el contraste septal sistólico cayó 0,34 niveles de gris en la mediana pareada. La segunda pasada corrigió la respuesta septal y lo aumentó en 3,13 niveles frente al original. Los ejemplos apicales públicos de RVENet se usaron para inspección visual cualitativa del tejido durante el ciclo. [Referencia humana de RVENet](https://rvenet.github.io/dataset/)

## Diez casos con WebGL2

Se emparejaron 8.688 cuadros por versión, con las mismas fases, haces, escala, ganancia, ajustes y pose. Se adquirieron cuatro posiciones a 15 Hz en cada vista y anatomía, partiendo del centro, inclinando +4° y −4° y regresando al centro. Para el contraste regional se comparó el último latido completo de cada posición, con 1.904 cuadros por versión. La máscara de estructuras coincidió cuadro a cuadro. La FAC fue válida en 142 de las 160 posiciones, 79 de 80 en VD enfocado y 63 de 80 en A4C. En las otras 18 se reprodujo el rechazo de la medición. En hipertensión pulmonar Rodero en la enfocada, la FAC fue 33,6 %, 33,1 %, 41,1 % y 33,7 % a lo largo del barrido en ambas versiones.

El contraste es la diferencia entre el gris del tejido y el gris de la sangre adyacente, en una escala de 0 a 255. La tabla da la mediana de **los cambios en la misma posición**. Para las inserciones se midió el tejido a un máximo de 5 mm de los dos extremos del trazado automático, en el cuadro exacto de cada fase. Se incluyeron los cuadros en los que pudieron distinguirse las dos inserciones y muestrearse tejido y sangre.

| Región | Cambio en diástole | Cambio en sístole | Posiciones con datos, D/S |
| --- | ---: | ---: | ---: |
| Pared libre | +2,09 | +2,70 | 160/160 |
| Septo | +3,69 | +3,13 | 160/160 |
| Anillo tricuspídeo | +1,39 | +1,73 | 155/155 |
| Inserción lateral en TD/TS | +2,95 | +2,53 | 141/133 |
| Inserción septal en TD/TS | +3,69 | +4,31 | 134/135 |

El septo mejoró en sístole en 159 de las 160 posiciones. En A4C del sano analítico el contraste diastólico del anillo descendió 3,64 niveles en la mediana de sus cuatro posiciones. En A4C de hipertensión pulmonar Rodero descendió 0,93 en diástole. La reproducibilidad entre personas queda pendiente de la lectura ciega. [Medidas por posición](vd-trazable/posiciones.csv) · [Medidas en ambas inserciones](vd-trazable/inserciones.csv) · [Resumen numérico](vd-trazable/resumen.json)

## Reproducir el cine y preparar el piloto

Conserva un checkout de la versión de partida y otro de la versión que se quiere evaluar. El capturador usa Playwright y Chrome con Metal, seleccionados mediante `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE`. Para este ensayo la versión de partida fue `84bbe5c`. Desde la raíz de EKO ejecuta las mismas dos vistas contra cada checkout, con `ROOT` apuntando al directorio de resultados.

```sh
capturar() {
  node scripts/captureAtrialMorphology.mjs "$1" "$2" '' analytic,rodero fac rv-focused sweep 80 native 0 0 20 &&
  node scripts/captureAtrialMorphology.mjs "$1" "$2" '' analytic,rodero fac a4c sweep 100 native 0 -6 18
}
capturar "$ROOT/antes" "$BASE"
export EKO_REPLAY_CINE="$ROOT/antes"
capturar "$ROOT/despues" "$ACTUAL"
python3 scripts/auditRvTraceability.py "$ROOT" "$ROOT/resultados"
python3 scripts/prepareRvTracingPilot.py "$ROOT" "$ROOT/piloto"
```

El análisis utiliza NumPy, SciPy, Matplotlib, Pillow y FFmpeg. El generador crea cuatro ZIP independientes para lectores y coloca la clave y el analizador en `coordinacion/`. Cada lector revisa 32 cines de VD enfocado, con 32 adicionales de A4C. El formulario permite trazar sobre los cuadros exactos de TD y TS, señalar un tramo ilegible y guardar el trabajo por bloques. Se probó la descarga y recuperación de un trazado en Chrome sin red. Dos copias técnicas de los mismos polígonos reprodujeron la FAC y dieron una distancia entre bordes de cero. El piloto queda listo para recibir trazados independientes de dos a cuatro ecocardiografistas. [Instrucciones para lectores y coordinación](vd-trazable/protocolo-lectores.md)
