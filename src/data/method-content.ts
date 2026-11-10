import type { Language } from '@/data/portfolio';

export const methodStageIds = ['context', 'decisions', 'specification', 'tickets', 'implementation', 'validation'] as const;
export type MethodStageId = (typeof methodStageIds)[number];

type Sample = { title: string; lines: { label: string; text: string }[] };
export type MethodStage = {
  id: MethodStageId;
  label: string;
  title: string;
  question: string;
  work: string;
  agents: string;
  output: string;
  diagram: { nodes: string[]; caption: string; returnLabel?: string };
  context: string;
  sample?: Sample;
};

type MethodContent = {
  nav: string;
  title: string;
  subtitle: string;
  introduction: string;
  start: string;
  evidence: string;
  overview: string;
  loop: string;
  map: string;
  labels: { question: string; work: string; agents: string; output: string; context: string; recreated: string; diagram: string };
  stages: MethodStage[];
  architecture: { title: string; text: string; nodes: string[]; caption: string; sample: Sample };
  resources: { title: string; intro: string; workflow: string; engineering: string; engineeringNote: string; descriptions: Record<(typeof methodResources)[number], string> };
  closing: { title: string; intro: string; erp: string; erpText: string; factory: string; factoryText: string; contact: string; resume: string };
};

const es: MethodContent = {
  nav: 'Cómo trabajo',
  title: 'Cómo desarrollo software en la era de la IA',
  subtitle: 'Mi enfoque para conectar negocio, criterio técnico y agentes de IA, desde la definición del problema hasta una entrega validada',
  introduction: 'Mi trabajo empieza antes del primer cambio de código. Entiendo el problema con el cliente, cuestiono supuestos y defino qué resultado necesitamos. Uso agentes para analizar, desarrollar y revisar; aporto el contexto, tomo decisiones técnicas y compruebo la entrega.',
  start: 'Recorrer el método',
  evidence: 'Ir a la evidencia',
  overview: 'Un recorrido con decisiones y retornos',
  loop: '↶ Una duda o un hallazgo puede devolverme a la definición. Avanzo cuando hay contexto suficiente y una forma de comprobar el resultado.',
  map: 'Mapa del proceso',
  labels: { question: 'Qué resuelvo', work: 'Cómo trabajo', agents: 'Apoyo de agentes', output: 'Qué queda preparado', context: 'Arquitectura + contexto', recreated: 'Ejemplo recreado', diagram: 'Diagrama conceptual recreado' },
  stages: [
    {
      id: 'context', label: 'Contexto', title: 'Entiendo qué hay que resolver',
      question: '¿Qué necesita el negocio y qué hace hoy el sistema? Antes de proponer cambios, necesito entender a quién afectan y qué debemos conservar.',
      work: 'Reconstruyo el contexto con el cliente, la documentación y el código existente. Identifico reglas, restricciones y preguntas abiertas.',
      agents: 'Los agentes me ayudan a recorrer código y contrastar documentos. Compruebo sus conclusiones contra las fuentes y consulto al cliente lo que sigue abierto.',
      output: 'Un problema delimitado, fuentes de referencia y restricciones visibles para discutir la solución.',
      diagram: { nodes: ['Cliente + operación', 'Documentos + sistema', 'Contexto compartido'], caption: 'Cruzo lo que necesita el cliente con lo que ya existe. Ninguna fuente por sí sola define la solución.' },
      context: 'Ubico módulos, contratos y documentos vigentes; registro dónde falta contexto o hay contradicciones.',
    },
    {
      id: 'decisions', label: 'Decisiones', title: 'Resuelvo decisiones antes de delegar',
      question: '¿Qué sabemos, qué estamos suponiendo y quién puede decidir lo que falta?',
      work: 'Comparo alternativas, evalúo casos límite y tomo decisiones técnicas. Acuerdo con el cliente las reglas de negocio y dejo explícitos los pendientes que bloquean el avance.',
      agents: 'Los agentes cuestionan supuestos y proponen alternativas. Yo evalúo sus consecuencias y decido qué llevar a la solución.',
      output: 'Decisiones con motivos, límites y preguntas pendientes; una dirección que se puede revisar si aparece nueva evidencia.',
      diagram: { nodes: ['Pregunta abierta', 'Alternativas + límites', 'Mi decisión técnica', 'Regla de negocio → cliente'], caption: 'Distingo criterio técnico y acuerdos de negocio. Si falta una respuesta necesaria, esa parte del trabajo espera.', returnLabel: '↶ Nueva evidencia → revisar la decisión' },
      context: 'Documento el motivo y las consecuencias de cada decisión para que los próximos cambios no partan de supuestos viejos.',
    },
    {
      id: 'specification', label: 'Especificación', title: 'Defino una solución que se pueda comprobar',
      question: '¿Qué comportamiento esperamos y cómo vamos a saber si funciona?',
      work: 'Documento comportamiento, datos, interfaces y límites. Elijo pruebas según el riesgo: reglas de negocio, integración o recorridos en navegador. Uso TDD donde aporta una comprobación clara.',
      agents: 'Los agentes ayudan a redactar y detectar omisiones. Reviso contratos, escenarios de error y criterios de aceptación antes de delegar cambios.',
      output: 'Una especificación con alcance y una estrategia de validación proporcional al cambio.',
      diagram: { nodes: ['Regla de negocio', 'Contrato + límites', 'Criterio comprobable'], caption: 'Definir la comprobación puede revelar una decisión que todavía falta.', returnLabel: '↶ Criterio ambiguo → volver a decisiones' },
      context: 'Alineo contratos y límites entre módulos con la especificación y con las convenciones del proyecto.',
      sample: { title: 'Una especificación breve', lines: [
        { label: 'Comportamiento', text: 'Una persona con permiso puede confirmar una solicitud pendiente.' },
        { label: 'Contrato y error', text: 'La confirmación devuelve el estado actualizado. Sin permiso, rechaza la operación y conserva el estado anterior.' },
        { label: 'Aceptación', text: 'Comprobar confirmación válida, rechazo sin permiso y ausencia de cambios ante el rechazo.' },
      ] },
    },
    {
      id: 'tickets', label: 'Entregas', title: 'Organizo entregas con contexto propio',
      question: '¿Cómo divido el alcance sin perder la relación entre las partes?',
      work: 'Preparo tickets verificables con contexto, alcance, aceptación y dependencias. Ordeno los bloqueos y defino dónde integrar; paralelizo sólo cuando las tareas pueden avanzar de forma independiente.',
      agents: 'Los agentes proponen el desglose y detectan dependencias. Reviso que cada entrega tenga sentido y que el trabajo simultáneo no compita por los mismos contratos.',
      output: 'Tareas abordables, un orden de integración y una definición concreta de terminado.',
      diagram: { nodes: ['A · Contrato compartido', 'B · Interfaz', 'C · Integración', 'D · Validación conjunta'], caption: 'B y C pueden avanzar cuando A está listo. D necesita ambas: independencia no significa ausencia de dependencias.' },
      context: 'Cada ticket referencia las reglas y decisiones vigentes, en lugar de duplicar versiones que después se contradicen.',
      sample: { title: 'Un ticket con dependencia', lines: [
        { label: 'Entrega B', text: 'Agregar la acción de confirmar y mostrar el estado recibido del servicio.' },
        { label: 'Bloqueado por A', text: 'Contrato de confirmación y errores acordado. No asumir una respuesta todavía indefinida.' },
        { label: 'Aceptación', text: 'Permite confirmar, muestra el resultado y conserva el estado visible ante un rechazo. Validar el recorrido integrado al completar C.' },
      ] },
    },
    {
      id: 'implementation', label: 'Desarrollo', title: 'Desarrollo y conduzco la ejecución',
      question: '¿Cómo convierto el plan en un cambio integrable sin perder control sobre las decisiones?',
      work: 'Implemento con agentes, reviso cambios e intervengo en lógica de negocio, interfaces e integración. Ajusto el alcance cuando el código revela algo que el plan no contemplaba.',
      agents: 'Delego tareas con contexto y límites, coordino dependencias y reviso resultados. Una pregunta que cambia el contrato vuelve a definición antes de continuar.',
      output: 'Un cambio revisable, con comprobaciones realizadas y límites o pendientes documentados.',
      diagram: { nodes: ['Ticket + contexto', 'Agentes + mi intervención', 'Cambio revisable'], caption: 'La delegación tiene alcance y controles. Mantengo la responsabilidad técnica sobre lo que integro.', returnLabel: '↶ Hallazgo que cambia el alcance → definición' },
      context: 'Mejoro interfaces y módulos cuando el cambio lo requiere, y actualizo las instrucciones para que describan el código actual.',
    },
    {
      id: 'validation', label: 'Validación', title: 'Valido y mejoro el proceso',
      question: '¿El cambio cumple lo acordado, se integra bien y tiene evidencia suficiente para avanzar?',
      work: 'Reviso especificación y estándares, ejecuto las pruebas apropiadas y recorro el comportamiento. Distingo lo comprobado de lo pendiente y la integración técnica de la aceptación o activación productiva.',
      agents: 'Los agentes aportan revisiones y ayudan a investigar fallos. Contrasto sus hallazgos, corrijo lo necesario y compruebo de nuevo el resultado.',
      output: 'Evidencia de validación, estado de entrega claro y aprendizajes que mejoran el siguiente trabajo.',
      diagram: { nodes: ['Especificación + estándares', 'Pruebas + recorrido funcional', 'Evidencia + estado de entrega'], caption: 'Una revisión favorable no reemplaza las pruebas ni demuestra por sí sola uso productivo.', returnLabel: '↶ Fallo → corregir; regla incorrecta → redefinir' },
      context: 'Los hallazgos se traducen en mejoras de código, decisiones y documentación para evitar repetir el mismo problema.',
      sample: { title: 'Una revisión con hallazgos', lines: [
        { label: 'Especificación', text: 'El rechazo sin permiso conserva el estado: comprobado en integración.' },
        { label: 'Estándares', text: 'La regla de permisos está duplicada. Concentrarla en el módulo responsable antes de integrar.' },
        { label: 'Cierre', text: 'Corregir y repetir la comprobación afectada. Aceptación con el cliente: pendiente; no declarar uso productivo.' },
      ] },
    },
  ],
  architecture: {
    title: 'El código cambia. El contexto también.',
    text: 'Mejoro la arquitectura y mantengo los documentos que usan los agentes durante todo el proceso. Busco módulos con responsabilidades claras, interfaces comprensibles y puntos donde comprobar el comportamiento. Cuando una decisión cambia, actualizo reglas, convenciones y documentación para que reflejen cómo funciona el sistema.',
    nodes: ['Decisión documentada', 'Código + comprobaciones', 'Contexto actualizado'],
    caption: '↶ Los hallazgos del código y la validación revisan las decisiones. Esa revisión prepara la siguiente entrega.',
    sample: { title: 'Una decisión que orienta el próximo cambio', lines: [
      { label: 'Decisión', text: 'La autorización para confirmar vive en el servicio de solicitudes.' },
      { label: 'Motivo', text: 'Dos puntos de entrada aplicaban reglas distintas. Un único responsable evita respuestas contradictorias.' },
      { label: 'Convención para agentes', text: 'Reutilizar esa regla desde nuevas entradas. Al modificarla, actualizar el contrato y comprobar aceptación y rechazo en integración.' },
    ] },
  },
  resources: {
    title: 'Referencias de mi flujo de desarrollo',
    intro: 'Uso skills para estructurar el trabajo con agentes y las adapto al contexto y las convenciones de cada proyecto. Estos enlaces llevan a las referencias originales; las muestras de esta página son recreaciones para explicar mi método.',
    workflow: 'Flujo principal', engineering: 'Ingeniería y evolución del proyecto', engineeringNote: 'Recursos según la necesidad del trabajo; no son una secuencia obligatoria.',
    descriptions: {
      'grill-with-docs': 'Cuestionar la idea y registrar decisiones.',
      'to-spec': 'Convertir los acuerdos en una especificación.',
      'to-tickets': 'Dividir el alcance en entregas con dependencias.',
      implement: 'Implementar lo definido y comprobar el cambio.',
      'code-review': 'Revisar el cambio contra la especificación y los estándares.',
      retro: 'Revisar la sesión y proponer mejoras para el proyecto.',
      'improve-codebase-architecture': 'Detectar oportunidades de refactor para mejorar estructura y capacidad de prueba.',
      'diagnosing-bugs': 'Investigar fallos a partir de una reproducción verificable.',
      triage: 'Convertir incidencias abiertas en trabajo definido y abordable.',
      wizard: 'Preparar scripts que guíen configuraciones con intervención humana.',
      'implement-spec': 'Coordinar una especificación mediante tickets y agentes en paralelo.',
    },
  },
  closing: {
    title: 'Del método al trabajo concreto', intro: 'El método orienta mis decisiones. Los casos muestran contribuciones, evidencia y el estado real de cada iniciativa.',
    erp: 'Verlo en el ERP', erpText: 'Trazabilidad en un sistema industrial que conecta producción, inventario y ventas. Desarrollo y entregas por etapas; activación integral en curso.',
    factory: 'Cómo lo automatizo con Factory', factoryText: 'Factory automatiza parte de la preparación y coordinación con las convenciones del equipo. Está en beta con pilotos reales: no es todo el método ni explica todas las entregas históricas del ERP.',
    contact: 'Hablemos de tu próximo desafío', resume: 'Consultar mi CV',
  },
};

const en: MethodContent = {
  nav: 'How I work', title: 'How I build software in the age of AI',
  subtitle: 'My approach to connecting business needs, engineering judgment and AI agents, from defining the problem to a validated delivery',
  introduction: 'My work starts before the first code change. I understand the problem with the client, challenge assumptions and define the outcome we need. I use agents to analyse, develop and review; I provide context, make engineering decisions and verify the delivery.',
  start: 'Explore the method', evidence: 'Go to the evidence', overview: 'A process with decisions and feedback loops',
  loop: '↶ A question or a finding can take me back to definition. I move forward when there is enough context and a way to verify the outcome.', map: 'Process map',
  labels: { question: 'What I resolve', work: 'How I work', agents: 'Agent support', output: 'What is ready next', context: 'Architecture + context', recreated: 'Recreated example', diagram: 'Recreated conceptual diagram' },
  stages: [
    {
      id: 'context', label: 'Context', title: 'Understand what needs solving',
      question: 'What does the business need, and what does the system do today? Before proposing changes, I need to understand who they affect and what must be preserved.',
      work: 'I reconstruct the context with the client, documentation and existing code. I identify rules, constraints and open questions.',
      agents: 'Agents help me explore code and compare documents. I check their conclusions against the sources and take unresolved questions to the client.',
      output: 'A bounded problem, reference sources and visible constraints to guide the solution discussion.',
      diagram: { nodes: ['Client + operations', 'Documents + system', 'Shared context'], caption: 'I compare what the client needs with what already exists. No single source defines the solution.' },
      context: 'I locate existing modules, contracts and documents, and record missing context or contradictions.',
    },
    {
      id: 'decisions', label: 'Decisions', title: 'Resolve decisions before delegating',
      question: 'What do we know, what are we assuming, and who can decide what is missing?',
      work: 'I compare alternatives, examine edge cases and make engineering decisions. I agree business rules with the client and make blocking questions explicit.',
      agents: 'Agents challenge assumptions and propose alternatives. I assess their consequences and decide what belongs in the solution.',
      output: 'Decisions with reasons, boundaries and open questions; a direction we can revisit when new evidence appears.',
      diagram: { nodes: ['Open question', 'Options + constraints', 'My engineering decision', 'Business rule → client'], caption: 'I distinguish engineering judgment from business agreements. Work that needs an unanswered question waits.', returnLabel: '↶ New evidence → revisit the decision' },
      context: 'I document the reasons and consequences of decisions so later changes do not rely on outdated assumptions.',
    },
    {
      id: 'specification', label: 'Specification', title: 'Define a solution I can verify',
      question: 'What behaviour do we expect, and how will we know it works?',
      work: 'I document behaviour, data, interfaces and boundaries. I choose checks based on risk: business rules, integration or browser journeys. I use TDD where it provides a clear check.',
      agents: 'Agents help draft the specification and find omissions. I review contracts, failure scenarios and acceptance criteria before delegating changes.',
      output: 'A specification with clear scope and a validation strategy proportionate to the change.',
      diagram: { nodes: ['Business rule', 'Contract + boundaries', 'Verifiable criterion'], caption: 'Defining the check can uncover a decision that is still missing.', returnLabel: '↶ Ambiguous criterion → back to decisions' },
      context: 'I align module contracts and boundaries with the specification and project conventions.',
      sample: { title: 'A short specification', lines: [
        { label: 'Behaviour', text: 'An authorised person can confirm a pending request.' },
        { label: 'Contract and error', text: 'Confirmation returns the updated status. Without permission, it rejects the operation and preserves the previous state.' },
        { label: 'Acceptance', text: 'Check valid confirmation, rejection without permission and unchanged state after rejection.' },
      ] },
    },
    {
      id: 'tickets', label: 'Deliveries', title: 'Organise deliveries with their own context',
      question: 'How do I split the scope without losing the relationships between its parts?',
      work: 'I prepare verifiable tickets with context, scope, acceptance and dependencies. I order blockers and define integration points; I parallelise only where tasks can progress independently.',
      agents: 'Agents suggest a breakdown and identify dependencies. I check that each delivery makes sense and concurrent work does not compete over the same contracts.',
      output: 'Actionable tasks, an integration order and a concrete definition of done.',
      diagram: { nodes: ['A · Shared contract', 'B · Interface', 'C · Integration', 'D · Joint validation'], caption: 'B and C can start once A is ready. D needs both: independence does not mean having no dependencies.' },
      context: 'Each ticket references current rules and decisions instead of duplicating versions that could drift apart.',
      sample: { title: 'A ticket with a dependency', lines: [
        { label: 'Delivery B', text: 'Add the confirmation action and display the status returned by the service.' },
        { label: 'Blocked by A', text: 'Confirmation and error contracts agreed. Do not assume a response that is still undefined.' },
        { label: 'Acceptance', text: 'Allow confirmation, display the result and preserve visible state on rejection. Validate the integrated journey when C is complete.' },
      ] },
    },
    {
      id: 'implementation', label: 'Development', title: 'Develop and guide execution',
      question: 'How do I turn the plan into an integrable change while keeping control of decisions?',
      work: 'I implement with agents, review changes and intervene in business logic, interfaces and integration. I adjust the scope when the code reveals something the plan missed.',
      agents: 'I delegate tasks with context and boundaries, coordinate dependencies and review results. A question that changes the contract goes back to definition before work continues.',
      output: 'A reviewable change, with completed checks and documented limitations or open items.',
      diagram: { nodes: ['Ticket + context', 'Agents + my intervention', 'Reviewable change'], caption: 'Delegation has scope and checks. I retain engineering responsibility for what I integrate.', returnLabel: '↶ Finding that changes scope → definition' },
      context: 'I improve interfaces and modules when the change requires it, and update instructions to describe the current code.',
    },
    {
      id: 'validation', label: 'Validation', title: 'Validate and improve the process',
      question: 'Does the change meet the agreement, integrate correctly and have enough evidence to move forward?',
      work: 'I review the specification and standards, run appropriate tests and walk through the behaviour. I separate verified results from open work, and technical integration from acceptance or production activation.',
      agents: 'Agents provide reviews and help investigate failures. I assess their findings, make corrections and verify the outcome again.',
      output: 'Validation evidence, a clear delivery status and lessons that improve the next piece of work.',
      diagram: { nodes: ['Specification + standards', 'Tests + functional journey', 'Evidence + delivery status'], caption: 'A favourable review does not replace tests or, by itself, demonstrate production use.', returnLabel: '↶ Failure → fix; incorrect rule → redefine' },
      context: 'Findings become improvements to code, decisions and documentation so the same problem is less likely to recur.',
      sample: { title: 'A review with findings', lines: [
        { label: 'Specification', text: 'Rejection without permission preserves state: verified in integration.' },
        { label: 'Standards', text: 'The permission rule is duplicated. Move it into the responsible module before integrating.' },
        { label: 'Closure', text: 'Fix and repeat the affected check. Client acceptance is pending; do not declare production use.' },
      ] },
    },
  ],
  architecture: {
    title: 'The code evolves. So does the context.',
    text: 'I improve architecture and maintain the documents agents use throughout the process. I look for modules with clear responsibilities, understandable interfaces and places to verify behaviour. When a decision changes, I update rules, conventions and documentation to reflect how the system works.',
    nodes: ['Documented decision', 'Code + checks', 'Updated context'],
    caption: '↶ Code and validation findings inform decisions. Revisiting them prepares the next delivery.',
    sample: { title: 'A decision that guides the next change', lines: [
      { label: 'Decision', text: 'Confirmation authorisation belongs in the request service.' },
      { label: 'Reason', text: 'Two entry points applied different rules. One responsible module prevents contradictory responses.' },
      { label: 'Agent convention', text: 'Reuse that rule from new entry points. When changing it, update the contract and check acceptance and rejection in integration.' },
    ] },
  },
  resources: {
    title: 'References for my development workflow',
    intro: 'I use skills to structure work with agents and adapt them to each project’s context and conventions. These links lead to the original references; the examples on this page are recreations to explain my method.',
    workflow: 'Main workflow', engineering: 'Engineering and project evolution', engineeringNote: 'Resources for different needs, rather than a mandatory sequence.',
    descriptions: {
      'grill-with-docs': 'Challenge the idea and record decisions.',
      'to-spec': 'Turn agreements into a specification.',
      'to-tickets': 'Break scope into deliveries with dependencies.',
      implement: 'Implement the agreed scope and verify the change.',
      'code-review': 'Review the change against the specification and standards.',
      retro: 'Review the session and suggest project improvements.',
      'improve-codebase-architecture': 'Find refactoring opportunities to improve structure and testability.',
      'diagnosing-bugs': 'Investigate failures from a verifiable reproduction.',
      triage: 'Turn open issues into defined, actionable work.',
      wizard: 'Prepare scripts that guide setup requiring human involvement.',
      'implement-spec': 'Coordinate a specification through tickets and parallel agents.',
    },
  },
  closing: {
    title: 'From method to concrete work', intro: 'The method guides my decisions. The cases show contributions, evidence and the actual status of each initiative.',
    erp: 'See it in the ERP', erpText: 'Traceability in an industrial system connecting production, inventory and sales. Development and staged deliveries; full activation is in progress.',
    factory: 'How I automate parts with Factory', factoryText: 'Factory automates parts of preparation and coordination using team conventions. It is in beta with real pilots: it is not the entire method and did not produce all historical ERP deliveries.',
    contact: 'Let’s talk about your next challenge', resume: 'Read my résumé',
  },
};

export const methodContent: Record<Language, MethodContent> = { es, en };
export const methodResources = ['grill-with-docs', 'to-spec', 'to-tickets', 'implement', 'code-review', 'retro', 'improve-codebase-architecture', 'diagnosing-bugs', 'triage', 'wizard', 'implement-spec'] as const;
