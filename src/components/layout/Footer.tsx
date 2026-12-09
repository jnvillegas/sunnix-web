"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail, Phone } from "lucide-react";

export const Footer: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent =
        scrollHeight > 0
          ? Math.min(100, Math.round((scrollY / scrollHeight) * 100))
          : 0;
      setScrollPercent(percent);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#071318] text-white overflow-hidden border-t border-[#16303B]">
      {/* Signature Halftone Bottom Dot-Fade Accent */}
      <div
        className="sunnix-dot-fade opacity-75"
        style={{ height: 110 }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-20 sm:pb-24">
        {/* Main Grid: Brand + Headline + Contact | Navigation Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (Span 6): Logo, Headline & Direct Contact */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            <Link
              href="/"
              className="inline-flex items-center mb-6 focus:outline-none w-fit"
            >
              <div className="relative h-7 w-28">
                <Image
                  src="/images/logo_sunnix.png"
                  alt="Sunnix Software"
                  fill
                  sizes="112px"
                  className="object-contain object-left brightness-125"
                  priority={false}
                />
              </div>
            </Link>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-medium text-white tracking-[-0.03em] leading-[1.16] max-w-md mb-7">
              Impulsando el crecimiento con tecnología inteligente.
            </h2>

            {/* Direct Contact Links */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
              <a
                href="tel:+543813045007"
                className="group flex items-center gap-3 text-white hover:text-emerald-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-emerald-400/40 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-400">
                    Atención comercial
                  </div>
                  <div className="text-sm font-medium whitespace-nowrap">
                    +54 381 304-5007
                  </div>
                </div>
              </a>

              <a
                href="mailto:hola@sunnixsoft.com"
                className="group flex items-center gap-3 text-white hover:text-emerald-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-emerald-400/40 flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-400">
                    Escribinos
                  </div>
                  <div className="text-sm font-medium whitespace-nowrap">
                    hola@sunnixsoft.com
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Columns (Span 6): Empresa, Soluciones & Recursos */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Empresa */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Empresa
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/#nosotros"
                    className="hover:text-white transition-colors"
                  >
                    Nosotros
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#casos"
                    className="hover:text-white transition-colors"
                  >
                    Casos de éxito
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-white transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#contacto"
                    className="hover:text-white transition-colors"
                  >
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            {/* Soluciones */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Soluciones
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/soluciones/sunnix-erp"
                    className="hover:text-white transition-colors"
                  >
                    Sunnix ERP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/soluciones/sunnix-efact"
                    className="hover:text-white transition-colors"
                  >
                    Facturación ARCA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/soluciones/sunnix-rrhh"
                    className="hover:text-white transition-colors"
                  >
                    RRHH y Nómina
                  </Link>
                </li>
                <li>
                  <Link
                    href="/soluciones/sunnix-ai"
                    className="hover:text-white transition-colors"
                  >
                    IA y Automatización
                  </Link>
                </li>
                <li>
                  <Link
                    href="/soluciones/sunnix-web"
                    className="hover:text-white transition-colors"
                  >
                    Sunnix Web
                  </Link>
                </li>
              </ul>
            </div>

            {/* Recursos & IA */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Recursos
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/#faq"
                    className="hover:text-white transition-colors"
                  >
                    Preguntas frecuentes
                  </Link>
                </li>
                <li>
                  <a
                    href="/llms.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-300 transition-colors font-mono text-xs"
                  >
                    llms.txt
                  </a>
                </li>
                <li>
                  <a
                    href="/llms-full.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-300 transition-colors font-mono text-xs"
                  >
                    llms-full.txt
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Clean Single Bottom Bar: Copyright + Legal + Social */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 sm:pr-16">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <p>© 2026 Sunnix Software · Tucumán, Argentina.</p>
            <Link
              href="/#contacto"
              className="hover:text-white transition-colors"
            >
              Privacidad
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/sunnixsoft/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-[#1E7B75] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all"
              aria-label="Instagram de Sunnix Software"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://wa.me/5493813045007"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-[#1E7B75] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all"
              aria-label="WhatsApp de Sunnix Software"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 448 512">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Scroll To Top Button (Sunnix Teal, zero legacy lime) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-hidden={scrollPercent <= 8}
        tabIndex={scrollPercent > 8 ? 0 : -1}
        className={`fixed bottom-8 right-6 sm:right-10 z-50 w-11 h-11 rounded-full bg-[#1E7B75] hover:bg-[#17635E] text-white border border-white/15 flex items-center justify-center shadow-lg transition-[opacity,transform,background-color] duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
          scrollPercent > 8
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none translate-y-3"
        }`}
        aria-label="Volver arriba"
      >
        <ArrowUp className="w-4 h-4 stroke-[2.2]" />
      </button>
    </footer>
  );
};
