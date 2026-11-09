import type { CaseStudy } from '@/data/portfolio';

export const casesEnB: CaseStudy[] = [
  {
    "slug": "tallynorth",
    "featured": false,
    "category": "Full-stack personal product",
    "employer": "Functional application · Beta",
    "title": "TallyNorth: looking ahead at cash flow.",
    "description": "A full-stack platform integrating accounts, investments, and card transactions to consolidate net worth and project monthly cash flows.",
    "evidence": [
      "Card statement schedule engine and monthly cash flow projection",
      "Multi-currency consolidation with direct, inverse, and cross exchange rates",
      "Multi-tenant query-level isolation and secure HTTP-only cookie sessions",
      "Bulk transaction imports and automatic reconciliation from CSV files"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL"
    ],
    "diagram": "tallynorth",
    "summary": "TallyNorth is a personal finance platform that connects day-to-day tracking with future planning. It centralizes accounts, budgets, goals, cards, and investments, projecting installments, recurring transactions, and consolidated net worth in ARS or USD.",
    "context": "Day-to-day personal finance management is often limited to tracking past expenses. However, to make real decisions, the user needs to view future liquidity and plan financed purchases before they hit their bank accounts.",
    "problem": "The technical challenge was representing credit card purchases based on closing and due dates, projecting cash flow by calculating recurrences on demand, and consolidating assets across different currencies without direct exchange rates.",
    "role": "I designed and built the application end-to-end: from database schema and backend domain rules to the API client and analytics views in the interface.",
    "constraints": [
      "Model credit card billing cycles and due dates without generating invalid dates or timeline gaps",
      "Enforce strict record isolation between users across all API endpoints",
      "Process bulk imports of transactions while enforcing strict validation and consistency"
    ],
    "decisions": [
      "Model each card purchase and its installments as independent entities to individually track their due dates and payments, while future recurrences are calculated on demand",
      "Isolate currency conversion, cash flow projection, and import logic from the web framework, allowing independent maintenance and testing",
      "Implement multi-tenant data isolation at the backend level so that each request operates strictly on the authenticated user's records"
    ],
    "implementation": [
      "Structured the FastAPI REST API with Pydantic schemas separating data input from serialized outputs",
      "Built the interactive web interface with Next.js, React, and TypeScript, managing application state and optimizing data fetching",
      "Integrated Recharts for the interactive dashboard and Yahoo Finance API for scheduled market rate synchronization"
    ],
    "quality": [
      "Ensure database transactional integrity in PostgreSQL to write movements, cards, and budgets atomically and avoid orphaned states",
      "Protect the session token using signed cookies (HttpOnly, Secure, SameSite) against unauthorized access and common web vulnerabilities",
      "Versioned database migrations with Alembic and reproducible containerized environments using Docker Compose"
    ],
    "results": [
      "Fully functional beta application deployed to production with a publicly accessible code repository",
      "Bilingual dashboard integration showing monthly cash flow projections, savings goal progress, and investment returns",
      "Working transaction entry system supporting manual inputs, bulk CSV imports, and automated statement scheduling"
    ],
    "tradeoffs": [
      "Bulk imports depend on structured CSVs; processing raw statements is deferred to an upcoming AI module with human-in-the-loop validation",
      "On-demand recurrence expansion saves database storage but requires more compute power for large date range queries",
      "Prioritized transactional integrity and strict multi-tenant isolation over rapid prototyping of additional dashboard widgets"
    ],
    "links": [
      {
        "label": "Open live app",
        "href": "https://tally-north.vercel.app/",
        "kind": "external"
      },
      {
        "label": "View repository",
        "href": "https://github.com/CatrielBartezaghi/TallyNorth",
        "kind": "external"
      }
    ],
    "status": "Personal product · Beta"
  }
];
