"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ChartTrendIcon: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 text-[#0B1920]",
}) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="6" y1="40" x2="42" y2="40" />
    <rect x="8" y="27" width="5.5" height="13" rx="1" />
    <rect x="17" y="20" width="5.5" height="20" rx="1" />
    <rect x="26" y="24" width="5.5" height="16" rx="1" />
    <rect x="35" y="14" width="5.5" height="26" rx="1" />
    <path d="M7 32 C 16 28, 24 16, 40 10" strokeWidth="1.9" />
  </svg>
);

const CpuChipIcon: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 text-[#0B1920]",
}) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="13" y="13" width="22" height="22" rx="4" />
    <rect x="20" y="20" width="8" height="8" rx="1" />
    <line x1="18" y1="5" x2="18" y2="13" />
    <line x1="24" y1="5" x2="24" y2="13" />
    <line x1="30" y1="5" x2="30" y2="13" />
    <line x1="18" y1="35" x2="18" y2="43" />
    <line x1="24" y1="35" x2="24" y2="43" />
    <line x1="30" y1="35" x2="30" y2="43" />
    <line x1="5" y1="18" x2="13" y2="18" />
    <line x1="5" y1="24" x2="13" y2="24" />
    <line x1="5" y1="30" x2="13" y2="30" />
    <line x1="35" y1="18" x2="43" y2="18" />
    <line x1="35" y1="24" x2="43" y2="24" />
    <line x1="35" y1="30" x2="43" y2="30" />
  </svg>
);

const CodeDocIcon: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 text-emerald-400",
}) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 6 H28 L38 16 V40 A 3 3 0 0 1 35 43 H12 A 3 3 0 0 1 9 40 V9 A 3 3 0 0 1 12 6 Z" />
    <polyline points="28 6 28 16 38 16" />
    <polyline points="20 27 16 30 20 33" strokeWidth="1.9" />
    <polyline points="27 27 31 30 27 33" strokeWidth="1.9" />
  </svg>
);

interface CaseStudyItem {
  id: string;
  number: string;
  client: string;
  title: string;
  subtitle: string;
  pills: string[];
  metric: string;
  metricLabel: string;
  icon: React.ReactNode;
  isDark?: boolean;
  bgCard: string;
  bgMetricBox: string;
  bgPill: string;
  accentBarColor: string;
  problem: string;
  approach: string;
  outcome: string;
  slug: string;
  zIndex: number;
}

const caseStudies: CaseStudyItem[] = [
  {
    id: "case-01",
    number: "01",
    client: "SmartSeguridad",
    title: "Tesorería, ARCA y Banco Santander integrados",
    subtitle:
      "SmartSeguridad centralizó su operación financiera y fiscal con integraciones bancarias y tributarias en producción.",
    pills: ["ERP", "TESORERÍA"],
    metric: "100%",
    metricLabel: "operación financiera y fiscal integrada",
    icon: <ChartTrendIcon />,
    bgCard: "bg-[#D6F2EC]",
    bgMetricBox: "bg-white/30 border border-[#0B1920]/[0.07]",
    bgPill: "bg-white/40 text-[#0B1920] border border-[#0B1920]/[0.06]",
    accentBarColor: "bg-[#1E7B75]/45",
    problem:
      "La administración necesitaba unificar tesorería, emisión fiscal y movimientos bancarios sin doble carga ni planillas paralelas.",
    approach:
      "Implementamos Sunnix Tesorería con facturación electrónica homologada con ARCA y sincronización vía API con Banco Santander.",
    outcome:
      "Control financiero centralizado, trazabilidad completa de comprobantes y movimientos bancarios en un solo sistema.",
    slug: "sunnix-erp",
    zIndex: 10,
  },
  {
    id: "case-02",
    number: "02",
    client: "SmartSeguridad",
    title: "RRHH conectado a relojes biométricos Hikvision",
    subtitle:
      "Sincronización directa entre los dispositivos físicos de asistencia y el módulo de personal para eliminar la carga manual.",
    pills: ["RRHH", "API HIKVISION"],
    metric: "24/7",
    metricLabel: "presentismo sincronizado automáticamente",
    icon: <CpuChipIcon />,
    bgCard: "bg-[#CDE6F7]",
    bgMetricBox: "bg-white/30 border border-[#0B1920]/[0.07]",
    bgPill: "bg-white/40 text-[#0B1920] border border-[#0B1920]/[0.06]",
    accentBarColor: "bg-[#0284C7]/45",
    problem:
      "Controlar turnos, fichadas y novedades de personal operativo de forma manual generaba demoras y errores antes de liquidar.",
    approach:
      "Conectamos Sunnix RRHH mediante la API de Hikvision para recibir automáticamente los registros de asistencia desde los relojes.",
    outcome:
      "Legajos, ausencias y novedades siempre actualizados en vivo, listos para gestión diaria y control de equipos.",
    slug: "sunnix-rrhh",
    zIndex: 20,
  },
  {
    id: "case-03",
    number: "03",
    client: "Kansas Burger · Mad Padel",
    title: "E-commerce y sitios web a medida",
    subtitle:
      "Desarrollo de canales digitales propios para marcas de gastronomía en España y clubes deportivos en Tucumán.",
    pills: ["WEB", "E-COMMERCE"],
    metric: "100%",
    metricLabel: "plataformas propias y autogestionables",
    icon: <CodeDocIcon />,
    isDark: true,
    bgCard: "bg-[#071318]",
    bgMetricBox: "bg-white/[0.05] border border-white/[0.09]",
    bgPill: "bg-white/[0.08] text-emerald-300 border border-white/[0.08]",
    accentBarColor: "bg-[#10B981]/55",
    problem:
      "Negocios en crecimiento necesitaban una presencia digital sólida para vender online y difundir su actividad sin plantillas rígidas.",
    approach:
      "Diseñamos y desarrollamos el e-commerce de Kansas Burger en España y el sitio institucional con torneos para Mad Padel Club en Tucumán.",
    outcome:
      "Sitios rápidos, adaptados a cada identidad de marca y preparados para operar y escalar de forma independiente.",
    slug: "sunnix-web",
    zIndex: 30,
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section
      id="casos"
      className="relative bg-white pt-20 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
            <span className="text-[13px] font-medium text-slate-600">
              Resultados que hablan
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.12] mb-3">
            Casos de éxito reales
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Empresas que ya transformaron su operación con nuestras soluciones.
          </p>
        </div>

        {/* Horizontal Tabbed-Spine Sticky Deck */}
        <div className="relative w-full flex flex-col">
          {caseStudies.map((cs, idx) => (
            <React.Fragment key={cs.id}>
              <div
                className={`lg:sticky case-study-wrap case-study-wrap-${idx} transition-transform duration-300`}
                style={{ top: 96, zIndex: cs.zIndex }}
              >
                <div
                  className={`relative overflow-hidden case-study-card ${cs.bgCard} rounded-[24px] p-7 sm:p-9 lg:p-10 shadow-[0_14px_40px_rgba(7,19,24,0.07)] flex flex-col lg:flex-row gap-8 lg:gap-10 ${
                    cs.isDark ? "pb-16 lg:pb-16" : ""
                  }`}
                >
                  {/* Halftone bottom dot-fade on dark protagonist card */}
                  {cs.isDark && (
                    <div
                      className="sunnix-dot-fade"
                      style={{ height: 84 }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Left Column (~32%): Index + Pills + Tall Metric Box (Exposed Spine) */}
                  <div className="relative z-10 w-full lg:w-[255px] shrink-0 flex flex-col justify-between gap-6">
                    <div className="flex flex-row lg:flex-col items-center lg:items-start justify-between gap-4 lg:gap-14">
                      <span
                        className={`text-[19px] font-medium tabular-nums tracking-tight ${
                          cs.isDark ? "text-emerald-400" : "text-[#0B1920]"
                        }`}
                      >
                        {cs.number}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        {cs.pills.map((pill, pIdx) => (
                          <span
                            key={pIdx}
                            className={`text-[10.5px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${cs.bgPill}`}
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Translucent Tonal Metric Box */}
                    <div
                      className={`${cs.bgMetricBox} rounded-[18px] p-6 sm:p-7 flex flex-col justify-between min-h-[250px] lg:min-h-[325px]`}
                    >
                      <div>{cs.icon}</div>
                      <div className="mt-8">
                        <div
                          className={`text-[44px] lg:text-[48px] font-medium tracking-[-0.03em] tabular-nums leading-none mb-2.5 ${
                            cs.isDark ? "text-white" : "text-[#0B1920]"
                          }`}
                        >
                          {cs.metric}
                        </div>
                        <p
                          className={`text-[14.5px] font-medium leading-snug ${
                            cs.isDark ? "text-slate-300" : "text-[#0B1920]/80"
                          }`}
                        >
                          {cs.metricLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (~68%): Header + Narrative Blocks + Bottom-Right Pill CTA */}
                  <div className="relative z-10 flex-1 flex flex-col justify-between gap-8 min-w-0">
                    {/* Top: Title + Subtitle + Monochrome Client Label */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="max-w-[340px]">
                        <h3
                          className={`text-[21px] sm:text-[23px] font-medium tracking-[-0.02em] leading-snug mb-2.5 ${
                            cs.isDark ? "text-white" : "text-[#0B1920]"
                          }`}
                        >
                          {cs.title}
                        </h3>
                        <p
                          className={`text-[13.5px] sm:text-[14px] leading-relaxed ${
                            cs.isDark ? "text-slate-300" : "text-[#0B1920]/75"
                          }`}
                        >
                          {cs.subtitle}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold tracking-tight ${
                            cs.isDark ? "text-slate-200" : "text-[#0B1920]"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              cs.isDark ? "bg-emerald-400" : "bg-[#1E7B75]"
                            }`}
                            aria-hidden="true"
                          />
                          {cs.client}
                        </span>
                      </div>
                    </div>

                    {/* Bottom: 3 Narrative Blocks with Left Vertical Bars + Bottom-Right CTA */}
                    <div className="flex flex-col gap-5">
                      {[
                        { label: "DESAFÍO", text: cs.problem },
                        { label: "ENFOQUE", text: cs.approach },
                      ].map((block) => (
                        <div key={block.label} className="flex items-stretch gap-3.5">
                          <div
                            className={`w-[2.5px] ${cs.accentBarColor} rounded-full shrink-0`}
                          />
                          <div>
                            <h4
                              className={`text-[10.5px] font-semibold uppercase tracking-wider mb-1 ${
                                cs.isDark ? "text-slate-400" : "text-[#0B1920]/55"
                              }`}
                            >
                              {block.label}
                            </h4>
                            <p
                              className={`text-[13.5px] leading-relaxed ${
                                cs.isDark ? "text-slate-200" : "text-[#0B1920]/85"
                              }`}
                            >
                              {block.text}
                            </p>
                          </div>
                        </div>
                      ))}

                      {/* Final Block (RESULTADO) + Crisp Pill CTA aligned bottom-right */}
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="flex items-stretch gap-3.5 flex-1">
                          <div
                            className={`w-[2.5px] ${cs.accentBarColor} rounded-full shrink-0`}
                          />
                          <div>
                            <h4
                              className={`text-[10.5px] font-semibold uppercase tracking-wider mb-1 ${
                                cs.isDark ? "text-slate-400" : "text-[#0B1920]/55"
                              }`}
                            >
                              RESULTADO
                            </h4>
                            <p
                              className={`text-[13.5px] leading-relaxed ${
                                cs.isDark ? "text-slate-200" : "text-[#0B1920]/85"
                              }`}
                            >
                              {cs.outcome}
                            </p>
                          </div>
                        </div>

                        <Link
                          href={`/soluciones/${cs.slug}`}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium shrink-0 transition-all duration-200 group ${
                            cs.isDark
                              ? "bg-white text-[#071318] hover:bg-emerald-50 shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
                              : "bg-white text-[#0B1920] hover:bg-[#0B1920] hover:text-white shadow-[0_4px_14px_rgba(7,19,24,0.08)]"
                          }`}
                        >
                          <span>Ver solución</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform stroke-[2]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scroll travel spacer (desktop sticky glide; clean compact gap on mobile) */}
              {idx < caseStudies.length - 1 ? (
                <div className="h-5 lg:h-[26vh]" aria-hidden="true" />
              ) : (
                <div className="h-2 lg:h-[10vh]" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
