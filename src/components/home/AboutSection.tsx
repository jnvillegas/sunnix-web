"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Phone, ShieldCheck, Quote } from "lucide-react";

const SunnixMarkIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="w-5 h-5"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="aboutSunnixMark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#32BB51" />
        <stop offset="50%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    <g stroke="url(#aboutSunnixMark)" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="8" rx="1.8" />
      <rect x="14" y="3" width="6.5" height="6.5" rx="1.5" />
      <rect x="3" y="14" width="6.5" height="6.5" rx="1.5" />
      <rect x="12" y="12" width="9" height="9" rx="1.8" />
    </g>
  </svg>
);

export const AboutSection: React.FC = () => {
  return (
    <section
      id="nosotros"
      className="relative bg-[#F7F6F2] pt-16 pb-28 sm:pt-24 sm:pb-36 px-4 sm:px-6 lg:px-8 overflow-hidden z-0"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (Span 6): 2 Staggered Visual Cards + Obsidian Accent Badge */}
          <Reveal className="lg:col-span-6 relative">
            <div className="relative grid grid-cols-12 gap-4 sm:gap-6 items-start">
              {/* Top Photo: Warm Editorial Team Collaboration */}
              <div className="col-span-10 sm:col-span-9 relative h-[280px] sm:h-[340px] rounded-[24px] overflow-hidden shadow-[0_12px_40px_rgba(7,19,24,0.06)] border border-stone-200/80 bg-stone-100">
                <Image
                  src="/images/about/about-team-1.jpg"
                  alt="Equipo de ingeniería de Sunnix trabajando en soluciones de gestión"
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Refined Obsidian Floating Badge matching Sunnix design system */}
              <div className="absolute top-24 sm:top-28 right-0 sm:right-4 z-20 bg-[#071318] text-white rounded-2xl p-4 sm:p-5 shadow-[0_16px_36px_rgba(7,19,24,0.22)] border border-[#16303B] max-w-[185px] sm:max-w-[205px]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-[#1E7B75]/20 border border-[#1E7B75]/35 flex items-center justify-center text-emerald-400 shrink-0">
                    <ShieldCheck className="w-4 h-4 stroke-[1.8]" />
                  </div>
                  <span className="text-xs font-medium text-emerald-300">
                    Soporte directo
                  </span>
                  <span className="relative flex h-2 w-2 ml-auto" aria-hidden="true">
                    <span className="sunnix-live-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-snug">
                  Equipo técnico local y acompañamiento real, sin intermediarios.
                </p>
              </div>

              {/* Bottom Photo: Foreground Card with Sunnix Signature Bottom-Left Cutout */}
              <div className="col-span-10 sm:col-span-9 col-start-3 sm:col-start-4 -mt-16 sm:-mt-20 relative z-10 drop-shadow-[0_16px_32px_rgba(15,23,42,0.10)]">
                <div className="bg-[#F7F6F2] p-1.5 vamtam-cp-bot-left-sm">
                  <div className="relative h-[240px] sm:h-[300px] overflow-hidden vamtam-cp-bot-left-sm bg-stone-100">
                    <Image
                      src="/images/about/about-team-2.jpg"
                      alt="Sesión de arquitectura ERP y acompañamiento con clientes"
                      fill
                      className="object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column (Span 6): Natural F-Pattern Reading Order */}
          <Reveal delay={120} className="lg:col-span-6 flex flex-col justify-start">
            {/* 1. Section Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
              <span className="text-[13px] font-medium text-slate-600">
                Sobre nosotros
              </span>
            </div>

            {/* 2. Main H2 Headline */}
            <h2 className="text-3xl sm:text-4xl font-medium text-[#111827] tracking-[-0.03em] leading-[1.14] mb-5">
              Tecnología sólida creada por personas que entienden tu negocio.
            </h2>

            {/* 3. Concise Human Paragraph with Local Identity */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              Desde Tucumán acompañamos a empresas en Argentina y España con sistemas de gestión, integraciones y desarrollos a medida. Cuando necesitás resolver algo en producción, hablás directo con el equipo que diseñó y mantiene tu sistema.
            </p>

            {/* 4. Leadership Quote Block Placed Naturally Below Value Prop */}
            <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 mb-8 shadow-[0_4px_20px_rgba(7,19,24,0.03)]">
              <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed mb-4">
                “No creemos en software enlatado que te obliga a cambiar cómo trabajás. Diseñamos sistemas confiables que se adaptan a la operación real de tu empresa.”
              </p>
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F4FAF9] border border-[#1E7B75]/15 flex items-center justify-center shrink-0">
                    <SunnixMarkIcon />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-[13px] font-medium text-[#111827] leading-tight">
                      Equipo Sunnix Software
                    </h4>
                    <span className="text-[11px] text-[#1E7B75] font-medium">
                      Ingeniería y Producto · Tucumán, Argentina
                    </span>
                  </div>
                </div>
                <Quote className="w-5 h-5 text-[#1E7B75]/25 shrink-0 rotate-180" />
              </div>
            </div>

            {/* 5. Dual Action Row: Primary CTA + Direct Phone */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 sm:gap-8">
              <Link
                href="/#contacto"
                className="bg-[#1E7B75] hover:bg-[#17635E] text-white font-medium px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs text-sm group"
              >
                <span>Hablemos de tu proyecto</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4FAF9] border border-[#1E7B75]/20 flex items-center justify-center text-[#1E7B75] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-medium">
                    Atención comercial
                  </span>
                  <a
                    href="tel:+543813045007"
                    className="text-xs sm:text-sm font-medium text-[#111827] hover:text-[#1E7B75] transition-colors"
                  >
                    +54 381 304-5007
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
