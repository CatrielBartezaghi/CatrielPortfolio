import { selectedCases } from '@/data/cases-selected';
import { casesEnA } from '@/data/cases-en-a';
import { casesEnB } from '@/data/cases-en-b';
import type { PortfolioData } from '@/data/portfolio';

export const contentEn: PortfolioData = {
  "meta": {
    "title": "Catriel Bartezaghi | Software Engineer · Full Stack",
    "description": "Software engineer working across the full development process: analysis, design, implementation, validation and evolution. Experience with ERP and AI.",
    "locale": "en_US"
  },
  "languageToggle": {
    "label": "View this page in Spanish"
  },
  "nav": {
    "work": "Projects",
    "capabilities": "How I work",
    "experience": "Experience",
    "contact": "Contact"
  },
  "hero": {
    "name": "Catriel Bartezaghi",
    "eyebrow": "Software Engineer",
    "headline": "Full stack. Backend focus.",
    "proofPoints": [
      "Dairy industry ERP",
      "AI-assisted development",
      "PHP · SQL · React"
    ]
  },
  "actions": {
    "emailMe": "Email me",
    "resume": "Resume",
    "viewCase": "View project",
    "backToWork": "Back to projects",
    "openExternal": "opens in a new tab"
  },
  "projectsSection": {
    "eyebrow": "Selected work"
  },
  "casePage": {
    "context": "Context",
    "initiatives": "Systems and initiatives",
    "constraints": "Constraints",
    "decisions": "Other decisions",
    "implementation": "Implementation",
    "stack": "Technologies"
  },
  "caseStudies": [selectedCases.en[0], selectedCases.en[2], casesEnA[0], selectedCases.en[1], casesEnB[0]],
  "experience": [
    {
      "year": "Apr 2025 — Present",
      "role": "Full Stack Developer",
      "company": "Serfe",
      "companyUrl": "https://www.serfe.com/",
      "summary": "Developing and evolving a multi-application ERP for a dairy and cheese manufacturer as part of the Serfe team.",
      "bullets": [
        "Production workflows, batch traceability, inventory, sales and dispatch.",
        "Client analysis, data and workflow design, delivery planning and technical coordination.",
        "Automated tests and integration checks to evolve a system that is already in operation.",
        "Daily collaboration in English with an international team on a B2B web project."
      ]
    },
    {
      "year": "Jan 2024 — Apr 2025",
      "role": "Full Stack Developer",
      "company": "Cipax",
      "companyUrl": "https://cipax.dev/",
      "summary": "End-to-end module development across five Laravel platforms for finance, events and community support.",
      "bullets": [
        "Data modeling, business rules, permissions and interfaces for complete modules.",
        "Financial workflows with transactions and validations to maintain consistent operations.",
        "AI integration for multilingual content, with caching, failure handling and human review."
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
    "phrase": "Software for real business processes.",
    "emailLabel": "Email"
  }
};
