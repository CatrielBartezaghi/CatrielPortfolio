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
    subtitle: 'Soy ingeniero en Informática y desarrollador full stack con foco backend. Trabajo en el ERP y los sistemas de ventas de una empresa láctea que produce quesos. Combino conocimiento del negocio y criterio técnico con agentes de IA para desarrollar y validar soluciones.',
    facts: ['Ingeniero en Informática', 'Santa Fe, Argentina', 'Inglés C1'],
    stackLabel: 'Tecnologías en contexto',
    stack: [
      { label: 'Experiencia profesional', value: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · React' },
      { label: 'Calidad y entrega', value: 'PHPUnit · Pruebas de integración · GitLab CI · Docker' },
    ],
    educationLabel: 'Formación',
    methodLabel: 'Cómo trabajo',
    methodTitle: 'Criterio técnico.\nAgentes con contexto.',
    methodIntro: 'Trabajo con el cliente para entender el negocio y definir la solución. Diseño la arquitectura, preparo el contexto y coordino agentes a lo largo del desarrollo. Reviso su trabajo, resuelvo lo que requiere mi intervención y respondo por el resultado completo.',
    methodLink: 'Cómo desarrollo software en la era de la IA',
    erpLabel: 'Trabajo profesional · Serfe',
    erpTitle: 'Software para\nla industria láctea.',
    erpIntro: 'A través de Serfe, desarrollo y evoluciono el ERP interno de Cassini y Cesaratto, una empresa láctea productora de quesos. El sistema conecta producción, trazabilidad por lotes, inventario, expedición y las aplicaciones que usan los vendedores.',
    erpRole: 'Soy responsable del desarrollo completo de las soluciones que llevo adelante: análisis de reglas de negocio, diseño de datos e interfaces, implementación, pruebas y entrega. Trabajo dentro del equipo de Serfe sobre un ERP en operación.',
    erpFlowTitle: 'Qué conecta el sistema',
    erpFlow: [
      { title: 'Producción', detail: 'Qué se fabrica, con qué insumos y a qué lote pertenece.', output: 'Órdenes · Insumos · Lotes' },
      { title: 'Inventario', detail: 'Qué existencias hay y cómo cambian con cada movimiento.', output: 'Stock · Movimientos · Trazabilidad' },
      { title: 'Ventas', detail: 'Qué se pide, qué está disponible y qué se entrega.', output: 'Pedidos · Disponibilidad · Entregas' },
    ],
    erpCaption: 'Áreas de un mismo ERP: los cambios en una pueden afectar a las demás. Esquema conceptual, sin datos operativos.',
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
    contactText: 'Me interesa seguir desarrollando ERP y sistemas de negocio, especialmente en empresas lácteas, combinando experiencia en sus procesos con desarrollo asistido por IA.',
  },
  en: {
    headline: ['From business problems', 'to working software.'],
    subtitle: 'I’m a software engineer and backend-focused full stack developer. I work on the ERP and sales systems of a dairy and cheese manufacturer. I combine business knowledge and engineering judgment with AI agents to build and validate solutions.',
    facts: ['Software Engineering degree', 'Santa Fe, Argentina', 'English C1'],
    stackLabel: 'Technology in context',
    stack: [
      { label: 'Professional experience', value: 'PHP · Laravel · MySQL · PostgreSQL · JavaScript · React' },
      { label: 'Quality and delivery', value: 'PHPUnit · Integration tests · GitLab CI · Docker' },
    ],
    educationLabel: 'Education',
    methodLabel: 'How I work',
    methodTitle: 'Engineering judgment.\nAgents with context.',
    methodIntro: 'I work with clients to understand the business and define the solution. I design the architecture, prepare context and coordinate agents throughout development. I review their work, handle what needs my intervention and take responsibility for the complete result.',
    methodLink: 'How I develop software in the AI era',
    erpLabel: 'Professional work · Serfe',
    erpTitle: 'Software for\nthe dairy industry.',
    erpIntro: 'Through Serfe, I develop and evolve the internal ERP for Cassini y Cesaratto, a dairy and cheese manufacturer. The system connects production, batch traceability, inventory, dispatch and the applications used by salespeople.',
    erpRole: 'I own the full development of the solutions I lead: business rules, data and interface design, implementation, testing and delivery. I work within the Serfe team on an ERP that is already in operation.',
    erpFlowTitle: 'What the system connects',
    erpFlow: [
      { title: 'Production', detail: 'What is made, which materials it uses and which batch it belongs to.', output: 'Orders · Materials · Batches' },
      { title: 'Inventory', detail: 'What is in stock and how each movement changes it.', output: 'Stock · Movements · Traceability' },
      { title: 'Sales', detail: 'What is ordered, what is available and what gets delivered.', output: 'Orders · Availability · Deliveries' },
    ],
    erpCaption: 'Areas within one ERP: changes in one can affect the others. Conceptual overview, no operational data.',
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
    contactText: 'I’m interested in continuing to build ERP and business systems, especially for dairy companies, combining experience in their processes with AI-assisted development.',
  },
};
