"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { ProductData } from "@/lib/mock-data";

interface ProductHeroProps {
  product: ProductData;
}

export const ProductHero: React.FC<ProductHeroProps> = ({ product }) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Ambient Radial Violet Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-600/15 via-indigo-500/5 to-transparent pointer-events-none -z-10" />

      <div className="text-center max-w-4xl mx-auto mb-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50/90 border border-violet-200/80 shadow-xs mb-6">
          <Sparkles className="w-4 h-4 text-violet-600" />
          <span className="text-xs sm:text-sm font-semibold text-violet-900 tracking-tight">
            {product.hero.badge}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.1] mb-6">
          {product.hero.headline}
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed font-normal">
          {product.hero.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link
            href="/#contacto"
            className="w-full sm:w-auto bg-[#0B0F19] hover:bg-slate-800 text-white font-medium px-8 py-3.5 rounded-full transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-slate-950/15 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base group"
          >
            <span>Solicitar demo de {product.title}</span>
            <ArrowRight className="w-4 h-4 text-violet-400 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#modulos"
            className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-medium px-8 py-3.5 rounded-full transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base"
          >
            <span>Explorar módulos</span>
          </a>
        </div>

        {/* Checklist */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium pt-4 border-t border-slate-200/60 max-w-3xl mx-auto">
          {product.value_props.checklist.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Isometric 3D Dashboard Mockup Presentation */}
      <div className="relative max-w-5xl mx-auto mt-8">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-indigo-500/10 to-transparent blur-3xl -z-10 rounded-3xl transform scale-95" />

        <div className="relative rounded-3xl border border-slate-800/20 bg-slate-950 p-2 sm:p-4 shadow-2xl overflow-hidden group">
          <div className="relative h-[280px] sm:h-[400px] md:h-[520px] w-full rounded-2xl overflow-hidden">
            <Image
              src={product.hero.mockup_image}
              alt={`Dashboard interactivo de ${product.title}`}
              fill
              className="object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>

          {/* Floating UI status badge */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 px-4 py-2.5 rounded-2xl bg-[#0B0F19]/90 backdrop-blur-md border border-slate-700/80 shadow-lg flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div className="text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Sincronización en vivo
              </span>
              <span className="text-xs font-semibold text-white">
                API Oficial ARCA & Bancos Conectada
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
