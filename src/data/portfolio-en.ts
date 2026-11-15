import { selectedCases } from '@/data/cases-selected';
import { casesEnA } from '@/data/cases-en-a';
import { casesEnB } from '@/data/cases-en-b';
import type { PortfolioData } from '@/data/portfolio';

export const contentEn: PortfolioData = {
  "meta": {
    "title": "Catriel Bartezaghi | Software Engineer · Dairy ERP & AI",
    "description": "Software engineer with dairy industry ERP experience: production, batch traceability, inventory and sales. Full stack development with PHP, React and AI agents.",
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
    "eyebrow": "Software Engineer · Full stack / Backend",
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
      "summary": "Developing the ERP and connected systems for Cassini y Cesaratto, a dairy and cheese manufacturer, as part of the Serfe team.",
      "bullets": [
        "Production workflows, batch traceability, inventory, sales and dispatch.",
        "Planning and technical coordination across workstreams.",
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
        "Business rules, permissions and integrations.",
        "Financial workflows and AI-assisted content generation with human review."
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
