# Prueba de funcionamiento sin internet

La prueba abre el paquete de producción en un perfil temporal de Chromium. Un servidor HTTP en la interfaz de loopback entrega los archivos. Toda petición del navegador destinada a un servidor externo pasa por un proxy local que rechaza la conexión. Antes de abrir EKO, una petición HTTPS de control debe fallar y dejar constancia en el proxy. La prueba falla si aparece después otro destino externo.

El recorrido abre y recarga el simulador, alterna las cuatro combinaciones de anatomía y formación de imagen, cambia del caso normal al de estenosis aórtica severa y activa Doppler color. Para cada combinación, lee en el panel de diagnóstico los datos de **dos fotogramas sucesivos**, espera a que finalice la carga solicitada y comprueba que el lienzo ecográfico contiene intensidad visible. Comprueba también que el navegador recibió los archivos locales de Rodero, COLE, el worker y las fuentes.

## Repetir

Con la compilación de producción disponible y Playwright con Chromium instalado en la máquina de prueba:

```sh
node scripts/verifyOffline.mjs dist docs/paso-1/offline/verificacion.json
```

Si Playwright está instalado fuera del repositorio, asignar a `PLAYWRIGHT_MODULE` la ruta al módulo `playwright` o `playwright-core`. Para usar una instalación específica de Chromium, asignar a `CHROMIUM_EXECUTABLE` la ruta del ejecutable.

Para probar el ZIP de terreno, extraerlo, iniciar su lanzador y pasar la dirección de loopback que indique, junto con la ruta al `dist` extraído. El verificador contrasta el HTML servido con el del paquete y realiza el mismo recorrido.

```sh
EKO_OFFLINE_URL=http://127.0.0.1:PUERTO node scripts/verifyOffline.mjs \
  "/ruta/al/paquete/extraído/dist" docs/paso-1/offline/paquete.json
```

El informe JSON identifica el navegador, el hash del HTML, los recursos locales, los fotogramas, la ruta de renderizado y las solicitudes bloqueadas. El ensayo utiliza Chromium sin interfaz con ANGLE/SwiftShader. Los tiempos de respuesta y el rendimiento de la GPU física del equipo de terreno requieren una medición en ese equipo.
