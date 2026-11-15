import type { CaseSlug, Language } from '@/data/portfolio';

type HomeContent = {
  headline: string[]; subtitle: string; facts: string[];
  explore: string; resume: string; workTitle: string; workIntro: string; scroll: string; skip: string;
  contribution: string; result: string;
  projects: { slug: CaseSlug; title: string; description: string; role: string; result: string; status: string }[];
  approach: string; statement: string; methodTitle: string;
  method: { title: string; text: string }[];
  ai: { label: string; text: string; link: string };
  experience: string; experienceTitle: string;
  stackLabel: string; stack: { label: string; value: string }[];
  educationLabel: string; education: string; educationMeta: string;
  publicProjectLabel: string; publicProject: string; publicProjectLink: string;
  contactTitle: string; contactText: string;
  caseContext: string; caseRole: string; caseDecisions: string; caseQuality: string;
  caseResults: string; caseLimits: string; caseMore: string; nextCase: string; conceptual: string;
};

export const homeContent: Record<Language, HomeContent> = {
  es: {
    headline: ['Full stack.', 'Foco backend.'],
    subtitle: 'Transformo procesos de negocio en software: desde entender la necesidad y diseñar la solución hasta desarrollarla y validar la entrega.',
    facts: ['Ingeniero en Informática', 'Santa Fe, Argentina', 'Inglés C1'],
    explore: 'Ver mi trabajo', resume: 'Ver CV',
    workTitle: 'Problemas reales.\nSoluciones concretas.',
    workIntro: 'Tres ejemplos de cómo conecto necesidades de negocio, decisiones técnicas y desarrollo.',
    scroll: 'Seguí scrolleando para recorrer los proyectos', skip: 'Ir directo a experiencia',
    contribution: 'Mi aporte', result: 'Resultado',
    projects: [
      { slug: 'industrial-traceability', title: 'Seguir cada lote.\nCuidar el stock.',
        description: 'Trazabilidad de producción e inventario en un ERP industrial que sigue operando.',
        role: 'Analizo las reglas con el cliente, diseño datos y flujos, implemento y organizo las entregas.',
        result: 'Módulos y pruebas implementados. La activación integral sigue en curso.',
        status: 'En desarrollo · Entregas por etapas' },
      { slug: 'erp-commercial-modernization', title: 'Datos del ERP.\nDecisiones comerciales.',
        description: 'Un panel comercial conectado a datos reales, dentro del sistema existente.',
        role: 'Integré React con PHP y SQL, centralicé cálculos y resolví inconsistencias con los usuarios.',
        result: 'Primera versión en uso. También adapté pedidos y cobros para dispositivos móviles.',
        status: 'Primera versión en uso' },
      { slug: 'financial-workflows', title: 'Operaciones financieras\nconsistentes.',
        description: 'Flujos donde órdenes, pagos y saldos tienen que avanzar juntos.',
        role: 'Desarrollé módulos completos en Laravel: datos, reglas, permisos e interfaces.',
        result: 'Circuitos financieros con validaciones y transacciones para evitar registros parciales.',
        status: 'Trabajo profesional · Cipax' },
    ],
    approach: 'Qué aporto',
    statement: 'Entender el problema. Definir la solución. Hacerse cargo de la entrega.',
    methodTitle: 'Del requerimiento\na una entrega verificable.',
    method: [
      { title: 'Entender y definir.', text: 'Trabajo con el cliente, aclaro reglas y convierto necesidades en un alcance concreto.' },
      { title: 'Desarrollar y coordinar.', text: 'Diseño datos, backend e interfaces. Divido el trabajo y reviso entregas de otros desarrolladores.' },
      { title: 'Probar y evolucionar.', text: 'Incorporo pruebas y controles de integración para mejorar sistemas que ya están en uso.' },
    ],
    ai: { label: 'IA dentro del proceso', text: 'Uso agentes para analizar, implementar y revisar, con contexto y criterios de aceptación definidos. También diseñé Factory, una herramienta en beta para coordinar ese flujo. Las decisiones y la validación siguen bajo mi responsabilidad.', link: 'Conocer Factory' },
    experience: 'Experiencia', experienceTitle: 'Sistemas reales.\nResponsabilidad creciente.',
    stackLabel: 'Tecnologías en contexto',
    stack: [
      { label: 'Experiencia profesional', value: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · React' },
      { label: 'Calidad y entrega', value: 'PHPUnit · Pruebas de integración · GitLab CI · Docker' },
    ],
    educationLabel: 'Formación', education: 'Ingeniero en Informática', educationMeta: 'Universidad Nacional del Litoral · 2023',
    publicProjectLabel: 'Para explorar código',
    publicProject: 'TallyNorth, mi aplicación de finanzas personales. Next.js, TypeScript, FastAPI y PostgreSQL.',
    publicProjectLink: 'Ver proyecto y repositorio',
    contactTitle: '¿Conversamos?',
    contactText: 'Busco un equipo donde desarrollar software de negocio, aportar criterio técnico y acompañar las soluciones desde la definición hasta la entrega.',
    caseContext: 'Qué había que resolver', caseRole: 'Mi contribución', caseDecisions: 'Una decisión clave', caseQuality: 'Cómo lo validé', caseResults: 'Resultado y estado', caseLimits: 'Límites y próximos pasos', caseMore: 'Profundizar en lo técnico', nextCase: 'Siguiente caso',
    conceptual: 'Esquema conceptual recreado · Sin datos reales',
  },
  en: {
    headline: ['Full stack.', 'Backend focus.'],
    subtitle: 'I turn business processes into software: from understanding the need and designing the solution to building it and verifying delivery.',
    facts: ['Software Engineering degree', 'Santa Fe, Argentina', 'English C1'],
    explore: 'Explore my work', resume: 'View resume',
    workTitle: 'Real work.\nClear contributions.',
    workIntro: 'Three examples of connecting business needs, technical decisions and development.',
    scroll: 'Keep scrolling to explore the projects', skip: 'Go straight to experience',
    contribution: 'My contribution', result: 'Outcome',
    projects: [
      { slug: 'industrial-traceability', title: 'Trace each batch.\nProtect inventory.',
        description: 'Production and inventory traceability in an industrial ERP that remains in operation.',
        role: 'I clarify rules with the client, design data and workflows, implement changes and organize delivery.',
        result: 'Modules and tests implemented. Full operational rollout is still in progress.',
        status: 'In development · Staged delivery' },
      { slug: 'erp-commercial-modernization', title: 'ERP data.\nCommercial decisions.',
        description: 'A commercial dashboard connected to real data within the existing system.',
        role: 'Integrated React with PHP and SQL, centralized calculations and resolved inconsistencies with users.',
        result: 'First version in use. Also adapted sales orders and collections for mobile devices.',
        status: 'First version in use' },
      { slug: 'financial-workflows', title: 'Consistent financial\noperations.',
        description: 'Workflows where orders, payments and balances need to move together.',
        role: 'Built complete Laravel modules: data, business rules, permissions and interfaces.',
        result: 'Financial workflows with validations and transactions to prevent partial records.',
        status: 'Professional work · Cipax' },
    ],
    approach: 'What I bring',
    statement: 'Understand the problem. Define the solution. Take responsibility for delivery.',
    methodTitle: 'From requirements\nto verifiable delivery.',
    method: [
      { title: 'Understand and define.', text: 'Work with the client, clarify business rules and turn needs into a concrete scope.' },
      { title: 'Build and coordinate.', text: 'Design data, backend and interfaces. Break down the work and review other developers’ deliveries.' },
      { title: 'Test and evolve.', text: 'Introduce tests and integration checks to improve systems that are already in use.' },
    ],
    ai: { label: 'AI within the process', text: 'I use agents to analyze, implement and review, with clear context and acceptance criteria. I also designed Factory, a tool in beta for coordinating this workflow. Decisions and validation remain my responsibility.', link: 'Explore Factory' },
    experience: 'Experience', experienceTitle: 'Real systems.\nGrowing responsibility.',
    stackLabel: 'Technology in context',
    stack: [
      { label: 'Professional experience', value: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · React' },
      { label: 'Quality and delivery', value: 'PHPUnit · Integration tests · GitLab CI · Docker' },
    ],
    educationLabel: 'Education', education: 'Engineering degree in Informatics', educationMeta: 'Universidad Nacional del Litoral · 2023',
    publicProjectLabel: 'Explore my code', publicProject: 'TallyNorth, my personal finance app. Next.js, TypeScript, FastAPI and PostgreSQL.', publicProjectLink: 'View project and repository',
    contactTitle: 'Let’s talk.', contactText: 'I’m looking for a team where I can build business software, contribute engineering judgment and help shape solutions from definition through delivery.',
    caseContext: 'The problem to solve', caseRole: 'My contribution', caseDecisions: 'A key decision', caseQuality: 'How I validated it', caseResults: 'Outcome and status', caseLimits: 'Limits and next steps', caseMore: 'Explore technical details', nextCase: 'Next case',
    conceptual: 'Recreated conceptual model · No real data',
  },
};
