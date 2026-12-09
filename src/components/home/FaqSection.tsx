"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ChevronDown, ArrowRight } from "lucide-react";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    question: "¿Cuánto tiempo lleva implementar un sistema?",
    answer:
      "El tiempo promedio oscila entre 2 y 6 semanas dependiendo del volumen de datos y la cantidad de módulos. Implementamos un método ágil por etapas para que comiences a operar sin frenar tu empresa.",
  },
  {
    id: 2,
    question: "¿Qué información o accesos necesitan?",
    answer:
      "Únicamente los maestros de clientes, proveedores, artículos y saldos iniciales (en Excel o base de datos previa), además de certificados fiscales de ARCA si corresponde facturación electrónica.",
  },
  {
    id: 3,
    question: "¿Quién es el dueño de los desarrollos?",
    answer:
      "Vos. Todo lo que desarrollamos e integramos pertenece 100% a tu empresa. Proveemos documentación técnica completa y podés gestionar o evolucionar los sistemas con total autonomía.",
  },
  {
    id: 4,
    question: "¿Qué pasa si algo deja de funcionar?",
    answer:
      "No desaparecemos tras la implementación. Contamos con soporte técnico prioritario, guardia activa y monitoreo continuo para diagnosticar y solucionar cualquier eventualidad rápidamente.",
  },
  {
    id: 5,
    question: "¿Cómo manejan la seguridad de los datos?",
    answer:
      "Backups automáticos encriptados cada 24 horas, infraestructura en la nube con altos estándares de seguridad y accesos basados en roles estrictos para resguardar toda la información sensible.",
  },
  {
    id: 6,
    question: "¿Pueden integrarse con nuestras herramientas actuales?",
    answer:
      "Totalmente. Conectamos tus herramientas actuales mediante APIs y webhooks: canales de venta (Tiendanube, MercadoLibre), CRMs, bancos y sistemas legados sin fricciones.",
  },
  {
    id: 7,
    question: "¿Ofrecen soporte y mantenimiento continuo?",
    answer:
      "Sí. Todos nuestros planes contemplan soporte técnico, actualizaciones normativas obligatorias de ARCA y mejoras periódicas para garantizar estabilidad y rendimiento a largo plazo.",
  },
  {
    id: 8,
    question: "¿Y si no sabemos por dónde empezar?",
    answer:
      "Para eso está nuestra sesión de diagnóstico inicial sin cargo. Mapeamos tus flujos de trabajo e identificamos las oportunidades de mayor impacto en ahorro de tiempo y reducción de costos.",
  },
];

export const FaqSection: React.FC = () => {
  // Start with all collapsed matching the live site ("default_state: all_collapsed")
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative bg-white pt-24 pb-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Title, Subtitle & Discovery Call Button */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
                <span className="text-[13px] font-medium text-slate-600">
                  Preguntas frecuentes
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.12] mb-4">
                Respuestas claras antes de dar el primer paso.
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-8 max-w-md">
                Respondemos las preguntas más comunes sobre nuestros sistemas, integraciones y servicios, para que tomes decisiones con confianza.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#1E7B75] hover:bg-[#17635E] text-white text-xs sm:text-sm font-medium transition-[background-color,box-shadow] duration-200 shadow-sm hover:shadow group"
              >
                <span>Agendar una llamada</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform stroke-[2]" />
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Unified Accordion Card matching reference */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-[24px] bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.03)] overflow-hidden divide-y divide-slate-100">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="transition-colors duration-150">
                    <button
                      type="button"
                      onClick={() => toggle(faq.id)}
                      className="w-full flex items-center justify-between px-6 py-4.5 sm:py-5 text-left text-sm sm:text-[15px] font-medium text-slate-900 hover:text-emerald-700 transition-colors cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="pr-4 leading-snug">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-700 shrink-0 stroke-[2.2] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-emerald-600" : "group-hover:text-emerald-600"
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 pt-0 text-xs sm:text-[13px] text-slate-600 leading-relaxed animate-in fade-in-50 duration-200">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
