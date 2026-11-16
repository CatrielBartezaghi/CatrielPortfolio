import type { Language } from '@/data/portfolio';

type FactoryStage = {
  label: string;
  summary: string;
  title: string;
  description: string;
  artifact: string;
  evidence: { label: string; detail: string }[];
};

export const factoryFlow: Record<Language, FactoryStage[]> = {
  es: [
    {
      label: 'Contexto', summary: 'Preparar el trabajo',
      title: 'El ticket es el punto de partida.',
      description: 'La factory reúne el alcance, las dependencias y las convenciones del sistema. Los agentes reciben el contexto necesario para trabajar sobre una tarea definida.',
      artifact: 'Ticket preparado',
      evidence: [
        { label: 'Alcance', detail: 'Qué se construye y qué queda fuera.' },
        { label: 'Aceptación', detail: 'Criterios para evaluar el resultado.' },
        { label: 'Dependencias', detail: 'Repositorios, contexto y orden de trabajo.' },
      ],
    },
    {
      label: 'Implementación', summary: 'Coordinar a los agentes',
      title: 'El contexto se convierte en cambios.',
      description: 'Los agentes implementan y ejecutan pruebas. La factory conserva el estado y los checkpoints para retomar una ejecución interrumpida y distinguir sus intentos.',
      artifact: 'Cambios y ejecución',
      evidence: [
        { label: 'Código', detail: 'Cambios coordinados en los repositorios involucrados.' },
        { label: 'Pruebas', detail: 'Resultados y logs de la implementación.' },
        { label: 'Checkpoints', detail: 'Estado persistido para recuperar el trabajo.' },
      ],
    },
    {
      label: 'Revisión', summary: 'Evaluar los cambios',
      title: 'Cada revisión tiene su evidencia.',
      description: 'Se revisan el código y la especificación. Los hallazgos quedan asociados a la versión evaluada, y las correcciones vuelven a pasar por los controles correspondientes.',
      artifact: 'Revisión del cambio',
      evidence: [
        { label: 'Código', detail: 'Calidad y coherencia de la implementación.' },
        { label: 'Especificación', detail: 'Correspondencia con el alcance acordado.' },
        { label: 'Versión evaluada', detail: 'Hallazgos vinculados a los cambios que se revisaron.' },
      ],
    },
    {
      label: 'QA funcional', summary: 'Validar la entrega',
      title: '¿El resultado cumple lo acordado?',
      description: 'QA verifica el comportamiento frente a los criterios de aceptación. Un fallo puede bloquear la integración aunque el pipeline esté verde. Yo evalúo la evidencia y valido la entrega.',
      artifact: 'Evidencia para decidir',
      evidence: [
        { label: 'Comportamiento', detail: 'Validación funcional de los criterios de aceptación.' },
        { label: 'Resultado', detail: 'Pruebas satisfactorias, fallos y bloqueos conservados.' },
        { label: 'Decisión humana', detail: 'Revisión del conjunto antes de aceptar la entrega.' },
      ],
    },
  ],
  en: [
    {
      label: 'Context', summary: 'Prepare the work',
      title: 'The ticket is the starting point.',
      description: 'The factory gathers scope, dependencies and system conventions. Agents receive the context they need to work on a defined task.',
      artifact: 'Prepared ticket',
      evidence: [
        { label: 'Scope', detail: 'What to build and what falls outside the task.' },
        { label: 'Acceptance', detail: 'Criteria for evaluating the result.' },
        { label: 'Dependencies', detail: 'Repositories, context and work order.' },
      ],
    },
    {
      label: 'Implementation', summary: 'Coordinate the agents',
      title: 'Context becomes changes.',
      description: 'Agents implement and run tests. The factory preserves state and checkpoints to resume interrupted execution and distinguish its attempts.',
      artifact: 'Changes and execution',
      evidence: [
        { label: 'Code', detail: 'Coordinated changes across the repositories involved.' },
        { label: 'Tests', detail: 'Implementation results and logs.' },
        { label: 'Checkpoints', detail: 'Persisted state to recover the work.' },
      ],
    },
    {
      label: 'Review', summary: 'Evaluate the changes',
      title: 'Each review has its evidence.',
      description: 'Code and specification are reviewed. Findings belong to the evaluated revision, and corrections go through the relevant checks again.',
      artifact: 'Change review',
      evidence: [
        { label: 'Code', detail: 'Implementation quality and consistency.' },
        { label: 'Specification', detail: 'Alignment with the agreed scope.' },
        { label: 'Evaluated revision', detail: 'Findings linked to the changes that were reviewed.' },
      ],
    },
    {
      label: 'Functional QA', summary: 'Validate the delivery',
      title: 'Does the result meet the agreement?',
      description: 'QA checks behavior against acceptance criteria. A failure can block integration even with a green pipeline. I evaluate the evidence and validate the delivery.',
      artifact: 'Evidence for a decision',
      evidence: [
        { label: 'Behavior', detail: 'Functional validation of acceptance criteria.' },
        { label: 'Result', detail: 'Preserved passing tests, failures and blocked attempts.' },
        { label: 'Human decision', detail: 'Review of the full result before accepting delivery.' },
      ],
    },
  ],
};
