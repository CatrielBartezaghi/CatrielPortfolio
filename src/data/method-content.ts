import type { Language } from '@/data/portfolio';

export const methodStageIds = ['context', 'decisions', 'specification', 'tickets', 'implementation', 'validation'] as const;
export type MethodStageId = (typeof methodStageIds)[number];

export type MethodStage = {
  id: MethodStageId;
  label: string;
  title: string;
  description: string;
  output: string;
};

type MethodSample = { title: string; lines: { label: string; text: string }[] };
type MethodContent = {
  nav: string;
  title: string;
  subtitle: string;
  introduction: string;
  start: string;
  evidence: string;
  philosophy: { label: string; title: string; emphasis: string; text: string; principle: string };
  journey: { label: string; title: string; loop: string; skip: string; previous: string; next: string; hint: string; touchHint: string; goTo: string };
  stages: MethodStage[];
  context: { text: string; samplesLabel: string; recreated: string; samples: MethodSample[] };
  resources: { title: string; intro: string; groups: { title: string; items: { slug: string; text: string }[] }[] };
  closing: { label: string; title: string; intro: string; erp: string; erpText: string; contact: string; resume: string };
  factory: { label: string; title: string; text: string; link: string };
};

const es: MethodContent = {
  nav: 'Cómo trabajo',
  title: 'Cómo desarrollo software en la era de la IA',
  subtitle: 'Mi enfoque para conectar negocio, criterio técnico y agentes de IA, desde la definición del problema hasta una entrega validada',
  introduction: 'Entiendo cómo trabaja la empresa, defino la solución y desarrollo con IA. Aporto el contexto, tomo decisiones de ingeniería y valido lo que entrego.',
  start: 'Recorrer el proceso', evidence: 'Ver el trabajo concreto',
  philosophy: {
    label: '01 / El criterio detrás del código', title: 'La ingeniería de software importa', emphasis: 'más que nunca.',
    text: 'Generar código es cada vez más fácil. Decidir qué construir, cómo encaja en el negocio y qué arquitectura lo sostiene exige criterio. Mi trabajo es convertir esas decisiones en una solución que funcione.',
    principle: 'Planificar es resolver a tiempo: cuestionar supuestos, acordar requerimientos y definir cómo comprobarlos. Así doy dirección a la implementación y reduzco el retrabajo.',
  },
  journey: {
    label: '02 / De la necesidad a la entrega', title: 'Un flujo. Decisiones en cada paso.',
    loop: 'Si aparece una duda que cambia la solución, vuelvo a definir. El contexto y la arquitectura se revisan durante todo el proceso.',
    skip: 'Ir al trabajo concreto', previous: 'Etapa anterior', next: 'Etapa siguiente', hint: 'Bajá para avanzar →', touchHint: 'Deslizá para recorrer →', goTo: 'Ir a la etapa',
  },
  stages: [
    { id: 'context', label: 'Contexto', title: 'Primero, el negocio.', description: 'Entiendo la operación con el cliente y la contrasto con el sistema existente. Identifico reglas, restricciones y el problema que vale la pena resolver.', output: 'Un problema bien delimitado' },
    { id: 'decisions', label: 'Decisiones', title: 'Preguntar también es avanzar.', description: 'Cuestiono supuestos y comparo alternativas. Acuerdo las reglas de negocio con el cliente y tomo las decisiones técnicas con sus límites a la vista.', output: 'Decisiones con motivos' },
    { id: 'specification', label: 'Especificación', title: 'Definir antes de construir.', description: 'Diseño responsabilidades, contratos y comportamiento esperado. Defino criterios de aceptación y pruebas proporcionales al riesgo del cambio.', output: 'Una solución comprobable' },
    { id: 'tickets', label: 'Planificación', title: 'Trabajo acotado. Contexto completo.', description: 'Convierto la solución en tickets con alcance, dependencias y aceptación. Cada bloque entrega algo verificable; paralelizo cuando hay independencia real.', output: 'Entregas listas para desarrollar' },
    { id: 'implementation', label: 'Desarrollo', title: 'IA con dirección técnica.', description: 'Desarrollo mi propia software factory para coordinar agentes que ejecutan tickets, implementan, prueban y preparan entregas en distintos sistemas. La adapto a los procesos, la metodología y las convenciones de la empresa. Dirijo la implementación, reviso los cambios e intervengo donde hace falta.', output: 'Un cambio que puedo revisar' },
    { id: 'validation', label: 'Validación', title: 'La entrega se demuestra.', description: 'Contrasto el resultado con lo acordado, ejecuto pruebas y verifico el recorrido. Documento lo comprobado y lo pendiente; incorporo lo aprendido al proyecto.', output: 'Evidencia y estado de entrega' },
  ],
  context: {
    text: 'Lo que aprendo al corregir un error o ajustar el proceso queda en reglas, documentación y skills del repositorio. Reviso la arquitectura cuando hace falta. Así, los próximos tickets y agentes parten de un contexto mejor, que ayuda a evitar los mismos errores.',
    samplesLabel: 'Ver cómo lo concreto', recreated: 'Muestras recreadas para ilustrar el método',
    samples: [
      { title: 'Especificación', lines: [{ label: 'Comportamiento', text: 'Una persona con permiso puede confirmar una solicitud pendiente.' }, { label: 'Aceptación', text: 'Sin permiso, se rechaza la operación y se conserva el estado anterior. Comprobar ambos recorridos.' }] },
      { title: 'Ticket', lines: [{ label: 'Entrega', text: 'Agregar la acción de confirmar y mostrar el estado devuelto por el servicio.' }, { label: 'Dependencia', text: 'Contrato de confirmación acordado. Validar el recorrido integrado al completar el servicio.' }] },
      { title: 'Revisión', lines: [{ label: 'Hallazgo', text: 'La regla de permisos está duplicada. Concentrarla en el módulo responsable y repetir la prueba afectada.' }, { label: 'Estado', text: 'Integración comprobada. Aceptación con el cliente pendiente.' }] },
      { title: 'Decisión de arquitectura', lines: [{ label: 'Decisión', text: 'La autorización vive en el servicio de solicitudes, compartida por todos los puntos de entrada.' }, { label: 'Contexto', text: 'Registrar la convención para agentes y actualizar el contrato y las pruebas cuando cambie la regla.' }] },
    ],
  },
  resources: {
    title: 'Referencias del flujo de trabajo', intro: 'Uso y adapto estas skills al contexto de cada proyecto. Los enlaces llevan a sus fuentes originales.',
    groups: [
      { title: 'Flujo principal', items: [{ slug: 'grill-with-docs', text: 'Cuestionar y decidir' }, { slug: 'to-spec', text: 'Especificar' }, { slug: 'to-tickets', text: 'Dividir en entregas' }, { slug: 'implement', text: 'Desarrollar' }, { slug: 'code-review', text: 'Revisar' }, { slug: 'retro', text: 'Mejorar el proceso' }] },
      { title: 'Ingeniería', items: [{ slug: 'improve-codebase-architecture', text: 'Evolucionar la arquitectura' }, { slug: 'diagnosing-bugs', text: 'Investigar fallos' }, { slug: 'triage', text: 'Definir incidencias' }, { slug: 'wizard', text: 'Guiar configuraciones' }, { slug: 'implement-spec', text: 'Coordinar entregas' }] },
    ],
  },
  closing: {
    label: '03 / El método en la práctica', title: 'Del criterio al software.', intro: 'Un ejemplo de este enfoque aplicado a una necesidad de negocio.',
    erp: 'Trazabilidad industrial', erpText: 'Del análisis de la operación al desarrollo y la validación en un ERP. Entregas por etapas; activación integral en curso.',
    contact: 'Hablemos de tu próximo desafío', resume: 'Consultar mi CV',
  },
  factory: { label: 'Herramienta propia · Beta', title: 'Mi software factory dentro del proceso.', text: 'Desarrollo una herramienta que conecta los tickets preparados con la implementación, la revisión y las pruebas con agentes. La alineo con los flujos y las convenciones de la empresa para trabajar en distintos proyectos y sistemas. Yo defino el contexto, tomo las decisiones y valido lo que se entrega.', link: 'Cómo funciona mi software factory' },
};

const en: MethodContent = {
  nav: 'How I work', title: 'How I build software in the age of AI',
  subtitle: 'My approach to connecting business needs, engineering judgment and AI agents, from defining the problem to a validated delivery',
  introduction: 'I understand how the business works, define the solution and develop with AI. I provide context, make engineering decisions and validate what I deliver.',
  start: 'Explore the process', evidence: 'See the actual work',
  philosophy: {
    label: '01 / The judgment behind the code', title: 'Software engineering matters', emphasis: 'more than ever.',
    text: 'Generating code keeps getting easier. Deciding what to build, how it fits the business and which architecture supports it takes judgment. My work is turning those decisions into a solution that works.',
    principle: 'Planning means resolving questions early: challenging assumptions, agreeing on requirements and defining how to verify them. It gives implementation direction and reduces rework.',
  },
  journey: {
    label: '02 / From business need to delivery', title: 'One flow. Decisions at every step.',
    loop: 'When a question changes the solution, I revisit the definition. Context and architecture evolve throughout the process.',
    skip: 'Skip to the actual work', previous: 'Previous stage', next: 'Next stage', hint: 'Scroll down to move forward →', touchHint: 'Swipe to explore →', goTo: 'Go to stage',
  },
  stages: [
    { id: 'context', label: 'Context', title: 'The business comes first.', description: 'I understand operations with the client and compare them with the existing system. I identify rules, constraints and the problem worth solving.', output: 'A clearly bounded problem' },
    { id: 'decisions', label: 'Decisions', title: 'Questions move work forward.', description: 'I challenge assumptions and compare alternatives. I agree business rules with the client and make engineering decisions with their constraints in view.', output: 'Decisions with reasons' },
    { id: 'specification', label: 'Specification', title: 'Define before building.', description: 'I design responsibilities, contracts and expected behaviour. I define acceptance criteria and checks proportionate to the risk of the change.', output: 'A solution I can verify' },
    { id: 'tickets', label: 'Planning', title: 'Bounded work. Complete context.', description: 'I turn the solution into tickets with scope, dependencies and acceptance criteria. Each delivers something verifiable; I parallelise genuinely independent work.', output: 'Deliveries ready to build' },
    { id: 'implementation', label: 'Development', title: 'AI with engineering direction.', description: 'I build my own software factory to coordinate agents that execute tickets, implement, test and prepare deliveries across different systems. I tailor it to the company’s processes, methodology and conventions. I direct implementation, review changes and step in where needed.', output: 'A reviewable change' },
    { id: 'validation', label: 'Validation', title: 'Delivery needs evidence.', description: 'I check the result against the agreement, run tests and verify the user journey. I record what is verified and pending, and feed the learning back into the project.', output: 'Evidence and delivery status' },
  ],
  context: {
    text: 'What I learn from correcting an error or adjusting the process becomes repository rules, documentation and skills. I revisit the architecture when needed. This gives upcoming tickets and agents better context and helps avoid repeating the same mistakes.',
    samplesLabel: 'See concrete examples', recreated: 'Recreated samples illustrating the method',
    samples: [
      { title: 'Specification', lines: [{ label: 'Behaviour', text: 'A person with permission can confirm a pending request.' }, { label: 'Acceptance', text: 'Without permission, reject the operation and preserve the previous state. Check both journeys.' }] },
      { title: 'Ticket', lines: [{ label: 'Delivery', text: 'Add the confirmation action and display the state returned by the service.' }, { label: 'Dependency', text: 'An agreed confirmation contract. Verify the integrated journey when the service is complete.' }] },
      { title: 'Review', lines: [{ label: 'Finding', text: 'Permission logic is duplicated. Centralise it in the responsible module and repeat the affected check.' }, { label: 'Status', text: 'Integration verified. Client acceptance pending.' }] },
      { title: 'Architecture decision', lines: [{ label: 'Decision', text: 'Authorisation belongs in the request service, shared by every entry point.' }, { label: 'Context', text: 'Record the convention for agents. Update the contract and tests when the rule changes.' }] },
    ],
  },
  resources: {
    title: 'Workflow references', intro: 'I use and adapt these skills to each project. The links lead to their original sources.',
    groups: [
      { title: 'Main flow', items: [{ slug: 'grill-with-docs', text: 'Question and decide' }, { slug: 'to-spec', text: 'Specify' }, { slug: 'to-tickets', text: 'Split into deliveries' }, { slug: 'implement', text: 'Develop' }, { slug: 'code-review', text: 'Review' }, { slug: 'retro', text: 'Improve the process' }] },
      { title: 'Engineering', items: [{ slug: 'improve-codebase-architecture', text: 'Evolve architecture' }, { slug: 'diagnosing-bugs', text: 'Investigate failures' }, { slug: 'triage', text: 'Define issues' }, { slug: 'wizard', text: 'Guide setup' }, { slug: 'implement-spec', text: 'Coordinate deliveries' }] },
    ],
  },
  closing: {
    label: '03 / The method in practice', title: 'From judgment to software.', intro: 'An example of this approach applied to a business need.',
    erp: 'Industrial traceability', erpText: 'From understanding operations to development and validation in an ERP. Staged deliveries; full activation in progress.',
    contact: 'Let’s discuss your next challenge', resume: 'View my CV',
  },
  factory: { label: 'My own tooling · Beta', title: 'My software factory within the process.', text: 'I build a tool that connects prepared tickets with agent implementation, review and testing. I align it with the company’s workflows and conventions to work across different projects and systems. I define the context, make decisions and validate what is delivered.', link: 'How my software factory works' },
};

export const methodContent: Record<Language, MethodContent> = { es, en };
