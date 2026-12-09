import { SolutionItem, WorkflowItem } from "@/types";

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: "erp",
    name: "Sunnix ERP",
    slug: "sunnix-erp",
    description: "Gestión integral de compras, stock, ventas y tesorería.",
    icon: "Layers",
    isPopular: true,
  },
  {
    id: "crm",
    name: "Sunnix CRM",
    slug: "sunnix-crm",
    description: "Gestión comercial, seguimiento de leads y fidelización.",
    icon: "Users",
  },
  {
    id: "rrhh",
    name: "Sunnix RRHH",
    slug: "sunnix-rrhh",
    description: "Nómina digital, legajos, licencias y control de asistencia.",
    icon: "UserCheck",
  },
  {
    id: "account",
    name: "Sunnix ACCOUNT",
    slug: "sunnix-account",
    description: "Contabilidad automatizada, balances y libros fiscales.",
    icon: "Calculator",
  },
  {
    id: "web",
    name: "Sunnix WEB",
    slug: "sunnix-web",
    description: "Portales B2B y tiendas online conectadas al stock central.",
    icon: "Globe",
  },
  {
    id: "efact",
    name: "Sunnix eFACT",
    slug: "sunnix-efact",
    description: "Facturación electrónica con validación ARCA / AFIP.",
    icon: "Receipt",
    badge: "AFIP / ARCA",
  },
  {
    id: "ai",
    name: "Sunnix AI",
    slug: "sunnix-ai",
    description: "Automatización inteligente, asistentes e insights predictivos.",
    icon: "Sparkles",
    badge: "Nuevo",
  },
  {
    id: "meli",
    name: "Sunnix MELI",
    slug: "sunnix-meli",
    description: "Sincronización bidireccional y stock con Mercado Libre.",
    icon: "ShoppingBag",
  },
  {
    id: "bi",
    name: "Sunnix BI",
    slug: "sunnix-bi",
    description: "Dashboards ejecutivos, métricas clave y analítica en vivo.",
    icon: "BarChart3",
  },
];

export const WORKFLOWS_LIST: WorkflowItem[] = [
  {
    title: "Operaciones Conectadas",
    description: "Vinculá compras, inventario, depósitos y despachos en tiempo real.",
    href: "/#como-trabajamos",
  },
  {
    title: "Procesos Financieros",
    description: "Conciliación bancaria automatizada, flujo de fondos y cobranzas ágiles.",
    href: "/#como-trabajamos",
  },
  {
    title: "Ventas Multicanal",
    description: "Unificá sucursales físicas, e-commerce y Mercado Libre en un solo lugar.",
    href: "/#como-trabajamos",
  },
];
