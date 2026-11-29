# Aparato valvular en los diez casos

Los cambios se aplican al clasificador anatómico que usa la consola en CPU y WebGL2. Conservan los centros de implantación y las dimensiones prescritas en cada caso. Rodero aporta una referencia para la escala global. Las cuerdas y las superficies móviles que se describen aquí son geometría paramétrica de EKO. [Proporciones de Rodero](../rodero.json)

| Estructura | Cambio que se puede buscar en cine |
|---|---|
| Valva mitral posterior | Dos indentaciones reducen la longitud del tercio distal en apertura y separan P1, P2 y P3. En un corte central pueden quedar fuera del plano. Al inclinar la sonda se puede interceptar una indentación durante el llenado. En cierre normal las dos hojas mantienen la línea de coaptación. |
| Valvas con prolapso o SAM | En el caso de prolapso, el desplazamiento auricular se concentra en el sector central de la valva posterior y se atenúa hacia las comisuras. En MCHO, las nuevas ramas marginal y de la zona rugosa terminan sobre la hoja anterior durante el SAM. El modelo conserva la ley temporal de arrastre sistólico. |
| Cuerdas mitrales y tricuspídeas | Cinco troncos papilares se bifurcan en diez ramas. Cada músculo papilar del VI suministra ramas a ambas valvas. Dos ramas del aparato anterior de la tricúspide siguen su papilar derecho. En la mitral reumática la rama común se prolonga y las cuerdas se engrosan según la restricción de apertura del caso. |
| Raíz y válvula aórtica | La calcificación del caso acentúa focalmente el espesor y la reflectividad en el cuerpo de las cúspides. Los focos siguen la valva en el latido. El margen libre que determina el orificio conserva su espesor previo. |
| Anillos | El anillo mitral mantiene su D, la silla de montar y los trígonos fibrosos. Su sección se adelgaza gradualmente en la porción posterior. El anillo tricuspídeo tiene menor sección hacia la pared libre que hacia la zona septal. |

Las bifurcaciones, inserciones de las cuerdas y escotaduras siguen la anatomía macroscópica descrita en corazones humanos. El depósito aórtico usa una distribución regional asimétrica. Las dimensiones elegidas para visualizar esos rasgos a la resolución del simulador son parámetros de EKO. [Lam y colaboradores, disección de cuerdas](https://doi.org/10.1161/01.CIR.41.3.449) · [Ranganathan y colaboradores, anatomía de las valvas](https://doi.org/10.1161/01.CIR.41.3.459) · [Yabusaki y colaboradores, distribución de calcio en valvas humanas](https://doi.org/10.3389/fcvm.2016.00044)

## Comprobación durante el ciclo

Desde la raíz del proyecto, `node --import tsx scripts/verifyStep3Apparatus.ts` genera el informe de geometría. Se probaron 32 fases distribuidas por el ciclo de cada caso. Los extremos de cada tronco coincidieron con su papilar y cada rama con su bifurcación e inserción en la valva, con error de coordenadas de 0 cm en las 320 poses. El clasificador reconoció como cuerdas 14.065 de 14.400 puntos del eje de las ramas y troncos. Los otros 335 puntos atravesaron tejido valvar o anular, que tiene prioridad al clasificar. En estenosis mitral reumática hubo 258 de esas coincidencias. El calibre simulado del tronco fue de 1,04 mm en el caso normal y 1,49 mm en el reumático. [Resultados de los diez casos](aparato.json)

En el caso normal, el extremo central de la valva posterior estuvo como mínimo 2,74 mm hacia el ventrículo respecto de la altura local anular mientras la apertura aórtica superaba 0,1. En prolapso alcanzó 7,00 mm hacia la aurícula, en las mismas condiciones de muestreo. Esta comprobación se hace en las coordenadas del modelo. La revisión en cine emplea los cortes que realmente adquirió la sonda.
