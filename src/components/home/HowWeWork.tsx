"use client";

import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Check, MessageSquare } from "lucide-react";

interface Step {
  step: string;
  name: string;
  description: string;
  bullets: string[];
}

const processSteps: Step[] = [
  {
    step: "01",
    name: "Descubrir",
    description:
      "Analizamos tus procesos, objetivos y necesidades para definir la mejor solución.",
    bullets: [
      "Relevamiento de procesos actuales",
      "Diagnóstico de integraciones y datos",
      "Definición de alcance y objetivos",
    ],
  },
  {
    step: "02",
    name: "Diseñar",
    description:
      "Creamos una propuesta a medida, con módulos, integraciones y un plan de implementación claro.",
    bullets: [
      "Arquitectura modular a medida",
      "Flujos de trabajo y permisos",
      "Cronograma claro de implementación",
    ],
  },
  {
    step: "03",
    name: "Implementar",
    description:
      "Configuramos, integramos y probamos la solución, asegurando una implementación segura y eficiente.",
    bullets: [
      "Configuración y migración segura",
      "Integración con ARCA y sistemas externos",
      "Capacitación práctica para tu equipo",
    ],
  },
  {
    step: "04",
    name: "Acompañar",
    description:
      "Brindamos soporte continuo, monitoreamos el desempeño y evolucionamos la solución junto a tu negocio.",
    bullets: [
      "Soporte técnico directo sin intermediarios",
      "Monitoreo proactivo de performance",
      "Evolución continua junto a tu negocio",
    ],
  },
];

export const HowWeWork: React.FC = () => {
  return (
    <section id="como-trabajamos" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-0">
      {/* Section Header */}
      <Reveal className="mb-14">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
          <span className="text-[13px] font-medium text-slate-600">
            Cómo trabajamos
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-[44px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.12] mb-3">
          Un proceso simple, transparente y enfocado en resultados
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
          Te acompañamos en cada etapa, desde la idea hasta la implementación y más allá.
        </p>
      </Reveal>

      {/* 4 Process Columns in a single continuous container */}
      <Reveal delay={80} className="rounded-[20px] bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.02)] overflow-hidden mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-slate-200/80">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 flex flex-col justify-between min-h-[340px] transition-[background-color,border-color] duration-300 ease-out border-b-[5px] border-b-slate-100 hover:border-b-[#1E7B75] hover:bg-[#F2F9F8] group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#1E7B75] tabular-nums">
                    Paso {step.step}
                  </span>
                </div>
                <h3 className="text-[19px] font-medium text-[#111827] tracking-[-0.015em] mb-2.5">
                  {step.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed mb-5 md:min-h-[76px]">
                  {step.description}
                </p>

                {/* Subtle Divider Line */}
                <div className="w-full border-t border-slate-200/80 my-4" />

                {/* Checklist */}
                <div className="space-y-2.5">
                  {step.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-[#1E7B75] shrink-0 mt-0.5 stroke-[2.4]" />
                      <span className="leading-snug">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Bottom Callout Banner */}
      <div className="rounded-2xl bg-[#F4FAF9] border border-[#1E7B75]/15 px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-start sm:items-center gap-4 w-full md:w-auto">
          <div className="w-11 h-11 rounded-xl bg-white border border-[#1E7B75]/20 text-[#1E7B75] flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5 stroke-[1.75]" />
          </div>

          <div>
            <h4 className="text-base sm:text-[17px] font-medium text-[#111827] tracking-[-0.015em]">
              Hablemos de tu proyecto
            </h4>
            <p className="text-[13px] text-slate-500 mt-0.5">
              Te asesoramos para encontrar la mejor solución según tus necesidades.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <Link
          href="/#contacto"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#1E7B75] hover:bg-[#17635E] text-white text-sm font-medium transition-colors duration-200 shadow-xs shrink-0 w-full md:w-auto justify-center group"
        >
          <span>Solicitar una demo</span>
          <ArrowRight className="w-4 h-4 text-white stroke-[2] group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
};
