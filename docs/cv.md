# Actualizar el CV

El CV se genera en español e inglés a partir de una misma plantilla HTML. Los archivos de `public/` incluyen los estilos y la foto para poder abrirse sin conexión.

- Editar el contenido en `src/data/resume.ts`.
- Ajustar el diseño en `src/components/resume/resume.css` y la estructura en `src/components/resume/ResumeSheet.tsx`.
- Ejecutar `npm run cv:build` para actualizar los HTML y PDF.
- Ejecutar `npm run cv:check` para comprobar extensión y sincronización de los archivos guardados.

La primera ejecución necesita Chromium de Playwright. Instalarlo con `npx playwright install chromium`. Si ya se dispone de otro Chromium, indicar la ruta del ejecutable mediante `RESUME_CHROMIUM_EXECUTABLE`.

El generador comprueba los límites de todos los bloques y líneas de texto en impresión, rechaza contenido oculto y verifica que el PDF tenga exactamente una página A4. Valida ambos idiomas antes de escribir los documentos públicos. Si el contenido excede el espacio disponible, informa las secciones afectadas para poder resumirlas. El cuerpo mantiene 10,5 puntos.

Después de generar, abrir los HTML y revisar visualmente la hoja y los PDF. El HTML ofrece descarga del PDF, impresión y cambio de idioma. La indicación de extensión se actualiza si se modifica el contenido del HTML en el navegador. Para imprimir, usar A4, escala 100 %, márgenes desactivados y encabezado y pie del navegador desactivados.

Para pedir una adaptación con IA se puede usar la siguiente instrucción.

> Adaptá el CV a esta oferta usando los hechos documentados en el portfolio. Conservá la composición de una columna, la foto, la tipografía y la extensión de una página A4. Actualizá ambos idiomas en src/data/resume.ts, ejecutá npm run cv:build y revisá visualmente los dos PDF. Ajustá la selección y la redacción hasta que pasen las validaciones.
