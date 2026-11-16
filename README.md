# Catriel Bartezaghi — Portfolio

Portfolio bilingüe ES/EN para presentar servicios de desarrollo a medida y experiencia en Software Engineering, Full Stack y Backend. La portada conecta el problema del cliente con una entrega validada; la experiencia industrial, los casos, Factory y TallyNorth respaldan esa propuesta.

## Desarrollo

```bash
npm run dev
```

Abrir [la versión en español](http://localhost:3000/es) o [la versión en inglés](http://localhost:3000/en).

`npm run build` verifica TypeScript y genera las páginas de producción.

## Contenido y presentación

- `src/data/home-content.ts`: narrativa de portada y selección de proyectos.
- `src/data/portfolio-es.ts` / `portfolio-en.ts`: experiencia, navegación y metadata.
- `src/data/cases-*.ts`: casos y detalle técnico.
- `src/components/CinematicHome.tsx`: recorrido principal, renderizado en el servidor.
- `src/components/PortfolioMotion.tsx`: animaciones GSAP y Lenis, con limpieza al navegar y alternativas para móvil y movimiento reducido.
- `.private/`: fuentes y evaluación de posicionamiento; no se publican.

La referencia de composición y movimiento es [Velox](https://github.com/sadeniemela/velox): títulos grandes, entrada de texto, sección fijada y desplazamiento lateral de cards con scroll vertical. El contenido profesional es propio; los diagramas son conceptuales y no exponen datos operativos.

Las rutas de los cinco casos se conservan en ambos idiomas. Los HTML y PDF del CV se generan con `npm run cv:build` a partir de `src/data/resume.ts`. El flujo de edición y validación de una página está en [docs/cv.md](docs/cv.md).

## SEO y descubrimiento

El posicionamiento prioriza ingeniería de software, ERP de la industria láctea y desarrollo asistido por IA. La estrategia, las búsquedas propuestas, los archivos implicados y los pasos de indexación están documentados en [docs/seo.md](docs/seo.md).

El sitio genera metadata por página, datos estructurados JSON-LD, un sitemap bilingüe y `/llms.txt` a partir del contenido público.
