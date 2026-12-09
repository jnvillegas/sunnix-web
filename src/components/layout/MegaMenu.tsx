"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Layers,
  Users,
  UserCheck,
  Calculator,
  Globe,
  Receipt,
  Sparkles,
  ShoppingBag,
  BarChart3,
  ArrowRight,
  Check,
} from "lucide-react";
import { SOLUTIONS_LIST } from "@/lib/constants";
import { SolutionItem } from "@/types";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const CORE_IDS = ["erp", "efact", "account", "rrhh"];
const GROWTH_IDS = ["crm", "web", "meli", "bi", "ai"];

const iconMap: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-4 h-4 stroke-[1.7]" />,
  Users: <Users className="w-4 h-4 stroke-[1.7]" />,
  UserCheck: <UserCheck className="w-4 h-4 stroke-[1.7]" />,
  Calculator: <Calculator className="w-4 h-4 stroke-[1.7]" />,
  Globe: <Globe className="w-4 h-4 stroke-[1.7]" />,
  Receipt: <Receipt className="w-4 h-4 stroke-[1.7]" />,
  Sparkles: <Sparkles className="w-4 h-4 stroke-[1.7]" />,
  ShoppingBag: <ShoppingBag className="w-4 h-4 stroke-[1.7]" />,
  BarChart3: <BarChart3 className="w-4 h-4 stroke-[1.7]" />,
};

const SolutionRow: React.FC<{ item: SolutionItem; onClose: () => void }> = ({
  item,
  onClose,
}) => (
  <Link
    href={`/soluciones/${item.slug}`}
    onClick={onClose}
    className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F4FAF9] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7B75]/40"
  >
    <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-600 group-hover:bg-white group-hover:border-[#1E7B75]/30 group-hover:text-[#1E7B75] flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150">
      {iconMap[item.icon] || <Layers className="w-4 h-4 stroke-[1.7]" />}
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2">
        <span className="text-[13.5px] font-medium text-[#111827] group-hover:text-[#1E7B75] transition-colors duration-150 leading-tight">
          {item.name}
        </span>
        {item.badge && (
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-[#EDF6F5] text-[#1E7B75] border border-[#1E7B75]/15 leading-none">
            {item.badge === "AFIP / ARCA" ? "ARCA" : item.badge}
          </span>
        )}
      </div>
      <p className="text-xs text-slate-500 mt-0.5 leading-snug line-clamp-1">
        {item.description}
      </p>
    </div>
  </Link>
);

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const coreSolutions = CORE_IDS.map((id) =>
    SOLUTIONS_LIST.find((s) => s.id === id)
  ).filter((s): s is SolutionItem => Boolean(s));

  const growthSolutions = GROWTH_IDS.map((id) =>
    SOLUTIONS_LIST.find((s) => s.id === id)
  ).filter((s): s is SolutionItem => Boolean(s));

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-0 right-0 mx-auto mt-2.5 max-w-5xl px-4 sm:px-6 z-50 pointer-events-auto"
      onMouseLeave={onClose}
    >
      <div className="bg-white/98 backdrop-blur-xl rounded-2xl border border-slate-200/85 shadow-[0_20px_50px_-15px_rgba(7,19,24,0.14)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left & Center: 2 Semantic Columns (Core vs Commercial & Data) */}
          <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Column 1: Gestión Core */}
              <div>
                <div className="flex items-center gap-2 px-2.5 mb-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium tracking-wide uppercase text-slate-400">
                    Gestión Core
                  </span>
                </div>
                <div className="space-y-0.5">
                  {coreSolutions.map((item) => (
                    <SolutionRow key={item.id} item={item} onClose={onClose} />
                  ))}
                </div>
              </div>

              {/* Column 2: Comercial y Datos */}
              <div>
                <div className="flex items-center gap-2 px-2.5 mb-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#0284C7]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium tracking-wide uppercase text-slate-400">
                    Comercial y Datos
                  </span>
                </div>
                <div className="space-y-0.5">
                  {growthSolutions.map((item) => (
                    <SolutionRow key={item.id} item={item} onClose={onClose} />
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle Bottom Index Bar */}
            <div className="mt-5 pt-3.5 border-t border-slate-100 px-2.5 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Módulos integrables bajo una misma base de datos
              </span>
              <Link
                href="/#soluciones"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E7B75] hover:text-[#17635E] transition-colors group"
              >
                <span>Ver todas las soluciones</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Single High-Signal Featured Card */}
          <div className="lg:col-span-4 p-3 sm:p-4 lg:pl-0 bg-slate-50/60 lg:bg-transparent">
            <div className="relative h-full rounded-xl bg-[#071318] text-white p-5 flex flex-col justify-between overflow-hidden border border-[#16303B]">
              {/* Subtle Technical Dot Pattern & Ambient Teal Glow */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.35) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div
                className="absolute -top-12 -right-12 w-44 h-44 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(30, 123, 117, 0.35) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[11px] font-medium text-emerald-300 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Plataforma integrada</span>
                </div>

                <h4 className="text-base font-medium tracking-[-0.02em] text-white leading-snug mb-2">
                  Ecosistema Sunnix ERP + ARCA
                </h4>

                <p className="text-xs text-slate-300/90 leading-relaxed mb-5">
                  Centralizá facturación electrónica, stock, tesorería y reportes
                  gerenciales sin planillas paralelas.
                </p>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Homologación oficial ARCA / AFIP</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Implementación y soporte directo</span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10">
                <Link
                  href="/#contacto"
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1E7B75] hover:bg-[#17635E] text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors group"
                >
                  <span>Solicitar diagnóstico</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
