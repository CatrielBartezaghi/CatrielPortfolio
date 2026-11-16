import type { Language } from '@/data/portfolio';

export type ResumeLink = { label: string; text: string; href: string };
export type ResumeProject = {
  name: string;
  status: string;
  links: ResumeLink[];
  bullets: string[];
};

export type ResumeData = {
  language: Language;
  name: string;
  headline: string;
  location: string;
  contact: ResumeLink[];
  labels: {
    summary: string;
    skills: string;
    experience: string;
    project: string;
    education: string;
  };
  summary: string;
  skills: { label: string; items: string[] }[];
  experience: { company: string; role: string; period: string; bullets: string[] }[];
  projects: ResumeProject[];
  education: { degree: string; institution: string; period: string };
  languages: { label: string; items: string[]; certificate: string; certificateHref: string };
};

const contact: ResumeLink[] = [
  { label: 'Email', text: 'catriel.barte@gmail.com', href: 'mailto:catriel.barte@gmail.com' },
  { label: 'Phone', text: '+54 342 528 1310', href: 'tel:+543425281310' },
  { label: 'Portfolio', text: 'catriel.dev', href: 'https://catriel.dev' },
  { label: 'LinkedIn', text: 'linkedin.com/in/catrielbartezaghi', href: 'https://www.linkedin.com/in/catrielbartezaghi/' },
  { label: 'GitHub', text: 'github.com/catrielbartezaghi', href: 'https://github.com/catrielbartezaghi' },
];

const projectLinks: ResumeLink[] = [
  { label: 'Live beta', text: 'tally-north.vercel.app', href: 'https://tally-north.vercel.app/' },
  { label: 'Repository', text: 'github.com/CatrielBartezaghi/TallyNorth', href: 'https://github.com/CatrielBartezaghi/TallyNorth' },
];

export const resumeContent: Record<Language, ResumeData> = {
  es: {
    language: 'es',
    name: 'Catriel Bartezaghi',
    headline: 'DESARROLLADOR FULL STACK | INGENIERO EN INFORMÁTICA',
    location: 'Santa Fe, Argentina',
    contact,
    labels: {
      summary: 'Resumen profesional',
      skills: 'Habilidades técnicas',
      experience: 'Experiencia',
      project: 'Proyectos destacados',
      education: 'Educación',
    },
    summary: 'Ingeniero en Informática y desarrollador full stack con foco backend. Trabajo desde el análisis con el cliente y el diseño de la solución hasta la implementación, las pruebas y la evolución de sistemas de negocio. Combino PHP, SQL y React con agentes de IA, criterio técnico y validación de las entregas.',
    skills: [
      { label: 'Backend y datos', items: ['PHP', 'Laravel', 'Python', 'FastAPI', 'MySQL', 'PostgreSQL', 'APIs REST', 'SQLAlchemy', 'modelado de datos', 'migraciones'] },
      { label: 'Frontend', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Bootstrap', 'Tailwind CSS'] },
      { label: 'Calidad y entrega', items: ['PHPUnit', 'pruebas de integración', 'GitLab CI/CD', 'Docker', 'Git'] },
      { label: 'IA y automatización', items: ['OpenAI API', 'agentes con contexto', 'revisión de código', 'validación funcional'] },
    ],
    experience: [
      {
        company: 'SERFE',
        role: 'Desarrollador Full Stack',
        period: 'Abril 2025 - Presente',
        bullets: [
          'Desarrollo y evoluciono un ERP PHP/MySQL de cuatro aplicaciones para una empresa láctea, conectando producción, inventario, ventas y expedición.',
          'Trabajo directamente con el cliente para definir reglas y soluciones. Diseño datos e interfaces, planifico el trabajo y coordino entregas y validaciones.',
          'Retomé la iniciativa de trazabilidad y desarrollé módulos para recetas, lotes y movimientos de stock con pruebas de integración. La activación integral continúa por etapas.',
          'Integré dashboards React al ERP con autenticación y permisos, trasladé cálculos a PHP/SQL y resolví diferencias entre reportes con pruebas de regresión.',
          'Diseñé controles GitLab CI para sintaxis PHP, migraciones, pruebas unitarias e integración con MySQL. Modernicé flujos comerciales con Bootstrap 5 y soporte móvil.',
          'Colaboro diariamente en inglés con un equipo internacional en un proyecto web B2B.',
        ],
      },
      {
        company: 'CIPAX',
        role: 'Desarrollador Full Stack',
        period: 'Diciembre 2023 - Abril 2025',
        bullets: [
          'Desarrollé módulos completos en cinco plataformas Laravel para gestión financiera, subsidios, eventos y acompañamiento comunitario, desde los datos hasta las interfaces.',
          'Implementé operaciones financieras con transacciones, estados explícitos y permisos para mantener consistentes órdenes, pagos y saldos.',
          'Integré un timeline multidioma con OpenAI, prompts contextuales, caché persistente, manejo de fallos y revisión humana.',
        ],
      },
    ],
    projects: [
      {
        name: 'Software factory con agentes de IA',
        status: 'Herramienta propia · Beta local',
        links: [],
        bullets: ['Diseño y desarrollo una herramienta que coordina tickets, implementación, revisión y pruebas con agentes. La adapto a los procesos de la empresa, con estado persistido y recuperación de ejecuciones. Validada en pilotos reales.'],
      },
      {
        name: 'TallyNorth',
        status: 'Finanzas personales · Beta funcional',
        links: projectLinks,
        bullets: ['Diseñé y desarrollé una aplicación con Next.js, TypeScript, FastAPI y PostgreSQL para cuotas de tarjetas, gastos recurrentes, flujo de caja y patrimonio multimoneda, con autenticación JWT y datos aislados por usuario.'],
      },
    ],
    education: {
      degree: 'Ingeniero en Informática',
      institution: 'Universidad Nacional del Litoral - Santa Fe, Argentina',
      period: 'Carrera completada en 2023',
    },
    languages: {
      label: 'Idiomas',
      items: ['Español (nativo)', 'Inglés (C1)'],
      certificate: 'Certificado EF SET',
      certificateHref: 'https://cert.efset.org/es/tEc62u',
    },
  },
  en: {
    language: 'en',
    name: 'Catriel Bartezaghi',
    headline: 'FULL STACK DEVELOPER | INFORMATICS ENGINEER',
    location: 'Santa Fe, Argentina',
    contact,
    labels: {
      summary: 'Professional summary',
      skills: 'Technical skills',
      experience: 'Experience',
      project: 'Selected projects',
      education: 'Education',
    },
    summary: 'Informatics Engineer and backend-focused Full Stack Developer. I work across client analysis, solution design, implementation, testing and the evolution of business systems. I combine PHP, SQL and React with AI agents, engineering judgment and delivery validation.',
    skills: [
      { label: 'Backend & data', items: ['PHP', 'Laravel', 'Python', 'FastAPI', 'MySQL', 'PostgreSQL', 'REST APIs', 'SQLAlchemy', 'data modeling', 'migrations'] },
      { label: 'Frontend', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Bootstrap', 'Tailwind CSS'] },
      { label: 'Quality & delivery', items: ['PHPUnit', 'integration testing', 'GitLab CI/CD', 'Docker', 'Git'] },
      { label: 'AI & automation', items: ['OpenAI API', 'context-aware agents', 'code review', 'functional validation'] },
    ],
    experience: [
      {
        company: 'SERFE',
        role: 'Full Stack Developer',
        period: 'April 2025 - Present',
        bullets: [
          'Develop and evolve a four-application PHP/MySQL ERP for a dairy manufacturer, connecting production, inventory, sales and dispatch.',
          'Work directly with the client to define business rules and solutions. Design data and interfaces, plan work and coordinate deliveries and validation.',
          'Took over the traceability initiative and built modules for recipes, batches and stock movements with integration tests. Full operational rollout continues in stages.',
          'Integrated React dashboards into the ERP with authentication and permissions, moved calculations to PHP/SQL and resolved reporting discrepancies with regression tests.',
          'Designed GitLab CI checks for PHP syntax, migrations, unit tests and MySQL integration tests. Modernized commercial workflows with Bootstrap 5 and mobile support.',
          'Collaborate daily in English with an international team on a B2B web project.',
        ],
      },
      {
        company: 'CIPAX',
        role: 'Full Stack Developer',
        period: 'December 2023 - April 2025',
        bullets: [
          'Developed complete modules across five Laravel platforms for financial management, grants, events and community support, from data modeling to interfaces.',
          'Implemented financial workflows with transactions, explicit states and permissions to keep orders, payments and balances consistent.',
          'Integrated a multilingual timeline with OpenAI, contextual prompts, persistent caching, failure handling and human review.',
        ],
      },
    ],
    projects: [
      {
        name: 'Software factory with AI agents',
        status: 'Own development tooling · Local beta',
        links: [],
        bullets: ['Design and build a tool coordinating tickets, implementation, review and testing with agents. Tailored to company processes, with persisted state and execution recovery. Validated through real pilots.'],
      },
      {
        name: 'TallyNorth',
        status: 'Personal finance · Functional beta',
        links: projectLinks,
        bullets: ['Designed and built a Next.js, TypeScript, FastAPI and PostgreSQL application for card installments, recurring expenses, cash flow and multi-currency net worth, with JWT authentication and per-user data isolation.'],
      },
    ],
    education: {
      degree: 'Engineering Degree in Informatics (Ingeniero en Informática)',
      institution: 'Universidad Nacional del Litoral - Santa Fe, Argentina',
      period: 'Completed in 2023 · Five-year program',
    },
    languages: {
      label: 'Languages',
      items: ['Spanish (native)', 'English (C1)'],
      certificate: 'EF SET Certificate',
      certificateHref: 'https://cert.efset.org/es/tEc62u',
    },
  },
};

export function getResumeContent(language: Language): ResumeData {
  return resumeContent[language];
}
