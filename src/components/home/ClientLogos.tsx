import React from "react";
import Image from "next/image";

interface IntegrationBrand {
  name: string;
  role: string;
  src?: string;
  isArca?: boolean;
}

const integrationBrands: IntegrationBrand[] = [
  { name: "ARCA", role: "Facturación", isArca: true },
  { name: "OpenAI", role: "Inteligencia Artificial", src: "/images/integrations/OpenAI_logo.svg" },
  { name: "Claude", role: "Asistentes IA", src: "/images/integrations/Claude_AI_logo.svg" },
  { name: "n8n", role: "Automatización", src: "/images/integrations/N8n-logo.svg" },
  { name: "Slack", role: "Comunicación", src: "/images/integrations/Slack_Technologies_Logo.svg" },
  { name: "HubSpot", role: "CRM & Marketing", src: "/images/integrations/HubSpot_logo.svg" },
  { name: "Zapier", role: "Flujos & APIs", src: "/images/integrations/Zapier_logo.svg" },
];

export const ClientLogos: React.FC = () => {
  return (
    <section
      aria-label="Plataformas e integraciones compatibles"
      className="py-12 sm:py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Architectural Static Logo Grid (Linear / Vercel style) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-y border-slate-200/75 divide-y sm:divide-y-0 divide-x divide-slate-200/75">
          {integrationBrands.map((brand, idx) => (
            <div
              key={brand.name}
              className={`group relative h-[84px] sm:h-[96px] flex items-center justify-center px-4 bg-white hover:bg-[#F4FAF9] transition-colors duration-200 overflow-hidden ${
                idx === integrationBrands.length - 1
                  ? "col-span-2 sm:col-span-1 border-l-0 sm:border-l"
                  : ""
              }`}
            >
              {/* Logo centered dead-center at rest, glides subtly upward on hover */}
              <div className="transition-transform duration-200 ease-out group-hover:-translate-y-2.5">
                {brand.isArca ? (
                  <div className="h-6 sm:h-7 flex items-center justify-center gap-1.5 text-slate-700 opacity-75 group-hover:opacity-100 group-hover:text-[#1E7B75] transition-all duration-200 select-none">
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 2L17 6V14L10 18L3 14V6L10 2Z"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7 10.2L9.1 12.3L13.3 8"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[15px] font-bold tracking-[0.08em]">
                      ARCA
                    </span>
                  </div>
                ) : (
                  <div className="relative h-6 sm:h-7 w-24 sm:w-28 flex items-center justify-center opacity-65 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-200">
                    <Image
                      src={brand.src!}
                      alt={brand.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Subtle role micro-label revealed cleanly underneath on hover */}
              <span className="absolute bottom-3 left-0 right-0 text-center text-[10.5px] font-medium text-[#1E7B75] opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out whitespace-nowrap pointer-events-none">
                {brand.role}
              </span>
            </div>
          ))}
        </div>

        {/* Understated Caption Below using unified site font (Inter) */}
        <div className="mt-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
            Conectado con las plataformas que impulsan tu operación
          </p>
        </div>
      </div>
    </section>
  );
};
