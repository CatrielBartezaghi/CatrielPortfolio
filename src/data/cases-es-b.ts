import type { CaseStudy } from '@/data/portfolio';

export const casesEsB: CaseStudy[] = [
  {
    "slug": "tallynorth",
    "featured": false,
    "diagram": "tallynorth",
    "category": "Producto personal full stack",
    "employer": "Aplicación funcional · Beta",
    "title": "TallyNorth: anticipar el flujo de caja.",
    "description": "Plataforma full stack que integra cuentas, inversiones y consumos con tarjeta para consolidar el patrimonio y proyectar el flujo de caja mensual.",
    "evidence": [
      "Motor de vencimientos por cierre de tarjeta y proyección de flujo mensual",
      "Consolidación multimoneda con cotizaciones directas, inversas y cruzadas",
      "Aislamiento multiusuario a nivel de consulta y cookies de sesión seguras",
      "Importación masiva de consumos y conciliación automática desde CSV"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL"
    ],
    "summary": "TallyNorth es una plataforma de finanzas personales que conecta el registro cotidiano con la planificación futura. Centraliza cuentas, presupuestos, metas, tarjetas e inversiones, y proyecta cuotas, consumos recurrentes y patrimonio consolidado en ARS o USD.",
    "context": "El control financiero personal cotidiano suele limitarse al registro de gastos pasados. Sin embargo, para tomar decisiones reales, el usuario necesita ver su liquidez futura consolidada y planificar consumos a plazo antes de que impacten en sus cuentas.",
    "problem": "El desafío técnico era representar de forma íntegra las compras con tarjeta según su fecha de cierre y vencimiento, proyectar flujos futuros calculando recurrencias bajo demanda y consolidar activos financieros en distintas monedas sin cotizaciones directas.",
    "role": "Diseñé y desarrollé la aplicación de extremo a extremo: desde el diseño del esquema relacional y las reglas del dominio financiero en el backend, hasta la construcción del cliente de API y las vistas analíticas en la interfaz.",
    "constraints": [
      "Modelar la lógica de tarjetas de crédito con fechas de cierre y vencimiento sin generar inconsistencias de fechas",
      "Garantizar el aislamiento estricto de registros entre usuarios en todos los endpoints",
      "Procesar importaciones masivas de consumos asegurando validaciones y consistencia de datos"
    ],
    "decisions": [
      "Modelar cada compra con tarjeta y sus cuotas como entidades independientes para registrar individualmente sus vencimientos y pagos, mientras que las recurrencias futuras se calculan bajo demanda",
      "Separar las reglas de conversión de divisas, proyecciones de flujo e importaciones del framework web, facilitando su mantenimiento y testing independiente",
      "Implementar el aislamiento de datos multiusuario en el backend para que cada petición opere únicamente sobre los registros del usuario autenticado"
    ],
    "implementation": [
      "Estructuré la API REST en FastAPI definiendo schemas Pydantic diferenciados para la entrada y salida de datos",
      "Construí la interfaz web interactiva con Next.js, React y TypeScript, administrando el estado y optimizando las peticiones de datos al servidor",
      "Integré Recharts para el dashboard interactivo y Yahoo Finance para la sincronización programada de cotizaciones"
    ],
    "quality": [
      "Asegurar la integridad transaccional de la base de datos para registrar movimientos, tarjetas y presupuestos de forma atómica y evitar estados parciales huérfanos",
      "Proteger el token de sesión mediante el uso de cookies firmadas HttpOnly con políticas Secure y SameSite frente a accesos no autorizados",
      "Migraciones de esquema versionadas con Alembic y ambiente contenerizado reproducible mediante Docker Compose"
    ],
    "results": [
      "Aplicación beta completamente funcional desplegada en producción y repositorio de código público accesible",
      "Dashboard bilingüe integrado que muestra proyecciones mensuales de cashflow, avance de metas y rendimiento de inversiones",
      "Carga de consumos individual, masiva desde archivos CSV y planificación automatizada de vencimientos operativa"
    ],
    "tradeoffs": [
      "La carga masiva requiere archivos CSV estructurados; la flexibilidad de procesar resúmenes libres queda supeditada a un posterior módulo de IA con revisión humana",
      "El cálculo bajo demanda de recurrencias futuras ahorra almacenamiento y mantenimiento, pero demanda mayor procesamiento en lecturas grandes",
      "Se priorizó la consistencia transaccional y el aislamiento de datos sobre la velocidad de desarrollo de nuevas vistas de análisis"
    ],
    "links": [
      {
        "label": "Abrir aplicación",
        "href": "https://tally-north.vercel.app/",
        "kind": "external"
      },
      {
        "label": "Ver repositorio",
        "href": "https://github.com/CatrielBartezaghi/TallyNorth",
        "kind": "external"
      }
    ],
    "status": "Producto personal · Beta"
  }
];
