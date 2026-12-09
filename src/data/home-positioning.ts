import type { CaseSlug, Language } from '@/data/portfolio';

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
  casesTitle: string;
  casesIntro: string;
  repositoryLabel: string;
  cases: { company?: string; slug: CaseSlug; label: string; title: string; text: string; proof: string; skills: string[]; status: string; link: string; repository?: string }[];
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
    casesTitle: 'Casos de experiencia.',
    casesIntro: 'Ejemplos concretos de los problemas que resuelvo, las decisiones que tomo y las habilidades que pongo en práctica.',
    repositoryLabel: 'Ver código',
    cases: [
      { company: 'Serfe', slug: 'industrial-traceability', label: 'ERP industrial · Serfe', title: 'Producción, lotes y stock conectados.',
        text: 'Retomé una iniciativa de trazabilidad y organicé su evolución por etapas con el cliente.',
        proof: 'Vinculé cada producción con su versión de receta y desarrollé flujos con pruebas de integración sobre movimientos y saldos.',
        skills: ['Modelado de datos', 'Reglas de negocio', 'Testing'],
        status: 'Entregas por etapas · Activación integral pendiente', link: 'Ver decisiones y pruebas' },
      { company: 'Serfe', slug: 'erp-commercial-modernization', label: 'Dashboards de ventas · Serfe', title: 'De datos del ERP a información comercial.',
        text: 'Integré un prototipo React al ERP existente, con datos reales, autenticación y permisos.',
        proof: 'Trasladé cálculos a PHP y SQL para evitar cargar todo el detalle, y resolví diferencias entre reportes con pruebas de regresión.',
        skills: ['Integración React / PHP', 'SQL', 'Diagnóstico'],
        status: 'Primera versión en uso', link: 'Ver integración y decisiones' },
      { company: 'Cipax', slug: 'financial-workflows', label: 'Plataformas Laravel · Cipax', title: 'Reglas y módulos para distintos negocios.',
        text: 'Desarrollé módulos completos en plataformas de gestión financiera, eventos y acompañamiento comunitario.',
        proof: 'Implementé operaciones financieras con transacciones y permisos, y un timeline con IA, caché y revisión humana.',
        skills: ['Desarrollo full stack', 'Integración de IA', 'Consistencia de datos'],
        status: 'Experiencia profesional · Dic 2023 — Abr 2025', link: 'Ver mi trabajo en Cipax' },
      { slug: 'tallynorth', label: 'TallyNorth · Producto propio', title: 'Ver hoy lo que viene mañana.',
        text: 'Diseñé y desarrollé una aplicación con Next.js, TypeScript, FastAPI y PostgreSQL.',
        proof: 'Modelé cuotas y vencimientos, proyección de flujo de caja y patrimonio multimoneda, con datos aislados por usuario.',
        skills: ['Diseño de producto', 'API y frontend', 'Lógica financiera'],
        status: 'Aplicación funcional · Beta', link: 'Explorar TallyNorth', repository: 'https://github.com/CatrielBartezaghi/TallyNorth' },
    ],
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
    casesTitle: 'Experience in practice.',
    casesIntro: 'Concrete examples of the problems I solve, the decisions I make and the skills I put into practice.',
    repositoryLabel: 'View code',
    cases: [
      { company: 'Serfe', slug: 'industrial-traceability', label: 'Industrial ERP · Serfe', title: 'Every batch has a history.',
        text: 'Took over an existing traceability initiative and organized its evolution into stages with the client.',
        proof: 'Linked each production run to its recipe version and built workflows with integration tests for movements and balances.',
        skills: ['Data modeling', 'Business rules', 'Testing'],
        status: 'Staged delivery · Full rollout pending', link: 'Explore decisions and tests' },
      { company: 'Serfe', slug: 'erp-commercial-modernization', label: 'Sales dashboards · Serfe', title: 'From data to decisions.',
        text: 'Integrated a React prototype into the existing ERP with real data, authentication and permissions.',
        proof: 'Moved calculations into PHP and SQL to avoid loading all the detail, and resolved reporting discrepancies with regression tests.',
        skills: ['React / PHP integration', 'SQL', 'Diagnostics'],
        status: 'First version in use', link: 'Explore integration and decisions' },
      { company: 'Cipax', slug: 'financial-workflows', label: 'Laravel platforms · Cipax', title: 'Different businesses. Complete solutions.',
        text: 'Built complete modules for financial management, events and community support platforms.',
        proof: 'Implemented financial operations with transactions and permissions, and an AI-assisted timeline with caching and human review.',
        skills: ['Full-stack development', 'AI integration', 'Data consistency'],
        status: 'Professional experience · Dec 2023 — Apr 2025', link: 'Explore my work at Cipax' },
      { slug: 'tallynorth', label: 'TallyNorth · Personal product', title: 'See tomorrow’s finances today.',
        text: 'Designed and developed an application with Next.js, TypeScript, FastAPI and PostgreSQL.',
        proof: 'Modeled installments and due dates, cash-flow projections and multi-currency assets, with data isolated per user.',
        skills: ['Product design', 'API and frontend', 'Financial logic'],
        status: 'Functional application · Beta', link: 'Explore TallyNorth', repository: 'https://github.com/CatrielBartezaghi/TallyNorth' },
    ],
    experienceTitle: 'Experience in\nbusiness systems.',
    contactText: 'Interested in what I do? Let’s talk.',
  },
};
