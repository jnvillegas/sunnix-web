import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface SolutionItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  badge?: string;
  isPopular?: boolean;
}

export interface WorkflowItem {
  title: string;
  description: string;
  href?: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
  stats?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  description: string;
  highlightColor?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProductModule {
  id: string;
  name: string;
  features: string[];
}

export interface ProductDetail {
  slug: string;
  title: string;
  hero: {
    badge: string;
    headline: string;
    description: string;
    mockup_image: string;
  };
  value_props: {
    title: string;
    checklist: string[];
  };
  modules: ProductModule[];
  implementation_steps: {
    step: string;
    name: string;
  }[];
  integrations: string[];
}
