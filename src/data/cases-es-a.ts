import type { CaseStudy } from '@/data/portfolio';

export const casesEsA: CaseStudy[] = [
  {
    "slug": "financial-workflows",
    "featured": false,
    "diagram": "cipax",
    "category": "Plataformas de gestión",
    "employer": "Trabajo profesional · Cipax",
    "title": "Reglas de negocio en plataformas Laravel.",
    "description": "Desarrollé módulos completos para plataformas de gestión: operaciones financieras, permisos e integraciones con IA. Consistencia de datos y revisión humana del contenido generado.",
    "evidence": [
      "Modelos, servicios, permisos, reportes e interfaces de punta a punta",
      "Circuitos financieros protegidos con transacciones y rollback",
      "Timeline con IA, caché y revisión humana",
      "2FA, automatizaciones y reglas de acceso según cada dominio"
    ],
    "technologies": [
      "Laravel",
      "MySQL / PostgreSQL",
      "Blade / Livewire",
      "OpenAI API"
    ],
    "summary": "En Cipax trabajé de punta a punta en cinco plataformas Laravel. Dos ejemplos muestran el núcleo de mi aporte: operaciones financieras que afectan varias entidades y un timeline que genera descripciones con IA manteniendo la edición humana.",
    "context": "Las plataformas compartían una base tecnológica similar, pero resolvían dominios diferentes: circuitos económico-contables, administración de grants, operación de eventos, acompañamiento comunitario y gestión multi-organización. Durante mi etapa en la empresa, mi aporte abarcó modelos, migraciones, servicios, controladores, permisos, reportes e interfaces.",
    "problem": "Cada producto tenía reglas que iban más allá de un CRUD: acciones que afectaban varias entidades, información condicionada por permisos, automatizaciones, reportes y casos borde. El desafío era implementar módulos completos sin perder consistencia ni mezclar las particularidades de cada dominio.",
    "role": "Implementé funcionalidades full stack de punta a punta: modelado relacional, lógica de negocio, integraciones, control de acceso, vistas administrativas y públicas, reportes, correos y correcciones posteriores a pruebas funcionales. Mi contribución varió por plataforma y se detalla a continuación.",
    "initiatives": [
      {
        "name": "Gestión financiera",
        "domain": "Gestión financiera institucional",
        "description": "Implementé piezas centrales de un circuito bancario donde órdenes, movimientos, saldos, arqueos y retenciones debían evolucionar de forma coordinada.",
        "contributions": [
          "Generación de órdenes de pago, movimientos, aprobaciones, cobros, cancelaciones y arqueos",
          "Operaciones sobre órdenes, movimientos, saldos y retenciones ejecutadas de forma atómica para evitar estados parciales"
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
        "name": "Acompañamiento comunitario",
        "domain": "Acompañamiento comunitario e IA",
        "description": "Diseñé un timeline que reúne actividades, tareas y notas de distintas iniciativas y genera descripciones contextualizadas en el idioma del destinatario.",
        "contributions": [
          "Arquitectura con Strategy, Factory, contratos y servicios separados por iniciativa",
          "OpenAI, caché persistente, filtros, permisos, regeneración selectiva y edición humana"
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
      "Evolucionar productos existentes y distintas generaciones de Laravel",
      "Restringir datos y acciones según organización, permiso y estado de negocio"
    ],
    "decisions": [
      "Traté las transiciones financieras como acciones de negocio explícitas. Cuando una operación modificaba órdenes, movimientos, saldos y retenciones, utilicé transacciones para evitar estados parciales.",
      "Separé las variantes del timeline con contratos y servicios por iniciativa. La integración con OpenAI incorpora contexto, caché persistente, regeneración selectiva y edición humana antes de dar el contenido por definitivo.",
      "Apliqué restricciones de organización, permiso y estado en backend, además de controlar las acciones disponibles en la interfaz."
    ],
    "implementation": [
      "Trabajé desde migraciones y relaciones Eloquent hasta controladores, servicios y vistas",
      "Implementé flujos financieros, reportes, exportaciones, automatizaciones y correos transaccionales",
      "Integré OpenAI con contexto, caché, manejo de errores y control humano del contenido"
    ],
    "quality": [
      "Transacciones de base de datos para preservar consistencia en operaciones financieras multientidad",
      "Validaciones y restricciones de backend por estado, permiso y relaciones existentes",
      "Manejo de respuestas inválidas, valores nulos, caché, fechas, archivos e interfaces responsive"
    ],
    "results": [
      "Módulos completos implementados en cinco plataformas Laravel",
      "Circuitos financieros conectados con estados y resguardos transaccionales",
      "Evidencia de trabajo full stack en dominios, integraciones e interfaces diferentes"
    ],
    "tradeoffs": [
      "Compartir Laravel entre productos aceleró el trabajo, pero cada dominio mantuvo modelos, permisos y reglas propios",
      "En las operaciones financieras prioricé consistencia transaccional y validaciones explícitas, aun cuando implicara flujos más controlados",
      "Mantener revisión humana sobre los resultados de IA agregó un paso operativo, a cambio de mayor control sobre la información persistida"
    ],
    "links": [
      {
        "label": "Sitio de Cipax",
        "href": "https://cipax.dev/",
        "kind": "external"
      }
    ],
    "decisionTitles": [
      "Una operación, un resultado consistente.",
      "IA con contexto y edición humana.",
      "Permisos más allá de la interfaz."
    ]
  }
];
