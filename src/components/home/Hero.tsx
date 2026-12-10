"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroIsometric } from "./HeroIsometric";

// Plays the fast entrance choreography once per SPA lifecycle (replays on full reload)
let hasPlayedHeroIntro = false;

export const Hero: React.FC = () => {
  const [playIntro] = useState(() => !hasPlayedHeroIntro);

  useEffect(() => {
    hasPlayedHeroIntro = true;
  }, []);

  return (
    <section className="relative pt-24 pb-16 sm:pt-40 sm:pb-36 md:pt-44 md:pb-40 overflow-hidden isolate bg-gradient-to-br from-[#EDF6F5] via-[#F2F9F8] to-[#E6F4F6] vamtam-hero-bottom-cut z-10">
      {/* Subtle Light SaaS Mint & Ice-Blue Atmospheric Wash (Zero heavy video) */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 78% 42%, rgba(16, 185, 129, 0.08) 0%, rgba(14, 165, 233, 0.07) 38%, transparent 70%)",
        }}
      />

      {/* Repeating White Raster Dots along the baseline starting immediately after the 320px S-curve */}
      <div
        className="hidden sm:block absolute bottom-0 right-0 h-[48px] pointer-events-none z-10 opacity-80"
        style={{
          left: "320px",
          backgroundImage: "url('/images/raster-dots-white.svg')",
          backgroundPosition: "bottom right",
          backgroundRepeat: "repeat-x",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & Dual CTAs (IRON editorial typography) */}
          <div className="lg:col-span-6 [font-family:var(--font-inter),system-ui,sans-serif]">
            {/* Understated Eyebrow */}
            <div className={`inline-flex items-center gap-2 mb-5 ${playIntro ? "hero-intro-copy-1" : ""}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" aria-hidden="true" />
              <span className="text-[13px] font-medium text-slate-600 tracking-tight">
                Soluciones digitales para empresas
              </span>
            </div>

            {/* H1 Heading: Medium (500) uniform charcoal, tight editorial tracking */}
            <h1
              className={`text-4xl sm:text-5xl md:text-[56px] lg:text-[60px] font-medium tracking-[-0.03em] text-[#111827] leading-[1.08] mb-6 ${
                playIntro ? "hero-intro-copy-2" : ""
              }`}
            >
              Gestioná tu empresa <br className="hidden sm:inline" />
              con tecnología que <br className="hidden sm:inline" />
              conecta todo.
            </h1>

            {/* Subtitle */}
            <p
              className={`text-[15px] sm:text-base text-slate-500 max-w-lg mb-8 leading-relaxed font-normal ${
                playIntro ? "hero-intro-copy-3" : ""
              }`}
            >
              Desarrollamos sistemas de gestión, automatizamos procesos e integramos
              soluciones para centralizar la información y simplificar la operación
              de tu empresa.
            </p>

            {/* Dual Buttons (Soft-rounded rectangles matching IRON + isometric teal) */}
            <div
              className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${
                playIntro ? "hero-intro-copy-4" : ""
              }`}
            >
              <Link
                href="/#soluciones"
                className="bg-[#1E7B75] hover:bg-[#17635E] text-white font-medium px-6 py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-xs hover:shadow text-sm group"
              >
                <span>Conocé nuestras soluciones</span>
                <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/#contacto"
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 font-medium px-6 py-3 rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Solicitar una demo</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Minimalist Animated Isometric Architecture */}
          <div className={`lg:col-span-6 relative ${playIntro ? "hero-intro-iso" : ""}`}>
            <HeroIsometric />
          </div>
        </div>
      </div>
    </section>
  );
};
