import React from "react";
import { Hero } from "@/components/home/Hero";
import { ClientLogos } from "@/components/home/ClientLogos";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { UseCasesSection } from "@/components/home/UseCasesSection";
import { HowWeWork } from "@/components/home/HowWeWork";
import { AboutSection } from "@/components/home/AboutSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CaseStudies } from "@/components/home/CaseStudies";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { BlogSection } from "@/components/home/BlogSection";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuánto tiempo lleva implementar un sistema?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El tiempo promedio oscila entre 2 y 6 semanas dependiendo del volumen de datos y la cantidad de módulos. Implementamos un método ágil por etapas para que comiences a operar sin frenar tu empresa.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué información o accesos necesitan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Únicamente los maestros de clientes, proveedores, artículos y saldos iniciales (en Excel o base de datos previa), además de certificados fiscales de ARCA si corresponde facturación electrónica.",
      },
    },
    {
      "@type": "Question",
      name: "¿Quién es el dueño de los desarrollos?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vos. Todo lo que desarrollamos e integramos pertenece 100% a tu empresa. Proveemos documentación técnica completa y podés gestionar o evolucionar los sistemas con total autonomía.",
      },
    },
    {
      "@type": "Question",
      name: "¿Pueden integrarse con nuestras herramientas actuales?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Totalmente. Conectamos tus herramientas actuales mediante APIs y webhooks: canales de venta, CRMs, bancos como Banco Santander, relojes biométricos Hikvision y sistemas legados sin fricciones.",
      },
    },
    {
      "@type": "Question",
      name: "¿Ofrecen soporte y mantenimiento continuo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Todos nuestros planes contemplan soporte técnico directo, actualizaciones normativas obligatorias de ARCA y mejoras periódicas para garantizar estabilidad y rendimiento a largo plazo.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white w-full min-w-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. Hero Section with Background Video & Segmented Capsule */}
      <Hero />

      {/* 2. Social Proof / Official Client Brand Vectors */}
      <ClientLogos />

      {/* 3. Nuestras Soluciones (8 Cards + Bottom Banner) */}
      <SolutionsGrid />

      {/* 4. Casos de Uso / Soluciones Reales (6 Cards) */}
      <UseCasesSection />

      {/* 5. Cómo Trabajamos (4 Pasos + Connecting Arrow Pills) */}
      <HowWeWork />

      {/* 5.5. Sobre Nosotros (Human Trust, Leadership Quote & Staggered Photos) */}
      <AboutSection />

      {/* 6. Industrias (Dark Obsidian #000000 Section) */}
      <IndustriesSection />

      {/* 7. Casos de Éxito Reales (Pastel Stacked Cards 45%, 60%, 70%) */}
      <CaseStudies />

      {/* 8. Contacto / Solicitá tu Demo (3D Glass Domino Slabs with signature notch) */}
      <ContactSection />

      {/* 9. Preguntas Frecuentes (8 Accordion Pill Bars) */}
      <FaqSection />

      {/* 10. From our blog / Articles & insights (Grey #ECEFF3 with top & bottom cutouts) */}
      <BlogSection />
    </div>
  );
}
