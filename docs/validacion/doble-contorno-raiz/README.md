# Doble contorno de la raíz en la apical oblicua

En el sano analítico, al inclinar +4° la A2C, el haz entra por el TSVI y corta la raíz en oblicuo. En el cuadro 56, al 2 % del latido, dos arcos parecían delimitar el mismo seno. El corte central tridimensional sitúa sangre sobre el arco interior y la pared vascular sobre el exterior. Una sección paralela desplazada 3,5 mm en elevación cruza la pared en el lugar del arco interior. Las cúspides ocupan una superficie diferente y cambian al abrirse la válvula.

[Latido sincronizado a 15 cuadros/s](detalle.mp4) · [Cuadro 56 junto a la referencia visual elegida](referencia-56.jpg)

## Prueba de la causa

Se reprodujo la adquisición con WebGL2 físico a 20 cm, ganancia de 0 dB y la misma persistencia de 0,35. La región de interés incluye píxeles de sangre en la sección central que coinciden con pared vascular en el corte desplazado. Los valores son niveles medios de gris de 0 a 255 en el mismo cuadro.

| Reconstrucción | Región del falso arco | Pared central |
| --- | ---: | ---: |
| Previa | 128,2 | 180,3 |
| Prueba con las cúspides silenciadas | 128,2 | 180,3 |
| Prueba con persistencia cero | 128,6 | 183,3 |
| Prueba sin aportes laterales en la luz | 74,7 | 180,4 |
| Corrección | 81,2 | 180,3 |

En la reconstrucción previa predominaba la dispersión difusa de la pared lateral proyectada dentro de la luz. La corrección compara el desplazamiento previsto por la inclinación local de la pared con la resolución axial y lateral de la imagen. En las líneas que miran a lo largo de la salida aórtica, una pared situada en un plano vecino y separada por más de una celda de resolución pierde progresivamente peso en la muestra central de sangre. La dirección del vaso procede de la unión raíz–aorta ascendente de cada anatomía. El ajuste actúa en la formación de imagen y comparte el cálculo entre CPU y WebGL2.

El ensayo de regresión reconstruye el cuadro 56 y compara la envolvente en la luz, la pared y la cúspide. La razón de amplitudes luz/pared pasó de 0,355 a 0,029. El cambio de brillo no modifica la decisión de Simpson sobre un plano oblicuo.

El espesor del haz puede producir ecos reales en la proyección de un lumen. Esta comprobación trata la segunda línea intensa que generaba el muestreo discreto del simulador. [Goldstein y Madrazo, estudio experimental sobre espesor de corte](https://pubmed.ncbi.nlm.nih.gov/6792235/)
