import React from "react";
import { ArrowRight, Play, Cpu, CheckCircle } from "lucide-react";

interface ActionFlowProps {
  flow: {
    stage1: { title: string; subtitle: string; description: string };
    stage2: { title: string; subtitle: string; description: string };
    stage3: { title: string; subtitle: string; description: string };
  };
  productTitle: string;
}

export const ActionFlow: React.FC<ActionFlowProps> = ({ flow, productTitle }) => {
  return (
    <section id="flujo-de-accion" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
          Circuito Operativo
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mt-3 mb-4">
          Flujo de acción: de punta a punta
        </h2>
        <p className="text-slate-600 text-base sm:text-lg">
          Mirá cómo fluyen los datos y operaciones en {productTitle} desde el ingreso hasta la resolución.
        </p>
      </div>

      {/* 3 Columns Step-by-Step Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {/* Stage 1: Inicio */}
        <div className="rounded-3xl bg-white border border-slate-200/90 p-8 shadow-xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                {flow.stage1.subtitle}
              </span>
              <div className="w-10 h-10 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <Play className="w-5 h-5 fill-violet-600" />
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-950 tracking-tight mb-3">
              {flow.stage1.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {flow.stage1.description}
            </p>
          </div>

          <div className="hidden md:flex items-center justify-end mt-8 pt-4 border-t border-slate-100 text-slate-300">
            <ArrowRight className="w-5 h-5 text-violet-500 group-hover:translate-x-1.5 transition-transform" />
          </div>
        </div>

        {/* Stage 2: Proceso */}
        <div className="rounded-3xl bg-white border border-slate-200/90 p-8 shadow-xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-100 text-violet-800">
                {flow.stage2.subtitle}
              </span>
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-950 tracking-tight mb-3">
              {flow.stage2.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {flow.stage2.description}
            </p>
          </div>

          <div className="hidden md:flex items-center justify-end mt-8 pt-4 border-t border-slate-100 text-slate-300">
            <ArrowRight className="w-5 h-5 text-violet-500 group-hover:translate-x-1.5 transition-transform" />
          </div>
        </div>

        {/* Stage 3: Resultado */}
        <div className="rounded-3xl bg-white border border-slate-200/90 p-8 shadow-xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between relative group">
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                {flow.stage3.subtitle}
              </span>
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-950 tracking-tight mb-3">
              {flow.stage3.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {flow.stage3.description}
            </p>
          </div>

          <div className="pt-4 mt-8 border-t border-slate-100 text-xs font-bold text-emerald-700">
            ✓ Circuito Completado
          </div>
        </div>
      </div>
    </section>
  );
};
