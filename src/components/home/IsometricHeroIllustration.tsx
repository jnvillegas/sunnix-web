"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Receipt, 
  Package, 
  Users, 
  Landmark, 
  Sparkles,
  Layers
} from "lucide-react";

interface ModuleInfo {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  badge: string;
}

const MODULES_DATA: Record<string, ModuleInfo> = {
  core: {
    id: "core",
    name: "Sunnix Core ERP",
    subtitle: "Tesorería central, compras y base unificada",
    icon: Layers,
    badge: "Núcleo Central",
  },
  efact: {
    id: "efact",
    name: "Ventas & ARCA",
    subtitle: "Facturación electrónica y validación fiscal automática",
    icon: Receipt,
    badge: "ARCA / AFIP",
  },
  stock: {
    id: "stock",
    name: "Stock & Logística",
    subtitle: "Trazabilidad de depósitos, inventario y despachos",
    icon: Package,
    badge: "Multialmacén",
  },
  rrhh: {
    id: "rrhh",
    name: "RRHH & Asistencia",
    subtitle: "Control biométrico, legajos y sueldos/jornales",
    icon: Users,
    badge: "Nómina Digital",
  },
  bi: {
    id: "bi",
    name: "Sunnix BI & AI",
    subtitle: "Analítica en tiempo real y automatizaciones",
    icon: Sparkles,
    badge: "Predictivo",
  },
  banking: {
    id: "banking",
    name: "Conectividad Bancaria",
    subtitle: "Conciliación de cuentas, pasarelas y APIs abiertas",
    icon: Landmark,
    badge: "APIs en Vivo",
  },
};

export const IsometricHeroIllustration: React.FC = () => {
  const [isExploded, setIsExploded] = useState(false);
  const [activeModule, setActiveModule] = useState<string>("core");
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax interactivo sutil con el cursor
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: x * 14, y: y * 14 });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
    setIsExploded(false);
  };

  const activeData = MODULES_DATA[activeModule] || MODULES_DATA.core;
  const ActiveIcon = activeData.icon;

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsExploded(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center p-4 sm:p-6 select-none group"
    >
      {/* Fondo técnico con sutil gradiente y cuadrícula milimétrica */}
      <div className="absolute inset-0 rounded-2xl bg-[#090C12] border border-slate-800/80 shadow-2xl overflow-hidden">
        {/* Trama de puntos radiales técnicos */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#10B981 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Resplandor ambiental esmeralda suave centrado */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none" />

        {/* Línea de escaneo sutil animada en la parte superior */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
      </div>

      {/* SVG ISOMÉTRICO MODULAR (Matemática 2.5D con Framer Motion) */}
      <motion.svg
        viewBox="0 0 600 480"
        className="w-full h-auto max-w-[540px] drop-shadow-2xl z-10 cursor-pointer"
        animate={{
          x: mouseOffset.x,
          y: mouseOffset.y,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        <defs>
          {/* Gradientes de caras monocromáticas con contraste industrial */}
          <linearGradient id="isoGradCoreTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#374151" />
            <stop offset="100%" stop-color="#1F2937" />
          </linearGradient>
          <linearGradient id="isoGradCoreLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#19202B" />
            <stop offset="100%" stop-color="#0F141C" />
          </linearGradient>
          <linearGradient id="isoGradCoreRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#242C3A" />
            <stop offset="100%" stop-color="#141923" />
          </linearGradient>

          {/* Módulo Blanco Pulido (RRHH / Asistencia - Cita directa a EncryptaTech) */}
          <linearGradient id="isoGradWhiteTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="100%" stop-color="#E2E8F0" />
          </linearGradient>
          <linearGradient id="isoGradWhiteLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#CBD5E1" />
            <stop offset="100%" stop-color="#94A3B8" />
          </linearGradient>
          <linearGradient id="isoGradWhiteRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#E2E8F0" />
            <stop offset="100%" stop-color="#CBD5E1" />
          </linearGradient>

          {/* Acento Esmeralda / Neón verde de alta fidelidad */}
          <linearGradient id="isoGradMint" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#34D399" />
            <stop offset="100%" stop-color="#059669" />
          </linearGradient>

          {/* Sombra difusa de la placa base */}
          <filter id="isoShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
            <feOffset dx="0" dy="16" />
            <feComponentTransfer><feFuncA type="linear" slope="0.6" /></feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. CHASIS BASE / PLACA MADRE DEL ERP */}
        <g id="motherboard" filter="url(#isoShadow)">
          {/* Sombra base */}
          <polygon points="300,430 520,300 300,175 80,300" fill="#040608" opacity="0.8" />

          {/* Cara izquierda del chasis */}
          <polygon points="80,285 300,410 300,425 80,300" fill="#0D1117" />
          {/* Cara derecha del chasis */}
          <polygon points="300,410 520,285 520,300 300,425" fill="#161B22" />
          {/* Cara superior del chasis (Tablero principal) */}
          <polygon 
            points="300,165 520,285 300,410 80,285" 
            fill="#111620" 
            stroke="#1F2937" 
            strokeWidth="1.5"
          />

          {/* Pistas de circuitos con datos fluyendo en verde esmeralda */}
          <g stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85">
            <path d="M 170,290 L 220,260 L 260,285 L 300,260" />
            <path d="M 230,340 L 280,310 L 330,340 L 380,310" />
            <path d="M 300,370 L 300,345 L 350,315" />
            <path d="M 390,260 L 440,290 L 470,270" />
          </g>

          {/* Nodos de circuito interconectados con pulsos */}
          <circle cx="170" cy="290" r="3.5" fill="#34D399" />
          <circle cx="260" cy="285" r="3" fill="#10B981" />
          <circle cx="330" cy="340" r="3.5" fill="#34D399" />
          <circle cx="380" cy="310" r="3" fill="#10B981" />
          <circle cx="470" cy="270" r="3" fill="#34D399" />

          {/* CABLES EXTERNOS: CONECTIVIDAD BANCARIA & AFIP */}
          <g 
            className="cursor-pointer"
            onMouseEnter={() => setActiveModule("banking")}
          >
            {/* Cable curvo 1 (Bancos) */}
            <path 
              d="M 80,290 C 20,290 10,230 40,200" 
              fill="none" 
              stroke="#34D399" 
              strokeWidth="2.5" 
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
            {/* Cable curvo 2 (Pasarelas) */}
            <path 
              d="M 120,310 C 30,330 20,260 50,220" 
              fill="none" 
              stroke="#64748B" 
              strokeWidth="2" 
              strokeLinecap="round"
            />

            {/* Terminal externa (Gateway Bancario) */}
            <g transform="translate(15, 175)">
              <rect x="0" y="0" width="55" height="32" rx="6" fill="#1A202C" stroke="#34D399" strokeWidth="1.5" />
              <text x="27" y="16" fill="#E2E8F0" fontSize="8" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">
                BANK API
              </text>
              <circle cx="10" cy="10" r="2" fill="#34D399" />
            </g>
          </g>
        </g>

        {/* 2. PIEZA NÚCLEO: SUNNIX CORE ERP (El procesador central) */}
        <motion.g
          id="module-core"
          className="cursor-pointer"
          onMouseEnter={() => setActiveModule("core")}
          animate={{
            y: isExploded ? -15 : 0,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          {/* Cara izquierda */}
          <polygon points="250,260 300,290 300,250 250,220" fill="url(#isoGradCoreLeft)" />
          {/* Cara derecha */}
          <polygon points="300,290 350,260 350,220 300,250" fill="url(#isoGradCoreRight)" />
          {/* Cara superior */}
          <polygon points="300,190 350,220 300,250 250,220" fill="url(#isoGradCoreTop)" stroke="#4B5563" strokeWidth="1" />
          
          {/* Socket / Chip central luminoso */}
          <ellipse cx="300" cy="220" rx="16" ry="9" fill="#064E3B" stroke="#34D399" strokeWidth="1.5" />
          <ellipse cx="300" cy="220" rx="7" ry="4" fill="#6EE7B7" />
        </motion.g>

        {/* 3. MÓDULO 1: VENTAS & ARCA (Izquierda) */}
        <motion.g
          id="module-efact"
          className="cursor-pointer"
          onMouseEnter={() => setActiveModule("efact")}
          animate={{
            x: isExploded ? -45 : 0,
            y: isExploded ? -20 : 0,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 17 }}
        >
          {/* Sombra modular */}
          <polygon points="160,250 210,280 210,260 160,230" fill="#06080B" opacity={isExploded ? 0.3 : 0.8} />
          {/* Cara izquierda */}
          <polygon points="160,230 210,260 210,220 160,190" fill="#1E2430" />
          {/* Cara derecha */}
          <polygon points="210,260 260,230 260,190 210,220" fill="#283142" />
          {/* Cara superior */}
          <polygon points="210,180 260,210 210,240 160,210" fill="url(#isoGradCoreTop)" stroke="#374151" strokeWidth="1" />

          {/* Ranuras de servidor fiscal ARCA */}
          <line x1="175" y1="205" x2="195" y2="217" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="188" y1="197" x2="208" y2="209" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="200" y1="189" x2="220" y2="201" stroke="#0F172A" strokeWidth="2.5" />

          {/* LED de validación ARCA */}
          <circle cx="235" cy="218" r="3" fill="#34D399" />
        </motion.g>

        {/* 4. MÓDULO 2: STOCK & LOGÍSTICA (Derecha) */}
        <motion.g
          id="module-stock"
          className="cursor-pointer"
          onMouseEnter={() => setActiveModule("stock")}
          animate={{
            x: isExploded ? 45 : 0,
            y: isExploded ? -20 : 0,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 17 }}
        >
          {/* Cara izquierda */}
          <polygon points="340,230 390,260 390,220 340,190" fill="#1C222C" />
          {/* Cara derecha */}
          <polygon points="390,260 440,230 440,190 390,220" fill="#262F3D" />
          {/* Cara superior */}
          <polygon points="390,180 440,210 390,240 340,210" fill="url(#isoGradCoreTop)" stroke="#374151" strokeWidth="1" />

          {/* Bahías de almacenamiento / Stock */}
          <rect x="365" y="210" width="16" height="6" rx="1.5" transform="skewY(-18)" fill="#0F172A" stroke="#34D399" strokeWidth="0.8" />
          <circle cx="410" cy="215" r="2.5" fill="#38BDF8" />
          <circle cx="420" cy="221" r="2.5" fill="#34D399" />
        </motion.g>

        {/* 5. MÓDULO 3: RRHH & ASISTENCIA (Frontal Blanco con Sensores - Cita a EncryptaTech) */}
        <motion.g
          id="module-rrhh"
          className="cursor-pointer"
          onMouseEnter={() => setActiveModule("rrhh")}
          animate={{
            y: isExploded ? 35 : 0,
          }}
          transition={{ type: "spring", stiffness: 190, damping: 18 }}
        >
          {/* Cara izquierda */}
          <polygon points="250,320 300,350 300,320 250,290" fill="url(#isoGradWhiteLeft)" />
          {/* Cara derecha */}
          <polygon points="300,350 350,320 350,290 300,320" fill="url(#isoGradWhiteRight)" />
          {/* Cara superior (Blanco puro satinado) */}
          <polygon points="300,280 350,310 300,340 250,310" fill="url(#isoGradWhiteTop)" stroke="#E2E8F0" strokeWidth="1.5" />

          {/* 3 Lentes / Sensores biométricos oscuros (Control de asistencia & rostros) */}
          <ellipse cx="280" cy="305" rx="5.5" ry="3.5" fill="#0F172A" />
          <ellipse cx="300" cy="317" rx="5.5" ry="3.5" fill="#0F172A" />
          <ellipse cx="320" cy="303" rx="5.5" ry="3.5" fill="#0F172A" />
          {/* Reflejos de los sensores */}
          <circle cx="279" cy="304" r="1.5" fill="#38BDF8" opacity="0.9" />
          <circle cx="299" cy="316" r="1.5" fill="#34D399" opacity="0.9" />
          <circle cx="319" cy="302" r="1.5" fill="#38BDF8" opacity="0.9" />
        </motion.g>

        {/* 6. MÓDULO 4: SUNNIX BI & AI (Flotante superior en eje Z) */}
        <motion.g
          id="module-bi"
          className="cursor-pointer"
          onMouseEnter={() => setActiveModule("bi")}
          animate={{
            y: isExploded ? -65 : -10,
          }}
          transition={{ type: "spring", stiffness: 170, damping: 16 }}
        >
          {/* Cara izquierda */}
          <polygon points="275,155 300,170 300,155 275,140" fill="#283243" />
          {/* Cara derecha */}
          <polygon points="300,170 325,155 325,140 300,155" fill="#344157" />
          {/* Cara superior */}
          <polygon points="300,130 325,145 300,160 275,145" fill="url(#isoGradMint)" stroke="#A7F3D0" strokeWidth="1" />
          
          {/* Punto de emisión lumínico */}
          <circle cx="300" cy="145" r="3" fill="#FFFFFF" />
        </motion.g>
      </motion.svg>

      {/* TARJETA DINÁMICA INFORMATIVA DEL MÓDULO SELECCIONADO */}
      <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-slate-950/85 backdrop-blur-md border border-slate-700/80 rounded-xl p-3.5 shadow-2xl z-20 transition-all">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400 mt-0.5">
            <ActiveIcon className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white truncate">
                {activeData.name}
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 uppercase tracking-wider shrink-0">
                {activeData.badge}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-snug line-clamp-2">
              {activeData.subtitle}
            </p>
          </div>
        </div>

        {/* Indicador de interacción */}
        <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {isExploded ? "Vista explosionada activa" : "Pasá el mouse para desarmar"}
          </span>
          <span className="text-slate-500">Arquitectura modular</span>
        </div>
      </div>
    </div>
  );
};

