import React from "react";
import { XCircle, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { ProductData } from "@/lib/mock-data";

interface ProductComparisonProps {
  product: ProductData;
}

export const ProductComparison: React.FC<ProductComparisonProps> = ({
  product,
}) => {
  return (
    <section id="por-que-sunnix" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
          Transformación de Procesos
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mt-3 mb-4">
          ¿Por qué migrar a {product.title}?
        </h2>
        <p className="text-slate-600 text-base sm:text-lg">
          Compará la complejidad de operar con herramientas fragmentadas versus un sistema unificado y en tiempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Left Column: Traditional Chaos */}
        <div className="rounded-3xl bg-slate-100/70 border border-slate-200/90 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold mb-6">
              <AlertTriangle className="w-3.5 h-3.5" />
              Operación Fragmentada
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
              {product.comparison.chaos_title}
            </h3>

            <div className="space-y-4 mb-6">
              {product.comparison.chaos_items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-600 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 text-xs text-slate-500 italic">
            Sobrecarga operativa, riesgo de multas fiscales y pérdida de oportunidades.
          </div>
        </div>

        {/* Right Column: Centralized Sunnix */}
        <div className="rounded-3xl bg-gradient-to-br from-violet-50/60 via-white to-indigo-50/30 border-2 border-violet-400/80 shadow-[0_12px_40px_rgba(124,58,237,0.1)] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-violet-600" />
              Eficiencia Centralizada
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight mb-4">
              {product.comparison.sunnix_title}
            </h3>

            <div className="space-y-4 mb-6">
              {product.comparison.sunnix_items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-900 font-medium leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-violet-100 text-xs font-semibold text-violet-700">
            ✓ Escalabilidad asegurada con respaldo técnico 24/7.
          </div>
        </div>
      </div>
    </section>
  );
};
