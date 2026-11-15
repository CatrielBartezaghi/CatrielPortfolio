import type { CaseStudy } from '@/data/portfolio';

export const casesEsA: CaseStudy[] = [
  {
    "slug": "financial-workflows",
    "featured": false,
    "diagram": "cipax",
    "category": "Sistemas financieros",
    "employer": "Trabajo profesional · Cipax",
    "title": "Operaciones financieras consistentes.",
    "description": "Desarrollo full stack en Laravel para conectar órdenes, pagos, movimientos y saldos con validaciones y control de acceso.",
    "evidence": [
      "Modelos, servicios, permisos, reportes e interfaces de punta a punta",
      "Circuitos financieros protegidos con transacciones y rollback",
      "Timeline con IA, caché y revisión humana",
      "2FA, automatizaciones y reglas de acceso según cada dominio"
    ],
    "technologies": [
      "PHP",
      "Laravel",
      "PostgreSQL",
      "Eloquent",
      "Blade"
    ],
    "summary": "En Cipax desarrollé módulos financieros que conectan órdenes, pagos, movimientos y saldos. Mi trabajo abarcó el modelo de datos, las reglas de negocio, los permisos y las interfaces, con transacciones para evitar que una operación quedara registrada a medias.",
    "context": "Las plataformas compartían una base tecnológica similar, pero resolvían dominios diferentes: circuitos económico-contables, administración de grants, operación de eventos, acompañamiento comunitario y gestión multi-organización. Durante mi etapa en la empresa, mi aporte abarcó modelos, migraciones, servicios, controladores, permisos, reportes e interfaces.",
    "problem": "Una aprobación o cancelación podía afectar varias entidades. El sistema necesitaba actualizar órdenes, movimientos, saldos y retenciones de manera coordinada, y restringir cada acción según los permisos y el estado de la operación.",
    "role": "Desarrollo full stack de módulos financieros: modelos y migraciones, lógica de negocio, transacciones, permisos, reportes e interfaces. Trabajé dentro del equipo de Cipax.",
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
      "Flujos de órdenes, cobros, pagos y cancelaciones implementados con sus validaciones.",
      "Actualizaciones de datos agrupadas en transacciones para evitar estados parciales.",
      "Acciones restringidas en backend según permisos y estado de negocio."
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
    ],
    "status": "Módulos implementados · Trabajo en equipo"
  }
];
