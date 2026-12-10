"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  TrendingUp,
  Receipt,
  Package,
  Users2,
  PieChart,
  Globe,
  Check,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

interface UseCaseTab {
  id: string;
  label: string;
  area: string;
  liveBadge: string;
  title: string;
  subtitle: string;
  features: string[];
  slug: string;
  icon: React.ReactNode;
  renderScene: () => React.ReactNode;
}

const useCaseTabs: UseCaseTab[] = [
  {
    id: "tesoreria",
    label: "Tesorería",
    area: "Administración y Finanzas",
    liveBadge: "Caja conciliada en vivo",
    title: "Control financiero y tesorería en tiempo real",
    subtitle:
      "Unificá cuentas bancarias, cajas, cheques físicos y e-Cheqs para proyectar liquidez sin planillas paralelas.",
    features: [
      "Conciliación bancaria vía API (Banco Santander y más)",
      "Cartera de cheques y alertas de vencimiento",
      "Proyección de flujo de fondos en vivo",
    ],
    slug: "sunnix-erp",
    icon: <TrendingUp className="w-4 h-4 stroke-[1.8]" />,
    renderScene: () => (
      <div className="space-y-3.5">
        {/* Top Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
            <span className="text-[11px] text-slate-400 block mb-1">
              Liquidez disponible
            </span>
            <div className="text-lg sm:text-xl font-medium text-white tabular-nums">
              $ 48.240.000
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 mt-1">
              +14.2% vs. mes anterior
            </span>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
            <span className="text-[11px] text-slate-400 block mb-1">
              Conciliación bancaria
            </span>
            <div className="text-lg sm:text-xl font-medium text-white tabular-nums">
              100% al día
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 sunnix-svg-dot-live" />
              API Santander activa
            </span>
          </div>
        </div>

        {/* Live Cashflow Curve */}
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
            <span>Flujo de fondos proyectado (30 días)</span>
            <span className="text-emerald-400 font-medium">En vivo</span>
          </div>
          <svg viewBox="0 0 380 94" fill="none" className="w-full h-auto" aria-hidden="true">
            <line x1="0" y1="26" x2="380" y2="26" stroke="rgba(255,255,255,0.06)" />
            <line x1="0" y1="54" x2="380" y2="54" stroke="rgba(255,255,255,0.06)" />
            <line x1="0" y1="82" x2="380" y2="82" stroke="rgba(255,255,255,0.1)" />
            <path
              d="M8 74 C60 68, 95 46, 148 52 C200 58, 240 28, 294 32 C332 34, 354 18, 372 14 L372 82 L8 82 Z"
              fill="#10B981"
              fillOpacity="0.14"
            />
            <path
              d="M8 74 C60 68, 95 46, 148 52 C200 58, 240 28, 294 32 C332 34, 354 18, 372 14"
              stroke="#34D399"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="sunnix-chart-line"
            />
            <circle cx="294" cy="32" r="4" fill="#071318" stroke="#34D399" strokeWidth="2" />
            <circle cx="372" cy="14" r="4.5" fill="#10B981" className="sunnix-svg-dot-live" />
          </svg>
        </div>

        {/* Synced Feed Row */}
        <div className="flex items-center justify-between rounded-xl bg-[#1E7B75]/15 border border-[#1E7B75]/30 px-3.5 py-2.5 text-xs">
          <span className="text-slate-200">12 e-Cheqs en cartera · sin rechazos</span>
          <span className="text-emerald-300 font-medium">Verificado</span>
        </div>
      </div>
    ),
  },
  {
    id: "arca",
    label: "Facturación ARCA",
    area: "Cumplimiento Fiscal",
    liveBadge: "CAE aprobado en segundos",
    title: "Facturación electrónica simple y homologada con ARCA",
    subtitle:
      "Emití facturas, notas de crédito y débito con validación automática y envío directo por mail a tus clientes.",
    features: [
      "Conexión nativa con webservices de ARCA / AFIP",
      "Facturas A, B, C, notas de crédito y débito",
      "Resguardo de CAE, QR oficial y envío automático",
    ],
    slug: "sunnix-efact",
    icon: <Receipt className="w-4 h-4 stroke-[1.8]" />,
    renderScene: () => (
      <div className="space-y-3.5">
        {/* Live ARCA Pipeline */}
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
          <div className="flex items-center justify-between text-[11px] mb-3">
            <span className="text-slate-400">Conexión fiscal WSFEv1</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 sunnix-svg-dot-live" />
              ARCA Online
            </span>
          </div>

          <svg viewBox="0 0 380 56" fill="none" className="w-full h-auto" aria-hidden="true">
            <rect x="2" y="10" width="96" height="36" rx="8" fill="#0B1920" stroke="rgba(255,255,255,0.14)" />
            <text x="50" y="32" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="500" fontFamily="system-ui">Sunnix ERP</text>

            <path d="M98 28 H144" stroke="#34D399" strokeWidth="1.8" className="sol-flow-line" />

            <rect x="144" y="10" width="92" height="36" rx="8" fill="#1E7B75" fillOpacity="0.25" stroke="#10B981" strokeOpacity="0.55" />
            <text x="190" y="32" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="600" fontFamily="system-ui">ARCA CAE</text>

            <path d="M236 28 H282" stroke="#34D399" strokeWidth="1.8" className="sol-flow-line" />

            <rect x="282" y="10" width="96" height="36" rx="8" fill="#0B1920" stroke="rgba(255,255,255,0.14)" />
            <text x="330" y="32" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="500" fontFamily="system-ui">PDF + Mail</text>
          </svg>
        </div>

        {/* Live Invoices List */}
        <div className="space-y-2">
          {[
            { code: "FA-0004-001842", client: "Distribuidora Norte SRL", status: "CAE 7428... OK" },
            { code: "FA-0004-001841", client: "Logística Tucumán SA", status: "Enviada ✓" },
            { code: "NC-0004-000219", client: "Servicios Integrales", status: "Autorizada ✓" },
          ].map((inv, idx) => (
            <div
              key={inv.code}
              className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 border text-xs ${
                idx === 0
                  ? "bg-emerald-500/10 border-emerald-400/30"
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="font-mono text-white shrink-0">{inv.code}</span>
                <span className="text-slate-400 truncate hidden sm:inline">
                  {inv.client}
                </span>
              </div>
              <span className="text-emerald-300 font-medium whitespace-nowrap">
                {inv.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "stock",
    label: "Stock y Compras",
    area: "Operaciones y Depósitos",
    liveBadge: "Stock multi-depósito en vivo",
    title: "Control de inventario, compras y trazabilidad sin quiebres",
    subtitle:
      "Seguí ingresos, transferencias entre sucursales y alertas de punto de reposición desde un solo lugar.",
    features: [
      "Stock actualizado por depósito y sucursal",
      "Órdenes de compra y cuenta corriente de proveedores",
      "Alertas automáticas de stock mínimo",
    ],
    slug: "sunnix-erp",
    icon: <Package className="w-4 h-4 stroke-[1.8]" />,
    renderScene: () => (
      <div className="space-y-3">
        {[
          { name: "Depósito Central · Tucumán", pct: 84, units: "4.120 u.", status: "Óptimo", bar: "bg-emerald-400" },
          { name: "Sucursal Centro", pct: 62, units: "1.480 u.", status: "Activo", bar: "bg-[#1E7B75]" },
          { name: "Canal E-commerce", pct: 28, units: "190 u.", status: "Reponer", bar: "bg-amber-400" },
        ].map((wh) => (
          <div
            key={wh.name}
            className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5"
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-white font-medium">{wh.name}</span>
              <span className="text-slate-300 tabular-nums">
                {wh.units} ·{" "}
                <span className={wh.pct < 35 ? "text-amber-300" : "text-emerald-300"}>
                  {wh.status}
                </span>
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full ${wh.bar} transition-all duration-700`}
                style={{ width: `${wh.pct}%` }}
              />
            </div>
          </div>
        ))}

        <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-xs text-slate-300">
          <span className="inline-flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
            Último remito sincronizado hace 2 min
          </span>
          <span className="text-emerald-300 font-medium">Sin desvíos</span>
        </div>
      </div>
    ),
  },
  {
    id: "rrhh",
    label: "RRHH",
    area: "Gestión de Equipos",
    liveBadge: "Relojes Hikvision vía API",
    title: "Legajos, presentismo y novedades sincronizados",
    subtitle:
      "Conectamos los relojes biométricos de tu operación directo a Sunnix RRHH para eliminar la carga manual.",
    features: [
      "Integración directa con relojes biométricos Hikvision",
      "Legajos digitales, turnos, licencias y ausencias",
      "Novedades listas para liquidación sin planillas",
    ],
    slug: "sunnix-rrhh",
    icon: <Users2 className="w-4 h-4 stroke-[1.8]" />,
    renderScene: () => (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl bg-[#1E7B75]/15 border border-[#1E7B75]/35 px-4 py-3">
          <div>
            <span className="text-xs font-medium text-white block">
              Sincronización Biométrica Hikvision
            </span>
            <span className="text-[11px] text-slate-300">
              3 terminales activas · fichadas en tiempo real
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 sunnix-svg-dot-live" />
            98% presente
          </span>
        </div>

        <div className="space-y-2">
          {[
            { name: "Martín Pereyra", role: "Turno Mañana · Planta", time: "07:58 hs", badge: "Ingreso OK" },
            { name: "Lucía Fernández", role: "Administración Central", time: "08:03 hs", badge: "Ingreso OK" },
            { name: "Diego Herrera", role: "Supervisión Operativa", time: "08:11 hs", badge: "Ingreso OK" },
          ].map((emp) => (
            <div
              key={emp.name}
              className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-xs"
            >
              <div>
                <div className="text-white font-medium">{emp.name}</div>
                <div className="text-[11px] text-slate-400">{emp.role}</div>
              </div>
              <div className="text-right">
                <div className="text-emerald-300 font-medium">{emp.badge}</div>
                <div className="text-[11px] text-slate-400 tabular-nums">{emp.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "bi",
    label: "BI y Reportes",
    area: "Dirección y Analítica",
    liveBadge: "KPIs en tiempo real",
    title: "Decisiones con datos vivos, no con reportes de fin de mes",
    subtitle:
      "Tableros ejecutivos conectados directo a tu ERP, tesorería y ventas para ver márgenes y desvíos al instante.",
    features: [
      "Indicadores de rentabilidad por unidad o sucursal",
      "Alertas automáticas ante desvíos operativos",
      "Exportación instantánea sin armado manual",
    ],
    slug: "sunnix-bi",
    icon: <PieChart className="w-4 h-4 stroke-[1.8]" />,
    renderScene: () => (
      <div className="space-y-3.5">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Margen neto", val: "24.8%", delta: "+3.1%" },
            { label: "Ciclo cobro", val: "14 días", delta: "-4 días" },
            { label: "Cumplimiento", val: "99.4%", delta: "Estable" },
          ].map((k) => (
            <div key={k.label} className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
              <span className="text-[10.5px] text-slate-400 block">{k.label}</span>
              <span className="text-base sm:text-lg font-medium text-white tabular-nums block mt-0.5">
                {k.val}
              </span>
              <span className="text-[10.5px] text-emerald-400">{k.delta}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
            <span>Facturación vs. Costo operativo</span>
            <span className="text-emerald-300">Actualizado hoy</span>
          </div>
          <div className="flex items-end justify-between gap-2.5 h-24 pt-2">
            {[
              { m: "Jul", h1: 48, h2: 32 },
              { m: "Ago", h1: 60, h2: 38 },
              { m: "Sep", h1: 54, h2: 35 },
              { m: "Oct", h1: 74, h2: 44 },
              { m: "Nov", h1: 86, h2: 48 },
              { m: "Dic", h1: 96, h2: 52 },
            ].map((bar) => (
              <div key={bar.m} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1 h-full">
                  <div
                    className="w-2.5 sm:w-3 rounded-t-sm bg-emerald-400/90 transition-all duration-500"
                    style={{ height: `${bar.h1}%` }}
                  />
                  <div
                    className="w-2.5 sm:w-3 rounded-t-sm bg-sky-400/40 transition-all duration-500"
                    style={{ height: `${bar.h2}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">{bar.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "web",
    label: "Web y E-commerce",
    area: "Canal Digital Propio",
    liveBadge: "Conectado a tu operación",
    title: "Portales y tiendas online a medida, integrados al ERP",
    subtitle:
      "Desarrollamos canales digitales rápidos y autogestionables que sincronizan stock, precios y pedidos sin carga doble.",
    features: [
      "E-commerce y sitios institucionales a medida",
      "Stock, precios y pedidos sincronizados con ERP",
      "Diseño enfocado en conversión y velocidad real",
    ],
    slug: "sunnix-web",
    icon: <Globe className="w-4 h-4 stroke-[1.8]" />,
    renderScene: () => (
      <div className="space-y-3.5">
        <div className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden">
          <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/[0.03] border-b border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 sunnix-svg-dot-live" />
            <span className="w-2 h-2 rounded-full bg-sky-400/60" />
            <span className="w-2 h-2 rounded-full bg-slate-600" />
            <span className="ml-2 text-[11px] font-mono text-slate-400">
              tienda.tuempresa.com
            </span>
          </div>

          <div className="p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 border border-emerald-400/30 px-3.5 py-2.5">
              <span className="text-white font-medium">Pedido #4821 confirmado</span>
              <span className="text-emerald-300 font-medium">Pago aprobado ✓</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-slate-300">
              <span>Descuento automático en Sunnix Stock</span>
              <span className="text-emerald-400">Sincronizado</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-slate-300">
              <span>Comprobante fiscal ARCA emitido</span>
              <span className="text-emerald-400">Enviado</span>
            </div>
          </div>
        </div>

        <div className="text-[11.5px] text-slate-400 px-1">
          Proyectos en producción en Argentina y España (Kansas Burger, Mad Padel Club).
        </div>
      </div>
    ),
  },
];

const RadialDotCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const gap = 18;
    let width = 0;
    let height = 0;
    let phase = 1.2;
    let visible = false;
    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.68;
      const cy = height * 0.52;
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const wave =
            0.5 + 0.5 * Math.sin(Math.hypot(x - cx, y - cy) * 0.028 - phase * 2);
          ctx.fillStyle = `rgba(110, 231, 183, ${(0.05 + 0.14 * wave).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.8 + 0.9 * wave, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const tick = () => {
      if (!visible) return;
      phase += 0.006;
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let io: IntersectionObserver | null = null;
    if (!reducedMotion) {
      io = new IntersectionObserver(([entry]) => {
        const wasVisible = visible;
        visible = entry.isIntersecting;
        if (visible && !wasVisible) {
          rafId = window.requestAnimationFrame(tick);
        } else if (!visible) {
          window.cancelAnimationFrame(rafId);
        }
      });
      io.observe(canvas);
    }

    return () => {
      ro.disconnect();
      io?.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

export const UseCasesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % useCaseTabs.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const active = useCaseTabs[activeIndex];
  const nextIndex = (activeIndex + 1) % useCaseTabs.length;
  const nextTab = useCaseTabs[nextIndex];
  const activeNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(useCaseTabs.length).padStart(2, "0");

  return (
    <section
      id="casos-de-uso"
      className="relative bg-gradient-to-br from-[#EDF6F5] via-[#F2F9F8] to-[#E6F4F6] mt-0 sm:-mt-12 py-16 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 vamtam-cp-top-bot-left overflow-hidden z-10"
    >
      {/* Subtle architectural dot pattern harmonizing with Hero */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(30,123,117,0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header (aligned to global max-w-7xl left rail) */}
        <Reveal className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
            <span className="text-[13px] font-medium text-slate-600">
              Casos de uso
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.12] mb-3">
            Soluciones reales para cada área de tu empresa
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            Elegí un área y mirá cómo Sunnix resuelve la operación diaria con
            integraciones y datos en tiempo real.
          </p>
        </Reveal>

        {/* Interactive Dark #071318 Showcase Card (centered at max-w-5xl matching scrolled Navbar) */}
        <Reveal delay={80} className="max-w-5xl mx-auto">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden rounded-[28px] bg-[#071318] border border-[#16303B] shadow-[0_24px_60px_rgba(7,19,24,0.16)]"
          >
            {/* Radial Breathing Dot-Wave Canvas (HitOcean technique in Sunnix emerald) */}
            <RadialDotCanvas />
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 82% 24%, rgba(30, 123, 117, 0.22), transparent 52%), radial-gradient(circle at 14% 85%, rgba(2, 132, 199, 0.12), transparent 48%)",
              }}
              aria-hidden="true"
            />
            <div
              className="sunnix-dot-fade opacity-50"
              style={{ height: 68 }}
              aria-hidden="true"
            />

            {/* Top Interactive Tabs Bar */}
            <div className="relative z-10 border-b border-white/10 px-4 sm:px-7 pt-4">
              <div
                role="tablist"
                aria-label="Áreas de casos de uso"
                className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {useCaseTabs.map((tab, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveIndex(idx);
                        setIsPaused(true);
                      }}
                      className={`relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-3 text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span
                        className={
                          isActive ? "text-emerald-400" : "text-slate-500"
                        }
                      >
                        {tab.icon}
                      </span>
                      <span>{tab.label}</span>

                      {/* Active Underline / Auto-Advance Progress */}
                      {isActive && (
                        <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/15 overflow-hidden rounded-full">
                          <span
                            key={`${tab.id}-${isPaused ? "paused" : "auto"}`}
                            className={`block h-full w-full bg-emerald-400 ${
                              isPaused ? "" : "uc-tab-progress"
                            }`}
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Content Grid */}
            <div
              key={active.id}
              className="relative z-10 uc-scene-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-7 sm:px-10 lg:px-12 py-10 sm:py-12 lg:py-14 lg:min-h-[470px] items-center"
            >
              {/* Left Column: Index + Narrative + Bullets + CTA + Next Shortcut */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-medium tabular-nums text-white mb-5">
                    {activeNumber}{" "}
                    <span className="text-slate-500">/ {totalNumber}</span>
                  </span>

                  <div className="text-xs font-medium text-emerald-400/90 mb-2">
                    {active.area}
                  </div>

                  <h3 className="text-2xl sm:text-[26px] font-medium text-white tracking-[-0.025em] leading-[1.18] mb-3.5 max-w-md">
                    {active.title}
                  </h3>

                  <p className="text-[13.5px] sm:text-sm text-slate-300 leading-relaxed mb-6 max-w-md">
                    {active.subtitle}
                  </p>

                  <div className="space-y-2.5 mb-8">
                    {active.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5 stroke-[2.4]" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 max-w-md">
                  <Link
                    href={`/soluciones/${active.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E7B75] hover:bg-[#17635E] text-white text-xs sm:text-[13px] font-medium transition-colors w-fit group"
                  >
                    <span>Explorar solución</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform stroke-[2]" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(nextIndex);
                      setIsPaused(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer group/next"
                  >
                    <span className="text-slate-500">Siguiente:</span>
                    <span className="font-medium text-slate-200 group-hover/next:text-emerald-300">
                      {nextTab.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/next:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Column: Compact Floating Pure-Code UI Scene */}
              <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
                <div className="w-full max-w-[430px] rounded-[20px] bg-[#0B1920]/90 border border-[#16303B] p-4 sm:p-5 shadow-[0_18px_44px_rgba(0,0,0,0.4)]">
                  {active.renderScene()}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
