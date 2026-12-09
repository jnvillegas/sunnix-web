import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductData } from "@/lib/mock-data";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductComparison } from "@/components/product/ProductComparison";
import { ModulesGrid } from "@/components/product/ModulesGrid";
import { ImplementationSteps } from "@/components/product/ImplementationSteps";
import { IntegrationsSection } from "@/components/product/IntegrationsSection";
import { ActionFlow } from "@/components/product/ActionFlow";
import { ContactSection } from "@/components/home/ContactSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductData(slug);

  return {
    title: `${product.title} | Software de Gestión Sunnix`,
    description: product.hero.description,
    openGraph: {
      title: `${product.title} | Software y Soluciones Sunnix`,
      description: product.hero.description,
    },
  };
}

export function generateStaticParams() {
  return [
    { slug: "sunnix-erp" },
    { slug: "sunnix-crm" },
    { slug: "sunnix-rrhh" },
    { slug: "sunnix-account" },
    { slug: "sunnix-web" },
    { slug: "sunnix-efact" },
    { slug: "sunnix-ai" },
    { slug: "sunnix-meli" },
    { slug: "sunnix-bi" },
  ];
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductData(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* 1. Product Hero */}
      <ProductHero product={product} />

      {/* 2. Interactive Navigation Tabs */}
      <ProductTabs />

      {/* 3. Why Sunnix [X]? Chaos vs Centralized Comparative */}
      <ProductComparison product={product} />

      {/* 4. Main Modules Grid (4x1) */}
      <ModulesGrid modules={product.modules} productTitle={product.title} />

      {/* 5. Implementation Steps (4 steps) */}
      <ImplementationSteps
        steps={product.implementation_steps}
        productTitle={product.title}
      />

      {/* 6. Compatible Integrations */}
      <IntegrationsSection
        integrations={product.integrations}
        productTitle={product.title}
      />

      {/* 7. Action Flow Diagram (3 columns: Inicio -> Proceso -> Resultado) */}
      <ActionFlow flow={product.action_flow} productTitle={product.title} />

      {/* 8. Contact & Demo Section */}
      <ContactSection />
    </div>
  );
}
