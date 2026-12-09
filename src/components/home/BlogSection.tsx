import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { BlogAccordion } from "./BlogAccordion";
import { Reveal } from "@/components/ui/Reveal";

export const BlogSection: React.FC = () => {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="relative z-10 bg-[#ECEFF3] vamtam-cp-top-only -mt-24 sm:-mt-26 pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
              <span className="text-[13px] font-medium text-slate-600">
                Recursos para crecer
              </span>
            </div>
            <h2
              id="blog-heading"
              className="text-3xl sm:text-4xl md:text-[44px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.12]"
            >
              Lo último en{" "}
              <span className="text-slate-500">nuestro blog</span>
            </h2>
          </div>

          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1E7B75] hover:bg-[#17635E] text-xs sm:text-sm font-medium text-white transition-colors duration-200 shadow-xs"
            >
              <span>Ver todos</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </Link>
          </div>
        </Reveal>

        {/* Interactive Horizontal Accordion with Sunnix Signature Bottom-Left Cutout */}
        <Reveal delay={90}>
          <BlogAccordion posts={posts} />
        </Reveal>
      </div>
    </section>
  );
};
