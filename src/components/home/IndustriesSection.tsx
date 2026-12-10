"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

interface IndustryItem {
  id: string;
  title: string;
  excerpt: React.ReactNode;
  image: string;
  href: string;
}

const industriesList: IndustryItem[] = [
  {
    id: "industria",
    title: "Industria",
    excerpt: "Controlá tu producción, stock y costos en un solo sistema.",
    image: "/images/industries/industria-ar.jpg",
    href: "https://sunnixsoft.com/industries/saas/",
  },
  {
    id: "comercio",
    title: "Comercio",
    excerpt: "Centralizá tus ventas, stock y canales de manera simple y eficiente.",
    image: "/images/industries/comercio-ar.jpg",
    href: "https://sunnixsoft.com/industries/ecommerce/",
  },
  {
    id: "servicios",
    title: "Servicios",
    excerpt: "Gestioná proyectos, equipos y clientes con total visibilidad.",
    image: "/images/industries/servicios-ar.jpg",
    href: "https://sunnixsoft.com/industries/agency/",
  },
  {
    id: "salud",
    title: "Salud",
    excerpt: "Optimizá la gestión de pacientes, turnos y recursos.",
    image: "/images/industries/salud-ar.jpg",
    href: "https://sunnixsoft.com/industries/healthcare/",
  },
  {
    id: "finanzas",
    title: "Finanzas",
    excerpt: (
      <>
        Integrá tu información financiera y tomá mejores{" "}
        <span className="underline decoration-1 underline-offset-2">decisiones</span>.
      </>
    ),
    image: "/images/industries/finanzas-ar.jpg",
    href: "https://sunnixsoft.com/industries/financial/",
  },
];

export const IndustriesSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const firstCard = scrollContainerRef.current.querySelector<HTMLElement>("a");
      const scrollAmount = firstCard ? firstCard.offsetWidth + 20 : 320;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="industrias"
      className="relative bg-[#071318] text-white mt-0 sm:-mt-16 py-16 sm:pt-36 sm:pb-36 px-4 sm:px-6 lg:px-8 vamtam-cp-top-bot-left overflow-hidden z-10"
    >
      <div
        className="sunnix-dot-fade opacity-80"
        style={{ height: 120 }}
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal className="mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span className="text-[13px] font-medium text-slate-300">
              Industrias
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-medium text-white tracking-[-0.03em] leading-[1.12] mb-3">
            Soluciones pensadas para cada industria
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Adaptamos nuestra tecnología a las necesidades específicas de tu sector, para que puedas operar con más eficiencia y foco en lo importante.
          </p>
        </Reveal>

        {/* 5 Cards visible per view on xl desktop matching Sunnix live */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto pb-6 no-scrollbar scroll-smooth mb-10 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {industriesList.map((ind) => (
            <Link
              key={ind.id}
              href={ind.href}
              className="group relative flex-none w-[260px] sm:w-[290px] md:w-[calc(50%-10px)] lg:w-[calc(25%-15px)] xl:w-[calc(20%-16px)] h-[450px] overflow-hidden cursor-pointer block bg-[#0B1920] vamtam-cp-bot-left-sm snap-start"
            >
              {/* Full-bleed photography (static on hover matching live Sunnix) */}
              <Image
                src={ind.image}
                alt={ind.title}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 290px, (max-width: 1280px) 25vw, 20vw"
              />

              {/* Subtle top vignette for white title readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-transparent pointer-events-none z-[1]" />

              {/* Top Frosted Glass Container: blur(10px) + masked bottom fade + smooth hover expansion */}
              <div className="relative z-10 px-5 pt-5 pb-12 rounded-t-[20px]">
                {/* Masked Frosted Glass Blur Layer (expands smoothly with content height) */}
                <div
                  className="absolute inset-0 rounded-t-[20px] pointer-events-none"
                  style={{
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    backgroundColor: "rgba(7, 19, 24, 0.25)",
                    maskImage: "linear-gradient(to top, rgba(0, 0, 0, 0) 0%, #000000 32%)",
                    WebkitMaskImage: "linear-gradient(to top, rgba(0, 0, 0, 0) 0%, #000000 32%)",
                  }}
                  aria-hidden="true"
                />

                {/* Title (always visible) + Description (smooth reveal on hover) */}
                <div className="relative z-10">
                  <h4 className="text-[20px] font-medium text-white tracking-[-0.01em] leading-[1.35]">
                    {ind.title}
                  </h4>

                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                    <div className="overflow-hidden">
                      <p className="pt-2.5 text-[13.5px] text-[#FAF9F7]/90 leading-[1.45] font-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
                        {ind.excerpt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Bar matching Sunnix: Caption on left, Circle navigation arrows on right */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <p className="text-xs sm:text-[13px] text-slate-400">
            Trabajamos con empresas de todos los tamaños, en múltiples industrias.
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              className="w-10 h-10 rounded-full bg-[#0B1920] border border-[#16303B] text-white flex items-center justify-center hover:bg-[#16303B] active:scale-95 transition-all duration-200"
              aria-label="Anterior industria"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              className="w-10 h-10 rounded-full bg-[#0B1920] border border-[#16303B] text-white flex items-center justify-center hover:bg-[#16303B] active:scale-95 transition-all duration-200"
              aria-label="Siguiente industria"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
