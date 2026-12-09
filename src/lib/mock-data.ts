export interface ProductModule {
  id: string;
  name: string;
  features: string[];
}

export interface ImplementationStep {
  step: string;
  name: string;
  description?: string;
}

export interface ProductData {
  slug: string;
  title: string;
  hero: {
    badge: string;
    headline: string;
    description: string;
    mockup_image: string;
  };
  value_props: {
    title: string;
    checklist: string[];
  };
  comparison: {
    chaos_title: string;
    chaos_items: string[];
    sunnix_title: string;
    sunnix_items: string[];
  };
  modules: ProductModule[];
  implementation_steps: ImplementationStep[];
  integrations: string[];
  action_flow: {
    stage1: { title: string; subtitle: string; description: string };
    stage2: { title: string; subtitle: string; description: string };
    stage3: { title: string; subtitle: string; description: string };
  };
}

export const MOCK_PRODUCTS: Record<string, ProductData> = {
  "sunnix-erp": {
    slug: "sunnix-erp",
    title: "Sunnix ERP",
    hero: {
      badge: "Ecosistema Sunnix ERP",
      headline: "Gestión integral de operaciones para tu empresa",
      description:
        "Centralizá compras, proveedores, ventas, almacenes multidepósito, tesorería y cobranzas en una arquitectura robusta, trazable y conectada en tiempo real.",
      mockup_image: "/images/mockups/dashboard_isometric.jpg",
    },
    value_props: {
      title: "Toda la información operativa de tu empresa, en un solo lugar",
      checklist: [
        "Información centralizada y sin islas de datos desconectadas",
        "Procesos comerciales y logísticos 100% integrados",
        "Trazabilidad punta a punta de lotes, costos y comprobantes",
        "Cumplimiento impositivo con integración directa ARCA / AFIP",
      ],
    },
    comparison: {
      chaos_title: "El desorden operativo habitual",
      chaos_items: [
        "Hojas de cálculo aisladas que nadie sabe cuál es la versión final",
        "Falta de visibilidad del stock real entre depósitos y sucursales",
        "Doble carga de facturas y notas de crédito con errores manuales",
        "Cierres mensuales lentos de hasta 15 días para conciliar números",
      ],
      sunnix_title: "Con Sunnix ERP centralizado",
      sunnix_items: [
        "Base de datos única en la nube con acceso según perfiles y permisos",
        "Stock en tiempo real actualizado con cada remito y venta confirmada",
        "Emisión de comprobantes y validación fiscal automática con un clic",
        "Cierres contables automáticos en menos de 48 horas con trazabilidad",
      ],
    },
    modules: [
      {
        id: "01",
        name: "Administración & Compras",
        features: [
          "Gestión de clientes y proveedores",
          "Cuentas corrientes en múltiples monedas",
          "Órdenes de compra y comparativa de cotizaciones",
          "Imputación de gastos por centro de costos",
        ],
      },
      {
        id: "02",
        name: "Ventas & Facturación",
        features: [
          "Facturas electrónicas A, B, C y M con CAE oficial",
          "Notas de crédito, débito y remitos electrónicos",
          "Listas de precios flexibles por cliente o canal",
          "Presupuestos y conversión automática a pedidos",
        ],
      },
      {
        id: "03",
        name: "Tesorería & Bancos",
        features: [
          "Gestión de cajas físicas y fondos fijos",
          "Cobranzas por transferencias, e-checks y tarjetas",
          "Conciliación bancaria automática por extracto",
          "Proyección de flujo de fondos diario y semanal",
        ],
      },
      {
        id: "04",
        name: "Stock, Depósitos & Reportes",
        features: [
          "Gestión de inventario multidepósito en tiempo real",
          "Trazabilidad de números de serie, lotes y vencimientos",
          "Puntos de reorden y alertas de reposición",
          "Dashboard ejecutivo con exportación a Excel y PDF",
        ],
      },
    ],
    implementation_steps: [
      {
        step: "01",
        name: "Relevamiento de Circuitos",
        description:
          "Mapeamos los procesos actuales, puntos de dolor y reglas de negocio específicas de tu organización.",
      },
      {
        step: "02",
        name: "Configuración & Parametrización",
        description:
          "Cargamos maestros de artículos, clientes, proveedores y configuramos los permisos por usuario.",
      },
      {
        step: "03",
        name: "Migración & Puesta en Marcha",
        description:
          "Migramos saldos iniciales y realizamos pruebas en paralelo para garantizar cero interrupciones.",
      },
      {
        step: "04",
        name: "Capacitación & Acompañamiento",
        description:
          "Entrenamos a los operadores por rol y brindamos soporte presencial o virtual dedicado.",
      },
    ],
    integrations: [
      "Bancos Nacionales e Internacionales",
      "Facturación Electrónica ARCA / AFIP",
      "APIs REST para sistemas externos",
      "Exportación e Importación Excel",
      "WhatsApp Business API",
      "Mercado Libre & Marketplaces",
    ],
    action_flow: {
      stage1: {
        title: "01. Entrada de Operación",
        subtitle: "Inicio",
        description:
          "El cliente genera un pedido vía portal B2B o el vendedor carga la cotización en el sistema.",
      },
      stage2: {
        title: "02. Validación & Despacho",
        subtitle: "Proceso",
        description:
          "Se reserva el stock en el depósito asignado, se valida el crédito comercial y se genera el remito.",
      },
      stage3: {
        title: "03. Facturación & Cobranza",
        subtitle: "Resultado",
        description:
          "El sistema emite la factura con CAE en ARCA, actualiza la cuenta corriente y concilia el pago.",
      },
    },
  },
  "sunnix-crm": {
    slug: "sunnix-crm",
    title: "Sunnix CRM",
    hero: {
      badge: "Ecosistema Sunnix CRM",
      headline: "Acelerá tu ciclo comercial y fidelizá clientes",
      description:
        "Visibilidad 360° de prospectos, cotizaciones, embudos de conversión y automatización de seguimiento para equipos de ventas de alto rendimiento.",
      mockup_image: "/images/mockups/dashboard_isometric.jpg",
    },
    value_props: {
      title: "Control total de tu pipeline de ventas",
      checklist: [
        "Funnels de venta visuales personalizables",
        "Seguimiento automático de cotizaciones pendientes",
        "Historial completo de interacciones y llamadas",
        "Integración nativa con facturación y ERP",
      ],
    },
    comparison: {
      chaos_title: "Gestión comercial dispersa",
      chaos_items: [
        "Leads perdidos en bandejas de entrada personales",
        "Cotizaciones sin seguimiento que se enfrían",
        "Desconocimiento del motivo real de pérdida de ventas",
        "Vendedores compitiendo sin reglas claras de asignación",
      ],
      sunnix_title: "Con Sunnix CRM",
      sunnix_items: [
        "Asignación automática de prospectos por zona o especialidad",
        "Alertas y recordatorios automáticos de seguimiento",
        "Métricas de conversión y ticket promedio en tiempo real",
        "Cotizaciones profesionales enviadas en PDF con un clic",
      ],
    },
    modules: [
      {
        id: "01",
        name: "Gestión de Leads",
        features: [
          "Captura automática desde formularios web",
          "Calificación y scoring de prospectos",
          "Distribución automática a vendedores",
          "Historial cronológico de contactos",
        ],
      },
      {
        id: "02",
        name: "Pipeline Comercial",
        features: [
          "Tableros Kanban por línea de producto",
          "Probabilidades de cierre por etapa",
          "Previsión de ingresos comerciales",
          "Alertas de estancamiento de oportunidades",
        ],
      },
      {
        id: "03",
        name: "Cotizaciones & Catálogo",
        features: [
          "Generación instantánea de presupuestos",
          "Precios y stock sincronizados con el ERP",
          "Seguimiento de apertura de propuestas",
          "Aprobación de descuentos con workflow",
        ],
      },
      {
        id: "04",
        name: "Analítica Comercial",
        features: [
          "Rendimiento individual por ejecutivo",
          "Motivos de pérdida de operaciones",
          "Tiempo promedio de ciclo de venta",
          "Reportes ejecutivos automáticos",
        ],
      },
    ],
    implementation_steps: [
      { step: "01", name: "Definición de Etapas del Funnel" },
      { step: "02", name: "Importación de Base de Clientes" },
      { step: "03", name: "Configuración de Reglas & Alertas" },
      { step: "04", name: "Capacitación del Equipo de Ventas" },
    ],
    integrations: [
      "WhatsApp Business",
      "Gmail / Google Workspace",
      "Microsoft Outlook",
      "Sunnix ERP",
      "Google Ads & Meta Leads",
    ],
    action_flow: {
      stage1: {
        title: "01. Captura de Lead",
        subtitle: "Inicio",
        description: "El prospecto consulta por la web o WhatsApp y se registra automáticamente.",
      },
      stage2: {
        title: "02. Cotización y Negociación",
        subtitle: "Proceso",
        description: "El ejecutivo asignado envía la propuesta técnica y recibe alertas de apertura.",
      },
      stage3: {
        title: "03. Cierre y Alta de Cliente",
        subtitle: "Resultado",
        description: "Al ganar la oportunidad, se crea el cliente y la orden de venta en el ERP sin reingresar datos.",
      },
    },
  },
  "sunnix-efact": {
    slug: "sunnix-efact",
    title: "Sunnix eFACT",
    hero: {
      badge: "Homologación Oficial ARCA / AFIP",
      headline: "Facturación electrónica masiva, ágil y sin demoras",
      description:
        "Emisión directa de comprobantes fiscales con CAE instantáneo ante ARCA, remitos electrónicos, notas de crédito y libro de IVA digital.",
      mockup_image: "/images/mockups/dashboard_isometric.jpg",
    },
    value_props: {
      title: "Tranquilidad fiscal y velocidad operativa",
      checklist: [
        "Homologación oficial ante ARCA / AFIP",
        "Respuesta de CAE en milisegundos con alta disponibilidad",
        "Generación automática de PDFs con QR fiscal oficial",
        "Libro de IVA ventas digital exportable sin errores",
      ],
    },
    comparison: {
      chaos_title: "Facturación manual en la web de AFIP",
      chaos_items: [
        "Carga manual comprobante por comprobante",
        "Servidores caídos y pérdida de comprobantes",
        "Falta de conexión con el inventario y tesorería",
        "Errores de tipeo en CUITs y montos",
      ],
      sunnix_title: "Con Sunnix eFACT automatizado",
      sunnix_items: [
        "Facturación masiva de cientos de pedidos en un clic",
        "Reintentos automáticos si el web service oficial responde lento",
        "Actualización simultánea de cuentas corrientes y stock",
        "Validación en línea del CUIT y condición fiscal del receptor",
      ],
    },
    modules: [
      {
        id: "01",
        name: "Emisión de Comprobantes",
        features: [
          "Facturas A, B, C, M y E de exportación",
          "Notas de crédito y débito vinculadas",
          "Facturas de crédito electrónica MiPyME",
          "Remitos electrónicos cárnicos, granarios y generales",
        ],
      },
      {
        id: "02",
        name: "Validaciones Fiscales",
        features: [
          "Consulta automática de padrón ARCA en tiempo real",
          "Validación de CUIT, razón social y domicilio",
          "Cálculo automático de retenciones y percepciones",
          "Control de topes para consumidores finales",
        ],
      },
      {
        id: "03",
        name: "Distribución & Envío",
        features: [
          "Generación de PDF con código QR normativo",
          "Envío automático por correo al cliente",
          "Portal de descarga para clientes",
          "Plantillas personalizadas con logo de tu empresa",
        ],
      },
      {
        id: "04",
        name: "Libros Fiscales & Auditoría",
        features: [
          "Libro de IVA Ventas digital listo para importar",
          "Régimen de información de compras y ventas",
          "Trazabilidad de fecha y hora de autorización",
          "Exportación a aplicativos de contabilidad",
        ],
      },
    ],
    implementation_steps: [
      { step: "01", name: "Vinculación de Certificado Digital ARCA" },
      { step: "02", name: "Asignación de Puntos de Venta" },
      { step: "03", name: "Pruebas en Servidor de Homologación" },
      { step: "04", name: "Puesta en Producción" },
    ],
    integrations: [
      "ARCA / AFIP Web Services",
      "Sistemas ERP existentes",
      "Tiendas E-commerce",
      "Aplicativos Contables",
      "WhatsApp para envío de facturas",
    ],
    action_flow: {
      stage1: {
        title: "01. Orden de Facturación",
        subtitle: "Inicio",
        description: "Se confirma una venta desde el mostrador, e-commerce o lote de pedidos.",
      },
      stage2: {
        title: "02. Comunicación con ARCA",
        subtitle: "Proceso",
        description: "Sunnix eFACT envía los datos al web service fiscal y obtiene el CAE y vencimiento en milisegundos.",
      },
      stage3: {
        title: "03. Comprobante Emitido",
        subtitle: "Resultado",
        description: "Se genera el comprobante con QR, se envía al cliente por email y se registra en el Libro de IVA.",
      },
    },
  },
};

// Fallback helper to return template data for any slug
export function getProductData(slug: string): ProductData {
  if (MOCK_PRODUCTS[slug]) {
    return MOCK_PRODUCTS[slug];
  }

  // Generic fallback with appropriate naming
  const readableName = slug
    .replace("sunnix-", "")
    .toUpperCase();

  return {
    slug,
    title: `Sunnix ${readableName}`,
    hero: {
      badge: `Ecosistema Sunnix ${readableName}`,
      headline: `Optimización integral de procesos con Sunnix ${readableName}`,
      description:
        `Conectá las operaciones de tu empresa con tecnología moderna, trazable y diseñada para la escala. Módulos integrables y soporte local experto.`,
      mockup_image: "/images/mockups/dashboard_isometric.jpg",
    },
    value_props: {
      title: `Toda la información de Sunnix ${readableName} en un solo lugar`,
      checklist: [
        "Control operativo en tiempo real",
        "Procesos ágiles sin burocracia manual",
        "Integración nativa con el resto del ecosistema Sunnix",
        "Soporte especializado y actualizaciones normativas",
      ],
    },
    comparison: {
      chaos_title: "Gestión tradicional sin Sunnix",
      chaos_items: [
        "Procesos desconectados y dispersos en planillas",
        "Demoras en la toma de decisiones por falta de datos",
        "Errores operativos que generan sobrecostos",
        "Pérdida de trazabilidad en los circuitos diarios",
      ],
      sunnix_title: `Con Sunnix ${readableName}`,
      sunnix_items: [
        "Datos centralizados y actualizados al instante",
        "Informes ejecutivos confiables en cualquier momento",
        "Operación estandarizada y fluida en todo el equipo",
        "Escalabilidad garantizada para el crecimiento de tu empresa",
      ],
    },
    modules: [
      {
        id: "01",
        name: "Gestión Principal",
        features: ["Configuración inicial", "Gestión de entidades", "Permisos de usuario"],
      },
      {
        id: "02",
        name: "Operaciones & Circuitos",
        features: ["Flujos de trabajo ágiles", "Validaciones automáticas", "Historial"],
      },
      {
        id: "03",
        name: "Integraciones",
        features: ["Conexión con APIs", "Exportación a Excel", "Sincronización periódica"],
      },
      {
        id: "04",
        name: "Reportes & Analítica",
        features: ["Tableros en vivo", "Indicadores clave", "Descarga de balances"],
      },
    ],
    implementation_steps: [
      { step: "01", name: "Relevamiento de Circuitos" },
      { step: "02", name: "Configuración & Parametrización" },
      { step: "03", name: "Pruebas & Migración" },
      { step: "04", name: "Capacitación & Puesta en Marcha" },
    ],
    integrations: ["Bancos", "ARCA / AFIP", "APIs REST", "Excel", "WhatsApp"],
    action_flow: {
      stage1: {
        title: "01. Ingreso de Datos",
        subtitle: "Inicio",
        description: "Los usuarios registran la operación o se importa automáticamente desde fuentes conectadas.",
      },
      stage2: {
        title: "02. Procesamiento & Reglas",
        subtitle: "Proceso",
        description: "El motor valida políticas, actualiza registros y dispara notificaciones correspondientes.",
      },
      stage3: {
        title: "03. Impacto Operativo",
        subtitle: "Resultado",
        description: "La información impacta en balances, tableros y cuentas sin necesidad de intervención manual.",
      },
    },
  };
}
