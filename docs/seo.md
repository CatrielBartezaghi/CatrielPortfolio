# Posicionamiento en buscadores y asistentes de IA

Actualizado: 15 de noviembre de 2026.

## Perfil objetivo

Catriel Bartezaghi: ingeniero en Informática y desarrollador full stack con foco backend, experiencia en ERP de la industria láctea y desarrollo de software asistido por IA. La experiencia de negocio comprende producción de quesos, recetas, trazabilidad por lotes, inventario, ventas y expedición.

El público incluye clientes que necesitan desarrollo a medida y equipos que buscan un ingeniero de software. La portada presenta ese servicio y la responsabilidad desde la definición hasta la entrega. El conocimiento del sector lácteo se demuestra en la experiencia y en los casos, con aplicaciones a otros sistemas de negocio. PHP, Laravel, SQL y React siguen disponibles para búsquedas por tecnologías concretas.

El cliente industrial se presenta únicamente como una empresa láctea productora de quesos; su nombre no se publica. Serfe es el empleador. Mantener esta distinción también en los casos, metadata y datos estructurados. El uso de agentes de IA acredita una práctica de desarrollo de software; no se presenta como experiencia profesional en investigación o entrenamiento de modelos.

## Búsquedas a las que orientar el contenido

Estas consultas son hipótesis basadas en la experiencia y el objetivo profesional. No son datos de volumen, posiciones ni consultas observadas en Search Console.

| Intención | Ejemplos de consulta | Página de destino |
| --- | --- | --- |
| Encontrar un desarrollador del sector | ingeniero de software industria láctea; desarrollador ERP para empresa láctea | `/es` |
| Combinar sector y tecnología | desarrollador PHP MySQL ERP lácteo; desarrollador React sistemas de ventas lácteas | `/es` y casos del ERP |
| Evaluar conocimiento del negocio | desarrollador trazabilidad lotes producción quesos; software ERP inventario industria láctea | `/es/work/industrial-traceability` |
| Evaluar software comercial | desarrollador ERP ventas PHP React; sistemas para vendedores empresa láctea | `/es/work/erp-commercial-modernization` |
| Evaluar el trabajo con IA | ingeniero de software agentes de IA; software factory propia; desarrollador full stack con IA | `/es/how-i-work` y `/es/how-i-work/factory` |
| Buscar en inglés | dairy ERP software engineer; PHP developer dairy industry; dairy software engineer AI-assisted development | `/en` y casos en inglés |
| Encontrar a la persona | Catriel Bartezaghi; Catriel Bartezaghi ERP; Catriel Bartezaghi CV | portada y CV en ambos idiomas |

El contenido describe trabajo profesional, servicios para proyectos específicos y disponibilidad para incorporarse a un equipo. Las búsquedas genéricas de software lácteo también pueden atraer compradores de productos ERP; por eso los títulos y las introducciones identifican a Catriel como ingeniero y desarrollador.

## Implementación

- `src/data/portfolio-es.ts` y `portfolio-en.ts`: título y descripción principales, identidad profesional y experiencia.
- `src/data/home-positioning.ts`: presentación, contexto lácteo y orientación profesional visibles.
- `src/data/cases-selected.ts`: evidencia del ERP, sistemas comerciales y herramientas con IA. Conservar los estados de cada iniciativa y los límites de atribución.
- `src/data/resume.ts`: contenido bilingüe del CV. `npm run cv:build` genera sus HTML y PDF de una página en `public/`; `npm run cv:check` comprueba extensión y sincronización.
- `src/lib/seo.ts`: dominio canónico, metadata por página, idiomas alternativos y JSON-LD. `x-default` apunta a inglés, coherente con la redirección existente de `/` a `/en`.
- `src/components/StructuredData.tsx`: serialización segura de JSON-LD en el HTML del servidor.
- Portada: `Person`, `ProfilePage` y `WebSite`, con enlaces a los perfiles públicos. Páginas interiores: `WebPage` y `BreadcrumbList`.
- `src/app/sitemap.ts`: las 16 páginas públicas en ambos idiomas, incluidos los CV, con sus alternativas lingüísticas. Sin fechas de actualización inventadas en cada build.
- `src/app/robots.ts`: permite el rastreo público y anuncia el sitemap. La regla `User-agent: * / Allow: /` también permite OAI-SearchBot; no hace falta duplicarla para cada rastreador.
- `src/app/llms.txt/route.ts`: resumen bilingüe y enlaces, generado únicamente a partir del contenido público. Es un complemento para lectores automáticos, sin promesa de indexación o posicionamiento.

No trasladar documentos privados, tickets, nombres internos, datos operativos ni evaluaciones salariales a metadata, JSON-LD o `llms.txt`.

## Verificación después de publicar

1. Confirmar que el dominio de producción sigue siendo `https://catriel.dev` y que no hay autenticación ni bloqueos del hosting/CDN para los rastreadores.
2. En Google Search Console, verificar la propiedad y enviar `https://catriel.dev/sitemap.xml`. Esto requiere acceso a la propiedad; no queda configurado por cambiar el repositorio.
3. Inspeccionar `/es`, `/en` y los dos casos del ERP con la herramienta de inspección de URLs; solicitar indexación tras publicar los cambios.
4. Validar los datos estructurados publicados con [Schema Markup Validator](https://validator.schema.org/) y [Rich Results Test](https://search.google.com/test/rich-results). Un esquema válido no garantiza un resultado enriquecido.
5. Revisar impresiones, consultas y clics por página y país. Ajustar las hipótesis con los datos observados, priorizando búsquedas de perfiles profesionales del sector.
6. Mantener enlaces desde LinkedIn y GitHub al dominio canónico para facilitar el descubrimiento y reconocer la misma identidad profesional.

## Fuentes oficiales

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features): se aplican las bases de SEO, el contenido debe ser accesible como texto y los datos estructurados deben coincidir con lo visible. No exige archivos especiales de IA ni garantiza indexación.
- [Google: ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page): descripción estructurada de un perfil centrado en una persona.
- [OpenAI: crawlers](https://developers.openai.com/api/docs/bots): OAI-SearchBot se usa para búsqueda; GPTBot tiene otra finalidad. La autorización en robots debe acompañarse de acceso efectivo desde la infraestructura del hosting.
- Guías de la versión instalada de Next.js en `node_modules/next/dist/docs/`: metadata, JSON-LD, sitemap, robots y Route Handlers.
