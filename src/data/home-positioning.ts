import type { CaseSlug, Language } from '@/data/portfolio';

type HomePositioning = {
  headline: string[];
  subtitle: string;
  facts: string[];
  stackLabel: string;
  stack: { label: string; value: string }[];
  educationLabel: string;
  methodLabel: string;
  methodTitle: string;
  methodIntro: string;
  methodSteps: string[];
  methodLink: string;
  erpLabel: string;
  erpTitle: string;
  erpIntro: string;
  erpRole: string;
  erpFlow: string[];
  erpCaption: string;
  evidence: { slug: CaseSlug; label: string; title: string; text: string; status: string; link: string }[];
  otherLabel: string;
  otherWork: { slug: CaseSlug; title: string; text: string }[];
  experienceTitle: string;
  contactText: string;
};

export const homePositioning: Record<Language, HomePositioning> = {
  es: {
    headline: ['Del problema de negocio', 'a software que funciona.'],
    subtitle: 'Trabajo con el cliente para definir qué necesita, diseño la solución y desarrollo y valido los cambios. Uso agentes de IA y automatizo tareas repetitivas para mejorar cómo entregamos software.',
    facts: ['Ingeniero en Informática', 'Santa Fe, Argentina', 'Inglés C1'],
    stackLabel: 'Tecnologías en contexto',
    stack: [
      { label: 'Experiencia profesional', value: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · React' },
      { label: 'Calidad y entrega', value: 'PHPUnit · Pruebas de integración · GitLab CI · Docker' },
    ],
    educationLabel: 'Formación',
    methodLabel: 'Cómo trabajo',
    methodTitle: 'Criterio técnico.\nAgentes con contexto.',
    methodIntro: 'Conecto negocio, desarrollo y validación. Preparo el contexto para delegar trabajo a agentes y conservo la responsabilidad sobre las decisiones y la entrega.',
    methodSteps: ['Definir el problema', 'Desarrollar con agentes', 'Revisar y validar'],
    methodLink: 'Cómo desarrollo software en la era de la IA',
    erpLabel: 'Trabajo profesional · Serfe',
    erpTitle: 'Un sistema en marcha.\nNuevas necesidades.',
    erpIntro: 'Un ERP industrial conecta producción, inventario y ventas. A través de Serfe, trabajo en su evolución: desde aclarar necesidades con el cliente hasta desarrollar y comprobar cambios sobre aplicaciones existentes.',
    erpRole: 'Mi aporte combina análisis de reglas, diseño de datos e interfaces, implementación y revisión de entregas. Es trabajo sobre un sistema construido y mantenido por un equipo.',
    erpFlow: ['Producción', 'Inventario', 'Ventas'],
    erpCaption: 'Relación conceptual recreada · Sin datos operativos',
    evidence: [
      { slug: 'industrial-traceability', label: '01 / Evolución del ERP', title: 'Conectar producción, lotes y stock.', text: 'Analizo las reglas con el cliente, diseño e implemento cambios y preparo pruebas de integración para comprobar sus efectos sobre los datos.', status: 'Entregas por etapas · Activación integral en curso', link: 'Ver decisiones y pruebas de Trazabilidad' },
      { slug: 'engineering-factory', label: '02 / Otra iniciativa: mejorar el proceso', title: 'Factory: automatizar parte del trabajo.', text: 'Impulso y diseño una herramienta para preparar contexto y coordinar implementación, revisión y pruebas con agentes. Los pilotos exploran este flujo; las decisiones y la validación siguen bajo responsabilidad humana.', status: 'Beta local · Pilotos reales', link: 'Conocer Factory' },
    ],
    otherLabel: 'Más experiencia para explorar',
    otherWork: [
      { slug: 'erp-commercial-modernization', title: 'Modernización comercial', text: 'Integración de React con el ERP y evolución de flujos móviles. Primera versión en uso.' },
      { slug: 'financial-workflows', title: 'Sistemas financieros', text: 'Módulos Laravel con reglas, permisos y transacciones. Trabajo profesional en Cipax.' },
      { slug: 'tallynorth', title: 'TallyNorth · Proyecto propio', text: 'Finanzas personales con Next.js, TypeScript, FastAPI y PostgreSQL. Caso y repositorio público.' },
    ],
    experienceTitle: 'Experiencia en\nsistemas de negocio.',
    contactText: 'Busco un equipo donde aportar en todo el proceso: entender el negocio, desarrollar soluciones y mejorar cómo las entregamos.',
  },
  en: {
    headline: ['From business problems', 'to working software.'],
    subtitle: 'I work with clients to define what they need, design solutions, build changes and validate them. I use AI agents and automate repetitive tasks to improve how we deliver software.',
    facts: ['Software Engineering degree', 'Santa Fe, Argentina', 'English C1'],
    stackLabel: 'Technology in context',
    stack: [
      { label: 'Professional experience', value: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · React' },
      { label: 'Quality and delivery', value: 'PHPUnit · Integration tests · GitLab CI · Docker' },
    ],
    educationLabel: 'Education',
    methodLabel: 'How I work',
    methodTitle: 'Engineering judgment.\nAgents with context.',
    methodIntro: 'I connect business needs, development and validation. I prepare the context for work delegated to agents and remain responsible for decisions and delivery.',
    methodSteps: ['Define the problem', 'Build with agents', 'Review and validate'],
    methodLink: 'How I develop software in the AI era',
    erpLabel: 'Professional work · Serfe',
    erpTitle: 'A running system.\nEvolving needs.',
    erpIntro: 'An industrial ERP connects production, inventory and sales. Through Serfe, I help evolve it: from clarifying needs with the client to building and verifying changes across existing applications.',
    erpRole: 'My contribution spans business rules, data and interface design, implementation and delivery review. This is work on a system built and maintained by a team.',
    erpFlow: ['Production', 'Inventory', 'Sales'],
    erpCaption: 'Recreated conceptual relationship · No operational data',
    evidence: [
      { slug: 'industrial-traceability', label: '01 / Evolving the ERP', title: 'Connect production, batches and inventory.', text: 'I clarify rules with the client, design and implement changes, and prepare integration tests to verify their effects on data.', status: 'Staged delivery · Full operational rollout in progress', link: 'Explore Traceability decisions and tests' },
      { slug: 'engineering-factory', label: '02 / A separate initiative: improving the process', title: 'Factory: automate parts of the work.', text: 'I drive and design a tool that prepares context and coordinates implementation, review and testing with agents. Pilots explore this workflow; decisions and validation remain a human responsibility.', status: 'Local beta · Real pilots', link: 'Explore Factory' },
    ],
    otherLabel: 'More experience to explore',
    otherWork: [
      { slug: 'erp-commercial-modernization', title: 'Commercial modernization', text: 'React integration with the ERP and mobile workflow improvements. First version in use.' },
      { slug: 'financial-workflows', title: 'Financial systems', text: 'Laravel modules with business rules, permissions and transactions. Professional work at Cipax.' },
      { slug: 'tallynorth', title: 'TallyNorth · Personal project', text: 'Personal finance with Next.js, TypeScript, FastAPI and PostgreSQL. Case study and public repository.' },
    ],
    experienceTitle: 'Experience in\nbusiness systems.',
    contactText: 'I’m looking for a team where I can contribute throughout the process: understand the business, build solutions and improve how we deliver them.',
  },
};
