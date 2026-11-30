# Medición automática de la aurícula izquierda

La revisión posterior de tamaño y contornos incluye los dos modelos en diez casos y cuatro vistas, con integración 3D y cines. [Morfología auricular y resultados](morfologia-auricular.md)

En **Medir → VI y AI · Volúmenes**, los botones **Área y volumen AI · A4C** y **Área y volumen AI · A2C** congelan la telesístole y muestran el área encerrada por la línea y el volumen monoplano calculado sobre esa misma línea. El contorno sigue la pared interna, une las dos inserciones del anillo mitral y excluye la orejuela y las desembocaduras de las venas pulmonares. [ASE/EACVI, sección 9.1 y tabla 11](https://www.asecho.org/wp-content/uploads/2016/02/2015_ChamberQuantificationREV.pdf#page=25)

En práctica, si el sector corta el techo, EKO amplía la profundidad en pasos de 2 cm y adquiere un latido con el nuevo ajuste. También comprueba los bordes laterales y el zoom. Si el alumno ya eligió una profundidad mayor en una imagen congelada, primero adquiere el cine con esa profundidad. En examen, el alumno maneja la sonda y los controles. Un intento con la aurícula cortada devuelve una indicación y deja el recuento de mediciones intacto. Los trazados antiguos marcados como inválidos por profundidad quedan fuera del cálculo del volumen biplano y de su índice.

## Comprobación en los diez casos

En cada casilla se lee la profundidad final, el área y el volumen **de ese plano**. Cada intento comenzó a 16 cm en la interfaz de producción, con anatomía analítica y trazador WebGL2. Son resultados de un latido simulado y pueden variar ligeramente al repetir la adquisición.

| Caso | A4C | A2C |
| --- | --- | --- |
| Normal | 16 cm · 15,9 cm² · 42 mL | 16 cm · 15,7 cm² · 44 mL |
| Insuficiencia cardíaca con FE reducida e IM funcional | 18 cm · 25,7 cm² · 85 mL | 18 cm · 23,1 cm² · 74 mL |
| Infarto inferior e inferolateral | 16 cm · 17,1 cm² · 48 mL | 16 cm · 16,6 cm² · 48 mL |
| Estenosis aórtica severa | 18 cm · 23,7 cm² · 79 mL | 18 cm · 21,9 cm² · 70 mL |
| Miocardiopatía hipertrófica con SAM | 16 cm · 21,6 cm² · 70 mL | 16 cm · 21,1 cm² · 69 mL |
| Prolapso mitral con insuficiencia primaria | 16 cm · 24,3 cm² · 82 mL | 16 cm · 23,7 cm² · 81 mL |
| Hipertensión pulmonar con afectación del VD | 16 cm · 14,3 cm² · 36 mL | 16 cm · 14,6 cm² · 40 mL |
| Derrame pericárdico con signos de taponamiento | 16 cm · 13,1 cm² · 31 mL | 16 cm · 13,6 cm² · 36 mL |
| Insuficiencia aórtica crónica severa | 16 cm · 19,4 cm² · 57 mL | 16 cm · 18,4 cm² · 55 mL |
| Estenosis mitral reumática severa | 16 cm · 26,7 cm² · 93 mL | 16 cm · 26,6 cm² · 96 mL |

En la versión anterior, la consola aceptaba el volumen aunque el techo de la aurícula del caso de insuficiencia cardíaca tocara el borde del sector. El aviso aparecía después de guardar la cifra. [A4C anterior a 16 cm](../../build/area-auricular/antes-insuficiencia-a4c.png) · [A4C corregida a 18 cm](../../build/area-auricular/webgl2-insuficiencia-a4c.png)

La verificación geométrica compara cada polígono con la cavidad auricular identificada en el mismo fotograma del simulador. Cuenta la superficie visible cubierta, el tejido ajeno incluido y el área que marca la línea dibujada. Se probaron cortes a 12, 16, 18, 20 y 22 cm, además de un encuadre muy superficial, zoom de 2× y un sector estrecho en el caso de insuficiencia cardíaca. Esta referencia es interna al simulador. [Medidas por fotograma](../../build/area-auricular/cobertura.json)

Para los volúmenes del VI y del VD se comprueban tanto la telediástole como la telesístole. En las mediciones lineales de PLAX y VCI se comprueba que quepan los extremos del calibre. La prueba de examen incluye un cuadro congelado a 16 cm, el ajuste del mando a 18 cm y la nueva adquisición. [Resultados en examen](../../build/area-auricular/examen.json) · [Pruebas ventriculares](../../build/area-auricular/ventriculos.json)

## Reproducción

Desde la raíz del repositorio, con las dependencias instaladas y el directorio de salida creado, se puede repetir la prueba geométrica con `node --import tsx scripts/verifyAtrialCoverage.ts build/area-auricular/cobertura.json`. Para repetir la prueba de consola se ejecuta `node --import tsx scripts/verifyAtrialConsole.mjs http://127.0.0.1:43722 build/area-auricular webgl2` sobre el paquete abierto, o se usa `atlas` como último argumento. El script admite las rutas locales de Playwright y Chromium mediante `PLAYWRIGHT_MODULE` y `CHROMIUM_EXECUTABLE`. [WebGL2](../../build/area-auricular/webgl2-10-casos.json) · [Atlas](../../build/area-auricular/atlas-10-casos.json) · [Verificación sin internet](../../build/area-auricular/offline.json)
