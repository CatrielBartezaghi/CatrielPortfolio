import type { Language } from '@/data/portfolio';

type HomePositioning = {
  headline: string[];
  subtitle: string;
  facts: string[];
  stackLabel: string;
  stack: { label: string; text: string; tools: string[] }[];
  educationLabel: string;
  methodLabel: string;
  methodTitle: string;
  methodIntro: string;
  methodLink: string;
  factory: { label: string; title: string; text: string; link: string };
  erpLabel: string;
  erpTitle: string;
  erpIntro: string;
  erpRole: string;
  experienceTitle: string;
  contactText: string;
};

export const homePositioning: Record<Language, HomePositioning> = {
  es: {
    headline: ['Del problema de negocio', 'a software que funciona.'],
    subtitle: 'Soy ingeniero en Informática. Trabajo en todo el proceso de desarrollo de software: entender el negocio, diseñar la solución, desarrollarla, validarla y hacerla evolucionar. Combino criterio técnico y agentes de IA en cada etapa.',
    facts: ['Ingeniero en Informática', 'Santa Fe, Argentina'],
    stackLabel: 'Herramientas en la práctica',
    stack: [
      { label: 'Backend y datos', text: 'Modelar reglas de negocio, cuidar la consistencia e integrar sistemas.', tools: ['PHP / Laravel', 'MySQL / PostgreSQL', 'Python / FastAPI'] },
      { label: 'Interfaces', text: 'Convertir procesos complejos en herramientas que se puedan usar.', tools: ['React / Next.js', 'TypeScript / JavaScript', 'Tailwind CSS / Bootstrap'] },
      { label: 'Pruebas y entrega', text: 'Pruebas unitarias, de integración y regresión, con controles automatizados para cada entrega.', tools: ['PHPUnit', 'GitLab CI/CD', 'Docker / Compose', 'Git'] },
    ],
    educationLabel: 'Formación',
    methodLabel: 'Cómo trabajo',
    methodTitle: 'Criterio técnico.\nAgentes con contexto.',
    methodIntro: 'Trabajo con el cliente para entender el negocio y definir la solución. Diseño la arquitectura, preparo el contexto y coordino agentes a lo largo del desarrollo. Reviso su trabajo, resuelvo lo que requiere mi intervención y respondo por el resultado completo.',
    methodLink: 'Cómo desarrollo software en la era de la IA',
    factory: { label: 'Mi herramienta de desarrollo', title: 'Mi software factory coordina el desarrollo.', text: 'Toma tickets con alcance y criterios de aceptación, reúne el contexto del sistema y coordina agentes para implementar, revisar y ejecutar pruebas. Conserva el estado y la evidencia de cada etapa, y adapta el flujo a los procesos de la empresa.', link: 'Cómo funciona mi software factory' },
    erpLabel: 'Trabajo profesional',
    erpTitle: 'Desarrollo de\npunta a punta.',
    erpIntro: 'Actualmente, a través de Serfe, desarrollo y evoluciono un ERP de varias aplicaciones para una empresa láctea productora de quesos. El sistema conecta la operación industrial, la logística y la gestión comercial.',
    erpRole: 'Trabajo directamente con el cliente para aclarar necesidades y proponer soluciones. Llevo adelante el análisis, el diseño de datos e interfaces, la implementación y las pruebas; organizo las entregas y acompaño la evolución de lo desarrollado.',
    experienceTitle: 'Experiencia en\nsistemas de negocio.',
    contactText: '¿Tenés un proyecto en mente o buscás sumar a alguien a tu equipo? Coordinemos una charla para conocernos y conversar sobre los desafíos y objetivos de tu equipo.',
  },
  en: {
    headline: ['From business problems', 'to working software.'],
    subtitle: 'I’m a software engineer. I work across the entire software development process: understanding the business, designing the solution, building it, validating it and helping it evolve. I combine engineering judgment and AI agents at every stage.',
    facts: ['Software Engineering degree', 'Santa Fe, Argentina', 'English C1'],
    stackLabel: 'Tools in practice',
    stack: [
      { label: 'Backend and data', text: 'Model business rules, maintain consistency and connect systems.', tools: ['PHP / Laravel', 'MySQL / PostgreSQL', 'Python / FastAPI'] },
      { label: 'Interfaces', text: 'Turn complex processes into tools people can use.', tools: ['React / Next.js', 'TypeScript / JavaScript', 'Tailwind CSS / Bootstrap'] },
      { label: 'Testing and delivery', text: 'Unit, integration and regression tests, with automated checks for each delivery.', tools: ['PHPUnit', 'GitLab CI/CD', 'Docker / Compose', 'Git'] },
    ],
    educationLabel: 'Education',
    methodLabel: 'How I work',
    methodTitle: 'Engineering judgment.\nAgents with context.',
    methodIntro: 'I work with clients to understand the business and define the solution. I design the architecture, prepare context and coordinate agents throughout development. I review their work, handle what needs my intervention and take responsibility for the complete result.',
    methodLink: 'How I develop software in the AI era',
    factory: { label: 'My development tooling', title: 'My software factory coordinates development.', text: 'It takes tickets with scope and acceptance criteria, gathers system context and coordinates agents to implement, review and run tests. It preserves state and evidence at each stage, and adapts the workflow to company processes.', link: 'How my software factory works' },
    erpLabel: 'Professional work',
    erpTitle: 'End-to-end\nsoftware development.',
    erpIntro: 'Through Serfe, I currently develop and evolve a multi-application ERP for a dairy and cheese manufacturer. The system connects industrial operations, logistics and commercial management.',
    erpRole: 'I work directly with the client to clarify needs and propose solutions. I handle analysis, data and interface design, implementation and testing; I organize deliveries and help the software evolve.',
    experienceTitle: 'Experience in\nbusiness systems.',
    contactText: 'Interested in what I do? Let’s talk.',
  },
};
