import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ImplementationStep } from "@/lib/mock-data";

interface ImplementationStepsProps {
  steps: ImplementationStep[];
  productTitle: string;
}

export const ImplementationSteps: React.FC<ImplementationStepsProps> = ({
  steps,
  productTitle,
}) => {
  return (
    <section id="implementacion" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
          Metodología de Puesta en Marcha
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mt-3 mb-4">
          Implementación ágil de {productTitle}
        </h2>
        <p className="text-slate-600 text-base sm:text-lg">
          Un proceso estructurado para que tu equipo opere con total solvencia desde el día uno.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((st, idx) => (
          <div
            key={st.step}
            className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black text-violet-600/80">
                  {st.step}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">
                  Paso {idx + 1}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-950 tracking-tight mb-2">
                {st.name}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {st.description ||
                  "Alineación técnica, validación de requerimientos y despliegue controlado de la solución."}
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Garantía de cumplimiento</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
