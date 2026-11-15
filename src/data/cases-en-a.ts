import type { CaseStudy } from '@/data/portfolio';

export const casesEnA: CaseStudy[] = [
  {
    "slug": "financial-workflows",
    "featured": false,
    "category": "Financial systems",
    "employer": "Professional work · Cipax",
    "title": "Consistent financial operations.",
    "description": "Full-stack Laravel development connecting orders, payments, movements and balances with validation and access controls.",
    "evidence": [
      "End-to-end models, services, permissions, reports, and interfaces",
      "Financial workflows protected by transactions and rollback",
      "AI timeline with caching and human review",
      "Two-factor authentication, automations, and domain-specific access rules"
    ],
    "technologies": [
      "PHP",
      "Laravel",
      "PostgreSQL",
      "Eloquent",
      "Blade"
    ],
    "diagram": "cipax",
    "summary": "At Cipax I built financial modules connecting orders, payments, movements and balances. My work covered data models, business rules, permissions and interfaces, with transactions to prevent partially recorded operations.",
    "context": "The platforms shared a similar technical foundation while serving different domains: financial and accounting workflows, grant administration, event operations, community support, and multi-organization management. During my time at the company, my contribution covered models, migrations, services, controllers, permissions, reports, and interfaces.",
    "problem": "An approval or cancellation could affect several entities. The system needed to update orders, movements, balances and withholdings together, restricting each action by permission and transaction state.",
    "role": "Full-stack financial module development: models and migrations, business logic, transactions, permissions, reports and interfaces. I worked as part of the Cipax team.",
    "initiatives": [
      {
        "name": "Financial management",
        "domain": "Institutional financial management",
        "description": "Implemented central parts of a banking workflow where orders, movements, balances, reconciliations, and withholdings had to evolve in sync.",
        "contributions": [
          "Payment-order generation, account movements, approvals, collections, cancellations, and reconciliations",
          "Atomic updates across orders, movements, balances, and withholdings to prevent partial financial states"
        ],
        "technologies": [
          "Laravel 8",
          "PostgreSQL",
          "Eloquent",
          "Blade",
          "Spatie Permission"
        ]
      },
      {
        "name": "Community support",
        "domain": "Community support and AI",
        "description": "Designed a timeline combining activities, tasks, and notes from different initiatives and generating contextual descriptions in the recipient's language.",
        "contributions": [
          "Strategy, Factory, contracts, and services separated by initiative",
          "OpenAI, persistent caching, filters, permissions, selective regeneration, and human editing"
        ],
        "technologies": [
          "Laravel 8",
          "MySQL",
          "OpenAI API",
          "Guzzle",
          "Blade"
        ]
      }
    ],
    "constraints": [
      "Evolve existing products across different Laravel generations",
      "Restrict data and actions by organization, permission, and business state"
    ],
    "decisions": [
      "Treated financial transitions as explicit business actions. Operations affecting orders, movements, balances and withholdings use transactions to prevent partial states.",
      "Separated timeline variants through contracts and per-initiative services. The OpenAI integration includes context, persistent caching, selective regeneration and human editing before treating content as final.",
      "Applied organization, permission and state restrictions in the backend as well as controlling the actions available in the interface."
    ],
    "implementation": [
      "Worked from migrations and Eloquent relationships through controllers, services, and views",
      "Implemented financial workflows, reports, exports, automation, and transactional email",
      "Integrated OpenAI with context, caching, error handling, and human control over generated content"
    ],
    "quality": [
      "Database transactions that preserve consistency across multi-entity financial operations",
      "Backend validation and restrictions based on state, permissions, and existing relationships",
      "Handling for invalid responses, null values, caching, dates, files, and responsive interfaces"
    ],
    "results": [
      "Order, collection, payment and cancellation workflows implemented with validation.",
      "Data updates grouped in transactions to prevent partial states.",
      "Backend actions restricted by permissions and business state."
    ],
    "tradeoffs": [
      "A shared Laravel foundation accelerated delivery, while each domain retained its own models, permissions, and rules",
      "For financial operations, I prioritized transactional consistency and explicit validation even when that required more controlled workflows",
      "Keeping human review over AI output added an operational step in exchange for greater control over persisted information"
    ],
    "links": [
      {
        "label": "Cipax website",
        "href": "https://cipax.dev/",
        "kind": "external"
      }
    ],
    "decisionTitles": [
      "One operation, one consistent outcome.",
      "AI with context and human editing.",
      "Permissions beyond the interface."
    ],
    "status": "Modules implemented · Team delivery"
  }
];
