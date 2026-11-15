import { selectedCases } from '@/data/cases-selected';
import { casesEsA } from '@/data/cases-es-a';
import { casesEsB } from '@/data/cases-es-b';
import type { PortfolioData } from '@/data/portfolio';

export const contentEs: PortfolioData = {
  "meta": {
    "title": "Catriel Bartezaghi | Ingeniero de software · Full Stack",
    "description": "Ingeniero en Informática. Desarrollo de software de principio a fin: análisis, diseño, implementación, validación y evolución. Experiencia en ERP e IA.",
    "locale": "es_AR"
  },
  "languageToggle": {
    "label": "Ver esta página en inglés"
  },
  "nav": {
    "work": "Proyectos",
    "capabilities": "Cómo trabajo",
    "experience": "Experiencia",
    "contact": "Contacto"
  },
  "hero": {
    "name": "Catriel Bartezaghi",
    "eyebrow": "Ingeniero de software",
    "headline": "Full stack. Foco backend.",
    "proofPoints": [
      "ERP para la industria láctea",
      "Desarrollo con IA",
      "PHP · SQL · React"
    ]
  },
  "actions": {
    "emailMe": "Escribime",
    "resume": "CV",
    "viewCase": "Ver proyecto",
    "backToWork": "Volver a proyectos",
    "openExternal": "abre en una pestaña nueva"
  },
  "projectsSection": {
    "eyebrow": "Trabajo seleccionado"
  },
  "casePage": {
    "context": "Contexto",
    "initiatives": "Sistemas e iniciativas",
    "constraints": "Condicionantes",
    "decisions": "Otras decisiones",
    "implementation": "Implementación",
    "stack": "Tecnologías"
  },
  "caseStudies": [selectedCases.es[0], selectedCases.es[2], casesEsA[0], selectedCases.es[1], casesEsB[0]],
  "experience": [
    {
      "year": "Abr 2025 — Presente",
      "role": "Desarrollador Full Stack",
      "company": "Serfe",
      "companyUrl": "https://www.serfe.com/",
      "summary": "Desarrollo y evolución de un ERP de varias aplicaciones para una empresa láctea productora de quesos, como parte del equipo de Serfe.",
      "bullets": [
        "Procesos de producción, trazabilidad por lotes, inventario, ventas y expedición.",
        "Análisis con el cliente, diseño de datos y flujos, planificación y coordinación técnica de entregas.",
        "Pruebas automatizadas y controles de integración para evolucionar un sistema en operación.",
        "Colaboración diaria en inglés con un equipo internacional en un proyecto web B2B."
      ]
    },
    {
      "year": "Ene 2024 — Abr 2025",
      "role": "Desarrollador Full Stack",
      "company": "Cipax",
      "companyUrl": "https://cipax.dev/",
      "summary": "Desarrollo de módulos de punta a punta en cinco plataformas Laravel para gestión financiera, eventos y acompañamiento comunitario.",
      "bullets": [
        "Modelado de datos, reglas de negocio, permisos e interfaces para módulos completos.",
        "Flujos financieros con transacciones y validaciones para mantener operaciones consistentes.",
        "Integración de IA para generar contenido multidioma, con caché, manejo de fallos y revisión humana."
      ]
    }
  ],
  "contact": {
    "email": "catriel.barte@gmail.com",
    "links": {
      "linkedin": "https://linkedin.com/in/catrielbartezaghi/",
      "github": "https://github.com/catrielbartezaghi"
    }
  },
  "footer": {
    "phrase": "Software para procesos de negocio reales.",
    "emailLabel": "Email"
  }
};
