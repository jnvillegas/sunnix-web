import React from "react";
import { Landmark, FileCheck2, Cpu, FileSpreadsheet, MessageSquare, ShoppingCart, ShieldCheck } from "lucide-react";

interface IntegrationsSectionProps {
  integrations: string[];
  productTitle: string;
}

const integrationIcons: Record<string, React.ReactNode> = {
  Bancos: <Landmark className="w-5 h-5 text-indigo-600" />,
  "Facturación electrónica (ARCA)": <FileCheck2 className="w-5 h-5 text-emerald-600" />,
  "ARCA / AFIP": <FileCheck2 className="w-5 h-5 text-emerald-600" />,
  APIs: <Cpu className="w-5 h-5 text-violet-600" />,
  "APIs REST": <Cpu className="w-5 h-5 text-violet-600" />,
  Excel: <FileSpreadsheet className="w-5 h-5 text-green-600" />,
  WhatsApp: <MessageSquare className="w-5 h-5 text-emerald-500" />,
  "WhatsApp Business": <MessageSquare className="w-5 h-5 text-emerald-500" />,
  "Mercado Libre": <ShoppingCart className="w-5 h-5 text-yellow-600" />,
};

export const IntegrationsSection: React.FC<IntegrationsSectionProps> = ({
  integrations,
  productTitle,
}) => {
  return (
    <section className="py-16 md:py-24 border-y border-slate-200/60 bg-white/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-2 block">
          Conectividad Total
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-3">
          Herramientas y plataformas compatibles con {productTitle}
        </h2>
        <p className="text-sm text-slate-500 max-w-2xl mx-auto mb-10">
          Conectores directos vía API y protocolos seguros homologados para sincronizar información al instante.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 max-w-4xl mx-auto">
          {integrations.map((item, idx) => {
            const icon =
              integrationIcons[item] ||
              Object.entries(integrationIcons).find(([k]) =>
                item.toLowerCase().includes(k.toLowerCase())
              )?.[1] || <ShieldCheck className="w-5 h-5 text-violet-600" />;

            return (
              <div
                key={idx}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-violet-300 hover:shadow-sm hover:scale-102 transition-all duration-200 cursor-default"
              >
                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center">
                  {icon}
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
