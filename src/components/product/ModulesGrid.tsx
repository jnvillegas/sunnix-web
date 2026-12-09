import React from "react";
import { CheckCircle2, Box } from "lucide-react";
import { ProductModule } from "@/lib/mock-data";

interface ModulesGridProps {
  modules: ProductModule[];
  productTitle: string;
}

export const ModulesGrid: React.FC<ModulesGridProps> = ({
  modules,
  productTitle,
}) => {
  return (
    <section id="modulos" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
          Arquitectura Funcional
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mt-3 mb-4">
          Módulos principales de {productTitle}
        </h2>
        <p className="text-slate-600 text-base sm:text-lg">
          Cada submódulo opera de manera independiente o integrada al resto del ecosistema de tu empresa.
        </p>
      </div>

      {/* 4x1 Modules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className="group rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_35px_rgba(124,58,237,0.08)] hover:border-violet-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-2xl font-black text-slate-200 group-hover:text-violet-600 transition-colors">
                  {mod.id}
                </span>
                <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                  <Box className="w-4 h-4" />
                </div>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-950 tracking-tight mb-4 group-hover:text-violet-700 transition-colors">
                {mod.name}
              </h3>

              <div className="space-y-2.5 pt-3 border-t border-slate-100">
                {mod.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600 leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-100 text-[11px] font-bold text-violet-600 uppercase tracking-wider">
              Módulo Activo 100%
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
