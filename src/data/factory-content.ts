import type { Language } from '@/data/portfolio';

type FactoryContent = {
  category: string;
  employer: string;
  title: string;
  description: string;
  status: string;
  statusDate: string;
  summary: string;
  context: string;
  problem: string;
  role: string;
  diagramCaption: string;
  technologies: string[];
  evidence: string[];
  constraints: string[];
  decisionTitles: string[];
  decisions: string[];
  implementation: string[];
  quality: string[];
  results: string[];
  tradeoffs: string[];
};

export const factoryContent: Record<Language, FactoryContent> = {
  es: {
      category: 'Cómo trabajo', employer: 'Herramienta propia de desarrollo',
      title: 'Mi software factory.',
      description: 'Desarrollo mi propia software factory para coordinar tickets, implementación, revisión y pruebas con agentes de IA, alineada con los procesos de la empresa y pensada para distintos sistemas.',
      status: 'Beta local · Pilotos reales', statusDate: 'Estado al 8 de noviembre de 2026',
      technologies: ['Node.js', 'Docker', 'GitLab', 'Codex / Sandcastle'],
      evidence: ['Contratos de ejecución', 'Validación', 'Recuperación'],
      summary: 'Desarrollo mi propia software factory como herramienta para llevar adelante el trabajo en distintos proyectos y sistemas. La adapto a los procesos, las convenciones y las herramientas de la empresa. A partir de tickets con alcance y criterios de aceptación definidos, coordina agentes que implementan, revisan y ejecutan pruebas. Yo dirijo el proceso, intervengo en las decisiones y valido la entrega.',
      context: 'La factory conecta la definición del trabajo con su ejecución: toma los tickets preparados, reúne el contexto y las dependencias, coordina la implementación y conserva la evidencia de revisión y pruebas. Su diseño permite ajustar el flujo al sistema y al entorno de la empresa. Los pilotos documentados se realizaron en un ERP con varias aplicaciones.',
      problem: 'La preparación repetida y las interrupciones vuelven difícil saber qué se completó, qué revisión se evaluó y qué puede integrarse. Necesitaba conservar el trabajo y la evidencia entre etapas.',
      role: 'Diseño, desarrollo y evoluciono la factory con asistencia de agentes. Defino cómo se toman los tickets, qué contexto necesitan, cómo se implementan y qué controles deben pasar. Alineo ese flujo con la metodología de la empresa y conservo la responsabilidad sobre las decisiones y la entrega.',
      constraints: ['Procesos, convenciones y dependencias propios de cada sistema y empresa.', 'Interrupciones, reintentos y cambios concurrentes.', 'Decisiones funcionales y revisión del conjunto bajo responsabilidad humana.'],
      decisionTitles: ['La evidencia pertenece a una revisión.', 'CI y QA responden preguntas diferentes.', 'Recuperar una ejecución sin perder su historia.'],
      decisions: ['Asocié revisión y QA a las revisiones de código que realmente evaluaron. Un resultado anterior no valida automáticamente los cambios posteriores ni otra combinación de repositorios.', 'Separé implementación, revisión y validación funcional. En un piloto, un fallo de QA mantuvo el cambio bloqueado aunque el pipeline estuviera verde.', 'Conservé estado y checkpoints para retomar trabajo interrumpido, distinguir intentos y controlar qué fases u operaciones necesitan repetirse.'],
      implementation: ['Tickets con contexto, dependencias y criterios de aceptación como entrada al flujo.', 'CLI local, adaptadores de herramientas y estado de ejecución persistido.', 'Implementación con agentes, revisión de código y especificación, pruebas y QA funcional.', 'Panel de consulta, logs y controles de integración; motor separado del sistema sobre el que trabaja.'],
      quality: ['Pruebas de recuperación, revisión de otra versión y publicación parcial.', 'Pilotos con cambios coordinados y QA funcional.', 'Evidencia de fallos y bloqueos conservada junto a los resultados satisfactorios.'],
      results: ['Pilotos reales produjeron cambios coordinados entre repositorios e integraciones a una iteración.', 'Una ejecución interrumpida pudo recuperarse y completar correcciones e integraciones.', 'Continúa en beta local: no se acredita adopción prolongada ni una iteración completa aceptada y desplegada por Factory.'],
      tradeoffs: ['Automatizar exige mantener contratos, entorno y recuperación, además de los prompts.', 'No se midieron horas ahorradas ni una mejora global de productividad.'],
      diagramCaption: 'Flujo conceptual de la beta local · No es una ejecución en vivo',
    },
  en: {
      category: 'How I work', employer: 'My own development tooling',
      title: 'My software factory.',
      description: 'I build my own software factory to coordinate tickets, implementation, review and testing with AI agents, tailored to company processes and designed for different systems.',
      status: 'Local beta · Real pilots', statusDate: 'Status as of November 8, 2026',
      technologies: ['Node.js', 'Docker', 'GitLab', 'Codex / Sandcastle'], evidence: ['Execution contracts', 'Validation', 'Recovery'],
      summary: 'I build my own software factory as a tool for working across different projects and systems. I tailor it to the company’s processes, conventions and tools. Starting from tickets with clear scope and acceptance criteria, it coordinates agents that implement, review and run tests. I direct the process, make decisions where needed and validate the delivery.',
      context: 'The factory connects work definition with execution: it takes prepared tickets, gathers context and dependencies, coordinates implementation and preserves review and test evidence. Its design allows the workflow to be tailored to each system and company environment. The documented pilots ran on a multi-application ERP.',
      problem: 'Repeated preparation and interruptions make it difficult to know what is complete, which revision was evaluated and what can be integrated. I needed to preserve work and evidence across stages.',
      role: 'I design, develop and evolve the factory with agent assistance. I define how it takes tickets, what context they need, how they are implemented and which checks they must pass. I align that workflow with the company’s methodology and retain responsibility for decisions and delivery.',
      constraints: ['Processes, conventions and dependencies specific to each system and company.', 'Interruptions, retries and concurrent changes.', 'Human responsibility for business decisions and review of the full delivery.'],
      decisionTitles: ['Evidence belongs to a revision.', 'CI and QA answer different questions.', 'Recover execution without losing its history.'],
      decisions: ['Associated review and QA with the code revisions they actually evaluated. An earlier result does not automatically validate later changes or another combination of repositories.', 'Separated implementation, review and functional validation. In one pilot, a QA failure kept a change blocked even though its pipeline was green.', 'Preserved state and checkpoints to resume interrupted work, distinguish attempts and control which stages or operations need to run again.'],
      implementation: ['Tickets with context, dependencies and acceptance criteria as workflow input.', 'Local CLI, tool adapters and persisted execution state.', 'Agent implementation, code and specification review, tests and functional QA.', 'Read-only dashboard, logs and integration controls; an engine separate from the system it works on.'],
      quality: ['Tests for recovery, review of a different revision and partial publication.', 'Pilots with coordinated changes and functional QA.', 'Preserved failures and blocked attempts alongside successful outcomes.'],
      results: ['Real pilots produced coordinated changes across repositories and integrations into an iteration.', 'An interrupted execution was recovered to complete corrections and integrations.', 'Still a local beta: sustained adoption and a full iteration accepted and deployed by Factory are not established.'],
      tradeoffs: ['Automation requires maintaining contracts, environment and recovery as well as prompts.', 'Time savings and overall productivity improvements have not been measured.'],
      diagramCaption: 'Conceptual local-beta workflow · Not a live execution',
    },
};
