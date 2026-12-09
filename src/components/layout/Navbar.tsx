"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { MegaMenu } from "./MegaMenu";
import { SOLUTIONS_LIST } from "@/lib/constants";

export const Navbar: React.FC = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isScrolled
          ? "pt-2.5 pb-2 px-4 sm:px-6"
          : "pt-4 sm:pt-6 pb-2 px-4 sm:px-8 lg:px-12"
      }`}
    >
      {/* Dynamic Floating Pill Bar: Wide at top, compact floating capsule when scrolled */}
      <div
        className={`mx-auto bg-white/95 backdrop-blur-xl rounded-full border border-slate-200/80 flex items-center justify-between transition-all duration-300 ease-out ${
          isScrolled
            ? "max-w-5xl lg:max-w-6xl px-4 sm:px-6 py-2 shadow-[0_6px_25px_rgba(0,0,0,0.08)]"
            : "w-full max-w-[1536px] px-6 sm:px-8 py-3 sm:py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.04)]"
        }`}
      >
        {/* Left: Brand Official Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group shrink-0 focus:outline-none"
          onClick={() => setIsMegaMenuOpen(false)}
        >
          <div className="relative h-8 w-32 sm:w-36">
            <Image
              src="/images/logo_sunnix.png"
              alt="SUNNIX"
              fill
              sizes="144px"
              priority
              className="object-contain object-left group-hover:scale-102 transition-transform duration-200"
            />
          </div>
        </Link>

        {/* Center: Desktop Navigation Links with subtle Chevrons */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {/* Servicios Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
          >
            <button
              type="button"
              onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
              className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                isMegaMenuOpen
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/70"
              }`}
              aria-expanded={isMegaMenuOpen}
            >
              <span>Servicios</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isMegaMenuOpen ? "rotate-180 text-violet-600" : "text-slate-400"
                }`}
              />
            </button>
          </div>

          <Link
            href="/#industrias"
            onClick={() => setIsMegaMenuOpen(false)}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 transition-all"
          >
            <span>Industrias</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <Link
            href="/#como-trabajamos"
            onClick={() => setIsMegaMenuOpen(false)}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 transition-all"
          >
            <span>Nosotros</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <Link
            href="/#casos"
            onClick={() => setIsMegaMenuOpen(false)}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 transition-all"
          >
            <span>Recursos</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          <Link
            href="/#contacto"
            onClick={() => setIsMegaMenuOpen(false)}
            className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100/70 transition-all"
          >
            Contacto
          </Link>
        </nav>

        {/* Right: Black Pill Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contacto"
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#000000] hover:bg-slate-800 text-white font-medium text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow hover:scale-102 active:scale-100 transition-all duration-200 group"
          >
            <span>Reserva una llamada</span>
            <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
            aria-label="Menú"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      <MegaMenu
        isOpen={isMegaMenuOpen}
        onClose={() => setIsMegaMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 rounded-3xl border border-slate-200/80 bg-white/95 backdrop-blur-2xl p-5 space-y-4 shadow-2xl max-w-7xl mx-auto">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Inicio
            </Link>
            <Link
              href="/#industrias"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Industrias
            </Link>
            <Link
              href="/#como-trabajamos"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Nosotros
            </Link>
            <Link
              href="/#casos"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Recursos
            </Link>
            <Link
              href="/#contacto"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Contacto
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Soluciones Sunnix
            </div>
            <div className="grid grid-cols-1 gap-1 max-h-56 overflow-y-auto pr-1">
              {SOLUTIONS_LIST.map((item) => (
                <Link
                  key={item.id}
                  href={`/soluciones/${item.slug}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                >
                  <span>{item.name}</span>
                  <ArrowRight className="w-3 h-3 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/#contacto"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-[#000000] text-white font-medium text-sm py-3 rounded-full shadow"
            >
              <span>Solicitar una demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
