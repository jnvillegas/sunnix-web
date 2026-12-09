"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

interface SolutionItem {
  id: string;
  number: string;
  name: string;
  slug: string;
  description: string;
  visual: React.ReactNode;
}

const solutions: SolutionItem[] = [
  {
    id: "erp",
    number: "01",
    name: "ERP",
    slug: "sunnix-erp",
    description:
      "Gestión integral de compras, stock, ventas y finanzas en un solo sistema.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="14"
          width="180"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <path
          d="M20 24C20 18.4772 24.4772 14 30 14H60V116H30C24.4772 116 20 111.523 20 106V24Z"
          fill="#071318"
        />
        <rect x="29" y="26" width="22" height="5" rx="2.5" fill="#10B981" />
        <rect x="29" y="40" width="18" height="3.5" rx="1.75" fill="#334155" />
        <rect x="29" y="50" width="21" height="3.5" rx="1.75" fill="#334155" />
        <rect x="29" y="60" width="15" height="3.5" rx="1.75" fill="#334155" />
        <rect x="29" y="70" width="19" height="3.5" rx="1.75" fill="#334155" />
        <g className="sol-lift">
          <rect
            x="70"
            y="24"
            width="56"
            height="24"
            rx="5"
            fill="#F0FDF9"
            stroke="#1E7B75"
            strokeOpacity="0.25"
            strokeWidth="0.9"
          />
          <rect x="76" y="30" width="22" height="3" rx="1.5" fill="#64748B" />
          <rect x="76" y="37" width="34" height="5" rx="2" fill="#071318" />
        </g>
        <rect
          x="134"
          y="24"
          width="56"
          height="24"
          rx="5"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="0.9"
        />
        <rect x="140" y="30" width="24" height="3" rx="1.5" fill="#94A3B8" />
        <rect x="140" y="37" width="30" height="5" rx="2" fill="#0284C7" />
        <g className="sol-row sol-row-1">
          <rect x="70" y="58" width="120" height="12" rx="4" fill="#F8FAFC" />
          <circle
            cx="78"
            cy="64"
            r="2.5"
            fill="#10B981"
            className="sunnix-svg-dot-live"
          />
          <rect x="86" y="62.2" width="44" height="3.5" rx="1.75" fill="#334155" />
          <rect x="164" y="62.2" width="18" height="3.5" rx="1.75" fill="#1E7B75" />
        </g>
        <g className="sol-row sol-row-2">
          <rect x="70" y="75" width="120" height="12" rx="4" fill="#F8FAFC" />
          <circle cx="78" cy="81" r="2.5" fill="#0284C7" />
          <rect x="86" y="79.2" width="52" height="3.5" rx="1.75" fill="#64748B" />
          <rect x="164" y="79.2" width="18" height="3.5" rx="1.75" fill="#94A3B8" />
        </g>
        <g className="sol-row sol-row-3">
          <rect x="70" y="92" width="120" height="12" rx="4" fill="#F8FAFC" />
          <circle cx="78" cy="98" r="2.5" fill="#10B981" />
          <rect x="86" y="96.2" width="38" height="3.5" rx="1.75" fill="#64748B" />
          <rect x="164" y="96.2" width="18" height="3.5" rx="1.75" fill="#94A3B8" />
        </g>
      </svg>
    ),
  },
  {
    id: "tesoreria",
    number: "02",
    name: "Tesorería",
    slug: "sunnix-erp",
    description:
      "Control de caja, bancos, cheques y flujo financiero en tiempo real.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="14"
          width="180"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <rect x="32" y="24" width="46" height="4" rx="2" fill="#94A3B8" />
        <rect x="32" y="33" width="66" height="7" rx="3" fill="#071318" />
        <g className="sol-lift">
          <rect x="148" y="24" width="40" height="14" rx="7" fill="#EDF6F5" />
          <text
            x="168"
            y="33.5"
            textAnchor="middle"
            fill="#1E7B75"
            fontSize="7.5"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            +18.4%
          </text>
        </g>
        <line x1="32" y1="60" x2="188" y2="60" stroke="#F1F5F9" strokeWidth="1" />
        <line x1="32" y1="80" x2="188" y2="80" stroke="#F1F5F9" strokeWidth="1" />
        <line x1="32" y1="100" x2="188" y2="100" stroke="#E2E8F0" strokeWidth="1" />
        <path
          d="M32 94 C54 88, 66 72, 88 76 C110 80, 124 56, 148 58 C166 60, 174 48, 188 44 L188 100 L32 100 Z"
          fill="#10B981"
          fillOpacity="0.12"
        />
        <path
          d="M32 94 C54 88, 66 72, 88 76 C110 80, 124 56, 148 58 C166 60, 174 48, 188 44"
          stroke="#1E7B75"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="148"
          cy="58"
          r="3.5"
          fill="#FFFFFF"
          stroke="#1E7B75"
          strokeWidth="2"
        />
        <circle
          cx="188"
          cy="44"
          r="3.5"
          fill="#10B981"
          className="sunnix-svg-dot-live"
        />
      </svg>
    ),
  },
  {
    id: "efact",
    number: "03",
    name: "eFact",
    slug: "sunnix-efact",
    description:
      "Facturación electrónica ágil y segura, integrada nativamente con ARCA.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="44"
          y="12"
          width="132"
          height="106"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <rect x="56" y="24" width="44" height="6" rx="3" fill="#071318" />
        <rect
          x="132"
          y="22"
          width="32"
          height="12"
          rx="4"
          fill="#EDF6F5"
          stroke="#1E7B75"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
        <text
          x="148"
          y="30.5"
          textAnchor="middle"
          fill="#1E7B75"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          ARCA
        </text>
        <line x1="56" y1="42" x2="164" y2="42" stroke="#E2E8F0" strokeWidth="0.9" />
        <rect x="56" y="51" width="64" height="4" rx="2" fill="#475569" />
        <rect x="142" y="51" width="22" height="4" rx="2" fill="#071318" />
        <rect x="56" y="63" width="52" height="4" rx="2" fill="#94A3B8" />
        <rect x="142" y="63" width="22" height="4" rx="2" fill="#64748B" />
        <rect x="56" y="75" width="58" height="4" rx="2" fill="#94A3B8" />
        <rect x="142" y="75" width="22" height="4" rx="2" fill="#64748B" />
        <rect
          x="56"
          y="89"
          width="18"
          height="18"
          rx="3"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        <rect x="60" y="93" width="4" height="4" fill="#071318" />
        <rect x="66" y="93" width="4" height="4" fill="#071318" />
        <rect x="60" y="99" width="4" height="4" fill="#071318" />
        <rect x="66" y="99" width="4" height="4" fill="#1E7B75" />
        <g className="sol-stamp">
          <circle cx="154" cy="98" r="11" fill="#1E7B75" />
          <path
            d="M149.5 98.2L152.5 101.2L158.8 94.8"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
  },
  {
    id: "rrhh",
    number: "04",
    name: "RRHH",
    slug: "sunnix-rrhh",
    description:
      "Gestión de personal, legajos digitales, ausencias y novedades.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="24"
          y="14"
          width="172"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        {[
          { y: 26, nameW: 54, roleW: 36, dot: "#10B981", pill: "#EDF6F5", pillW: 34 },
          { y: 55, nameW: 62, roleW: 42, dot: "#10B981", pill: "#EDF6F5", pillW: 34 },
          { y: 84, nameW: 48, roleW: 34, dot: "#0284C7", pill: "#F0F9FF", pillW: 34 },
        ].map((row, idx) => (
          <g key={idx} className={`sol-row sol-row-${idx + 1}`}>
            <rect
              x="34"
              y={row.y}
              width="152"
              height="22"
              rx="6"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="0.75"
            />
            <circle cx="47" cy={row.y + 11} r="6.5" fill="#E2E8F0" />
            <circle cx="47" cy={row.y + 9.2} r="2.2" fill="#64748B" />
            <path
              d={`M43 ${row.y + 15.2}C43.8 ${row.y + 13} 50.2 ${row.y + 13} 51 ${row.y + 15.2}`}
              stroke="#64748B"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <rect
              x="60"
              y={row.y + 6.5}
              width={row.nameW}
              height="3.5"
              rx="1.75"
              fill="#0F172A"
            />
            <rect
              x="60"
              y={row.y + 12.5}
              width={row.roleW}
              height="3"
              rx="1.5"
              fill="#94A3B8"
            />
            <rect
              x="144"
              y={row.y + 6}
              width={row.pillW}
              height="10"
              rx="5"
              fill={row.pill}
            />
            <circle
              cx="151"
              cy={row.y + 11}
              r="2"
              fill={row.dot}
              className={idx === 0 ? "sunnix-svg-dot-live" : undefined}
            />
            <rect
              x="156"
              y={row.y + 9.5}
              width="16"
              height="3"
              rx="1.5"
              fill={row.dot}
              fillOpacity="0.65"
            />
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: "crm",
    number: "05",
    name: "CRM",
    slug: "sunnix-crm",
    description:
      "Centralizá tus clientes, oportunidades y actividades comerciales.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="14"
          width="180"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        {[
          { x: 30, dot: "#94A3B8", cards: 2 },
          { x: 86, dot: "#0284C7", cards: 2 },
          { x: 142, dot: "#1E7B75", cards: 1, highlight: true },
        ].map((col, idx) => (
          <g key={idx}>
            <rect x={col.x} y="24" width="48" height="82" rx="6" fill="#F8FAFC" />
            <circle cx={col.x + 8} cy="32" r="2.2" fill={col.dot} />
            <rect
              x={col.x + 14}
              y="30.5"
              width="22"
              height="3"
              rx="1.5"
              fill="#64748B"
            />
            <g className={col.highlight ? "sol-lift" : undefined}>
              <rect
                x={col.x + 5}
                y="40"
                width="38"
                height="24"
                rx="4"
                fill={col.highlight ? "#EDF6F5" : "#FFFFFF"}
                stroke={col.highlight ? "#1E7B75" : "#E2E8F0"}
                strokeOpacity={col.highlight ? "0.45" : "1"}
                strokeWidth="0.9"
              />
              <rect
                x={col.x + 9}
                y="46"
                width="24"
                height="3"
                rx="1.5"
                fill="#0F172A"
              />
              <rect
                x={col.x + 9}
                y="53"
                width="16"
                height="3"
                rx="1.5"
                fill={col.highlight ? "#1E7B75" : "#94A3B8"}
              />
            </g>
            {col.cards === 2 && (
              <g>
                <rect
                  x={col.x + 5}
                  y="70"
                  width="38"
                  height="24"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="0.9"
                />
                <rect
                  x={col.x + 9}
                  y="76"
                  width="20"
                  height="3"
                  rx="1.5"
                  fill="#475569"
                />
                <rect
                  x={col.x + 9}
                  y="83"
                  width="26"
                  height="3"
                  rx="1.5"
                  fill="#CBD5E1"
                />
              </g>
            )}
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: "bi",
    number: "06",
    name: "BI",
    slug: "sunnix-bi",
    description:
      "Convertí tus datos en decisiones estratégicas con tableros en vivo.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="14"
          width="180"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <line
          x1="34"
          y1="42"
          x2="186"
          y2="42"
          stroke="#F1F5F9"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="34"
          y1="68"
          x2="186"
          y2="68"
          stroke="#F1F5F9"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line x1="34" y1="96" x2="186" y2="96" stroke="#CBD5E1" strokeWidth="1" />
        {[
          { x: 42, h1: 28, h2: 18 },
          { x: 70, h1: 42, h2: 28 },
          { x: 98, h1: 36, h2: 24 },
          { x: 126, h1: 54, h2: 36 },
          { x: 154, h1: 64, h2: 44 },
        ].map((b, i) => (
          <g key={i}>
            <rect
              x={b.x}
              y={96 - b.h1}
              width="10"
              height={b.h1}
              rx="3"
              fill="#1E7B75"
              className="sol-bar"
              style={{ transitionDelay: `${i * 45}ms` }}
            />
            <rect
              x={b.x + 12}
              y={96 - b.h2}
              width="10"
              height={b.h2}
              rx="3"
              fill="#0284C7"
              fillOpacity="0.35"
              className="sol-bar"
              style={{ transitionDelay: `${i * 45 + 30}ms` }}
            />
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: "ia",
    number: "07",
    name: "IA",
    slug: "sunnix-ai",
    description:
      "Automatizá procesos y potenciá tu operación con Inteligencia Artificial.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="14"
          width="180"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <path
          d="M62 46 H86 C92 46 92 65 98 65"
          stroke="#CBD5E1"
          strokeWidth="1.4"
        />
        <path
          d="M62 84 H86 C92 84 92 65 98 65"
          stroke="#CBD5E1"
          strokeWidth="1.4"
        />
        <path
          d="M124 65 H156"
          stroke="#1E7B75"
          strokeWidth="1.8"
          className="sol-flow-line"
        />
        <rect
          x="34"
          y="36"
          width="28"
          height="20"
          rx="5"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <rect x="41" y="44.5" width="14" height="3" rx="1.5" fill="#64748B" />
        <rect
          x="34"
          y="74"
          width="28"
          height="20"
          rx="5"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <rect x="41" y="82.5" width="14" height="3" rx="1.5" fill="#64748B" />
        <rect x="96" y="51" width="28" height="28" rx="8" fill="#071318" />
        <path
          d="M110 58L111.8 63.2L117 65L111.8 66.8L110 72L108.2 66.8L103 65L108.2 63.2L110 58Z"
          fill="#10B981"
          className="sol-spark"
        />
        <g className="sol-stamp">
          <rect
            x="156"
            y="50"
            width="32"
            height="30"
            rx="6"
            fill="#EDF6F5"
            stroke="#1E7B75"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle cx="172" cy="65" r="7" fill="#1E7B75" />
          <path
            d="M169 65.2L171.1 67.3L175.3 63"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    ),
  },
  {
    id: "web",
    number: "08",
    name: "Desarrollo Web",
    slug: "sunnix-web",
    description:
      "Portales y tiendas a medida conectadas en tiempo real a tu ERP.",
    visual: (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="14"
          width="180"
          height="102"
          rx="10"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <path
          d="M20 24C20 18.4772 24.4772 14 30 14H190C195.523 14 200 18.4772 200 24V30H20V24Z"
          fill="#071318"
        />
        <circle
          cx="31"
          cy="22"
          r="2.2"
          fill="#10B981"
          className="sunnix-svg-dot-live"
        />
        <circle cx="39" cy="22" r="2.2" fill="#0EA5E9" />
        <circle cx="47" cy="22" r="2.2" fill="#475569" />
        <rect x="32" y="42" width="66" height="6" rx="3" fill="#0F172A" />
        <rect x="32" y="53" width="52" height="4" rx="2" fill="#94A3B8" />
        <rect
          x="32"
          y="65"
          width="36"
          height="12"
          rx="4"
          fill="#1E7B75"
          className="sol-lift"
        />
        <g className="sol-lift">
          <rect
            x="112"
            y="40"
            width="76"
            height="42"
            rx="6"
            fill="#EDF6F5"
            stroke="#1E7B75"
            strokeOpacity="0.25"
            strokeWidth="0.9"
          />
          <circle
            cx="150"
            cy="61"
            r="10"
            fill="#FFFFFF"
            stroke="#1E7B75"
            strokeWidth="1.4"
          />
          <path
            d="M146 61H154M150 57V65"
            stroke="#1E7B75"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
        <rect
          x="32"
          y="92"
          width="48"
          height="14"
          rx="4"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="0.8"
        />
        <rect
          x="86"
          y="92"
          width="48"
          height="14"
          rx="4"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="0.8"
        />
        <rect
          x="140"
          y="92"
          width="48"
          height="14"
          rx="4"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="0.8"
        />
      </svg>
    ),
  },
];

export const SolutionsGrid: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [visibleRange, setVisibleRange] = useState("01 – 04");
  const [isDesktop, setIsDesktop] = useState(false);
  const [desktopCardWidth, setDesktopCardWidth] = useState<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const measureAndSync = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const bar = progressBarRef.current;
      if (!section || !viewport || !track) return;

      const desktop = window.innerWidth >= 1024;
      setIsDesktop((prev) => (prev === desktop ? prev : desktop));

      if (!desktop) {
        setDesktopCardWidth(null);
        track.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const gap = 20;
      const vpWidth = viewport.clientWidth;
      const cardW = Math.floor((vpWidth - gap * 3) / 4);
      if (cardW > 180) {
        setDesktopCardWidth((prev) => (prev === cardW ? prev : cardW));
      }

      const rect = section.getBoundingClientRect();
      const stickyTop = 84;
      const scrollable = Math.max(
        1,
        section.offsetHeight - window.innerHeight + stickyTop
      );
      const progress = Math.min(1, Math.max(0, (stickyTop - rect.top) / scrollable));

      const totalTrackWidth = cardW * solutions.length + gap * (solutions.length - 1);
      const maxTranslate = Math.max(0, totalTrackWidth - vpWidth);
      const translateX = progress * maxTranslate;
      track.style.transform = `translate3d(${-translateX}px, 0, 0)`;

      if (bar) {
        bar.style.width = `${Math.max(12, progress * 100)}%`;
      }

      const startIdx = Math.min(5, Math.round(progress * 4) + 1);
      const endIdx = Math.min(8, startIdx + 3);
      const nextRange = `${String(startIdx).padStart(2, "0")} – ${String(endIdx).padStart(2, "0")}`;
      setVisibleRange((prev) => (prev === nextRange ? prev : nextRange));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measureAndSync);
    };

    const ro = new ResizeObserver(onScroll);
    if (viewportRef.current) ro.observe(viewportRef.current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    measureAndSync();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="soluciones"
      className="relative w-full min-w-0"
      style={isDesktop ? { height: "210vh" } : undefined}
    >
      {/* Sticky Desktop Viewport (pins cleanly while vertical scroll drives horizontal 01-04 -> 05-08) */}
      <div
        className="pt-10 pb-16 lg:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        style={
          isDesktop
            ? {
                position: "sticky",
                top: 84,
                height: "calc(100vh - 84px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }
            : undefined
        }
      >
        {/* Section Header */}
        <Reveal className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
            <span className="text-[13px] font-medium text-slate-600">
              Nuestras soluciones
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.12] mb-3">
            Todo lo que tu empresa necesita, en un solo lugar
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl leading-relaxed">
            Módulos integrables en orden de adopción: empezá por tu núcleo
            operativo y escalá a medida que crece tu negocio.
          </p>
        </Reveal>

        {/* 4-Card Framed Viewport (zero cut-off 5th card on desktop; native swipe on mobile) */}
        <div
          ref={viewportRef}
          className="relative w-full overflow-x-auto lg:overflow-hidden pb-3 lg:pb-2 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div
            ref={trackRef}
            className="flex gap-5 will-change-transform snap-x snap-mandatory lg:snap-none"
          >
            {solutions.map((item) => (
              <Link
                key={item.id}
                href={`/soluciones/${item.slug}`}
                style={
                  desktopCardWidth
                    ? { width: desktopCardWidth, minWidth: desktopCardWidth }
                    : undefined
                }
                className="sol-card group relative w-[280px] sm:w-[295px] h-[430px] shrink-0 snap-start transition-[transform,filter] duration-300 hover:-translate-y-1 hover:drop-shadow-[0_14px_26px_rgba(7,19,24,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7B75]/40 rounded-[20px]"
              >
                {/* 1px Clipped Border Shell following exact vamtam-cp-bot-left-sm contour */}
                <div className="w-full h-full vamtam-cp-bot-left-sm bg-slate-200/85 group-hover:bg-[#1E7B75]/40 p-[1px] transition-colors duration-300">
                  <div className="w-full h-full vamtam-cp-bot-left-sm bg-[#F7FAFA] group-hover:bg-[#F1F8F7] transition-colors duration-300 p-4 pb-16 flex flex-col">
                    {/* Top Micro-UI Vector Canvas with Hierarchical Index Badge */}
                    <div className="relative w-full h-[218px] rounded-[14px] bg-gradient-to-b from-[#EDF6F5] via-[#F4FAF9] to-[#F8FAFC] border border-slate-200/60 p-3 flex items-center justify-center mb-5 overflow-hidden group-hover:scale-[1.015] transition-transform duration-300">
                      <span className="absolute top-2.5 left-3 z-10 text-[11px] font-semibold tabular-nums text-[#1E7B75]/80">
                        {item.number}
                      </span>
                      {item.visual}
                    </div>

                    {/* Card Copy */}
                    <h3 className="text-[19px] font-medium text-[#111827] tracking-[-0.015em] mb-2 group-hover:text-[#1E7B75] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-[13.5px] text-slate-500 leading-[1.55]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Signature Arrow Nestled Cleanly in the Open Bottom-Left Notch */}
                <div
                  className="absolute bottom-0 left-0 w-[96px] h-[34px] flex items-center justify-center pointer-events-none"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4 text-slate-800 group-hover:text-[#1E7B75] group-hover:translate-x-1 transition-[color,transform] duration-200 stroke-[2]" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Scroll-Synced Progress Indicator */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-[3px] w-[180px] rounded-full bg-slate-200/80 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full rounded-full bg-[#1E7B75]"
                style={{ width: "12%" }}
              />
            </div>
            <span className="text-[11px] font-medium text-slate-500 tabular-nums">
              8 módulos integrables
            </span>
          </div>

          <span className="hidden lg:inline-block text-[11px] font-medium text-slate-400 tabular-nums">
            Mostrando {visibleRange} · Scrolleá para recorrer
          </span>
        </div>
      </div>
    </section>
  );
};
