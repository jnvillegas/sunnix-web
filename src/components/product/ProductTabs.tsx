"use client";

import React, { useState } from "react";
import { Layers, Sparkles, Workflow, Cpu } from "lucide-react";

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
  targetId: string;
}

const tabs: Tab[] = [
  {
    id: "funcionalidades",
    label: "Funcionalidades",
    icon: <Sparkles className="w-4 h-4" />,
    targetId: "por-que-sunnix",
  },
  {
    id: "modulos",
    label: "Módulos",
    icon: <Layers className="w-4 h-4" />,
    targetId: "modulos",
  },
  {
    id: "implementacion",
    label: "Implementación",
    icon: <Workflow className="w-4 h-4" />,
    targetId: "implementacion",
  },
  {
    id: "sistema",
    label: "Flujo del Sistema",
    icon: <Cpu className="w-4 h-4" />,
    targetId: "flujo-de-accion",
  },
];

export const ProductTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("funcionalidades");

  const handleTabClick = (tabId: string, targetId: string) => {
    setActiveTab(tabId);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sticky top-20 z-30 py-4 max-w-4xl mx-auto px-4">
      <div className="bg-white/85 backdrop-blur-xl rounded-full border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.06)] p-1.5 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id, tab.targetId)}
              className={`flex-1 min-w-[120px] sm:min-w-0 flex items-center justify-center gap-2 py-2 px-3 sm:px-4 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0B0F19] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/70"
              }`}
            >
              <span className={isActive ? "text-violet-400" : "text-slate-400"}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
