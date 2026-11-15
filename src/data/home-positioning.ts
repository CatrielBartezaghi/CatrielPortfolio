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
  erpLabel: string;
  erpTitle: string;
  erpIntro: string;
  erpRole: string;
  erpFlow: { title: string; detail: string; output: string }[];
  erpFlowTitle: string;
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
    subtitle: 'Soy ingeniero en Informática. Trabajo en todo el proceso de desarrollo de software: entender el negocio, diseñar la solución, desarrollarla, validarla y hacerla evolucionar. Combino criterio técnico y agentes de IA en cada etapa.',
    facts: ['Ingeniero en Informática', 'Santa Fe, Argentina', 'Inglés C1'],
    stackLabel: 'Herramientas en la práctica',
    stack: [
      { label: 'Backend y datos', text: 'Modelar reglas de negocio, cuidar la consistencia e integrar sistemas.', tools: ['PHP / Laravel', 'SQL', 'Python / FastAPI'] },
      { label: 'Interfaces', text: 'Convertir procesos complejos en herramientas que se puedan usar.', tools: ['React / Next.js', 'TypeScript', 'JavaScript'] },
      { label: 'Pruebas y entrega', text: 'Comprobar el comportamiento y detectar errores antes de integrar.', tools: ['PHPUnit', 'GitLab CI', 'Docker'] },
    ],
    educationLabel: 'Formación',
    methodLabel: 'Cómo trabajo',
    methodTitle: 'Criterio técnico.\nAgentes con contexto.',
    methodIntro: 'Trabajo con el cliente para entender el negocio y definir la solución. Diseño la arquitectura, preparo el contexto y coordino agentes a lo largo del desarrollo. Reviso su trabajo, resuelvo lo que requiere mi intervención y respondo por el resultado completo.',
    methodLink: 'Cómo desarrollo software en la era de la IA',
    erpLabel: 'Trabajo profesional · Serfe',
    erpTitle: 'Software para\nla industria láctea.',
    erpIntro: 'A través de Serfe, desarrollo y evoluciono un ERP para una empresa láctea productora de quesos. Es un conjunto de aplicaciones que conectan producción, trazabilidad por lotes, inventario, expedición y gestión comercial.',
    erpRole: 'Soy responsable del desarrollo completo de las soluciones que llevo adelante: análisis de reglas de negocio, diseño de datos e interfaces, implementación, pruebas y entrega.',
    erpFlowTitle: 'Procesos conectados entre aplicaciones',
    erpFlow: [
      { title: 'Producción', detail: 'Qué se fabrica, con qué insumos y a qué lote pertenece.', output: 'Órdenes · Insumos · Lotes' },
      { title: 'Inventario', detail: 'Qué existencias hay y cómo cambian con cada movimiento.', output: 'Stock · Movimientos · Trazabilidad' },
      { title: 'Expedición', detail: 'Cómo preparar cada pedido y comprobar lo que sale.', output: 'Picking · Lotes · Entregas' },
    ],
    erpCaption: 'Una misma operación atraviesa varias aplicaciones: una producción modifica existencias y una entrega necesita validar el stock por lote.',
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
    contactText: 'Si te interesa lo que hago, hablemos.',
  },
  en: {
    headline: ['From business problems', 'to working software.'],
    subtitle: 'I’m a software engineer. I work across the entire software development process: understanding the business, designing the solution, building it, validating it and helping it evolve. I combine engineering judgment and AI agents at every stage.',
    facts: ['Software Engineering degree', 'Santa Fe, Argentina', 'English C1'],
    stackLabel: 'Tools in practice',
    stack: [
      { label: 'Backend and data', text: 'Model business rules, maintain consistency and connect systems.', tools: ['PHP / Laravel', 'SQL', 'Python / FastAPI'] },
      { label: 'Interfaces', text: 'Turn complex processes into tools people can use.', tools: ['React / Next.js', 'TypeScript', 'JavaScript'] },
      { label: 'Testing and delivery', text: 'Verify behavior and catch errors before integration.', tools: ['PHPUnit', 'GitLab CI', 'Docker'] },
    ],
    educationLabel: 'Education',
    methodLabel: 'How I work',
    methodTitle: 'Engineering judgment.\nAgents with context.',
    methodIntro: 'I work with clients to understand the business and define the solution. I design the architecture, prepare context and coordinate agents throughout development. I review their work, handle what needs my intervention and take responsibility for the complete result.',
    methodLink: 'How I develop software in the AI era',
    erpLabel: 'Professional work · Serfe',
    erpTitle: 'Software for\nthe dairy industry.',
    erpIntro: 'Through Serfe, I develop and evolve an ERP for a dairy and cheese manufacturer. It is a set of applications connecting production, batch traceability, inventory, dispatch and commercial operations.',
    erpRole: 'I own the full development of the solutions I lead: business rules, data and interface design, implementation, testing and delivery.',
    erpFlowTitle: 'Processes connected across applications',
    erpFlow: [
      { title: 'Production', detail: 'What is made, which materials it uses and which batch it belongs to.', output: 'Orders · Materials · Batches' },
      { title: 'Inventory', detail: 'What is in stock and how each movement changes it.', output: 'Stock · Movements · Traceability' },
      { title: 'Dispatch', detail: 'How each order is prepared and checked before it leaves.', output: 'Picking · Batches · Deliveries' },
    ],
    erpCaption: 'A single operation spans several applications: production changes inventory, and a delivery needs stock checks by batch.',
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
    contactText: 'Interested in what I do? Let’s talk.',
  },
};
