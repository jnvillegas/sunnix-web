"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface BlogAccordionProps {
  posts: BlogPost[];
}

export const BlogAccordion: React.FC<BlogAccordionProps> = ({ posts }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="blog-acc-grid">
      {posts.map((post, idx) => {
        const isActive = idx === activeIndex;
        const numberLabel = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={post.slug}
            onMouseEnter={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(idx);
              }
            }}
            className={`group blog-acc-card relative overflow-hidden rounded-[24px] vamtam-cp-bot-left-sm bg-[#071318] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7B75] ${
              isActive
                ? "blog-acc-active shadow-[0_20px_50px_rgba(7,19,24,0.16)]"
                : "shadow-[0_8px_24px_rgba(7,19,24,0.08)]"
            }`}
          >
            {/* Full-Bleed Editorial Photo */}
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={`object-cover transition-transform duration-700 ease-out ${
                isActive ? "scale-100" : "scale-105"
              }`}
              priority={false}
            />

            {/* Dynamic Scrim */}
            <div
              className={`absolute inset-0 transition-all duration-500 pointer-events-none ${
                isActive
                  ? "bg-gradient-to-t from-[#071318]/92 via-[#071318]/45 to-[#071318]/10"
                  : "bg-[#071318]/48 backdrop-blur-[1.5px] group-hover:bg-[#071318]/36"
              }`}
              aria-hidden="true"
            />

            {/* Top-left Index Number */}
            <span
              className={`absolute top-5 left-5 z-10 text-xs font-semibold tabular-nums tracking-wider transition-opacity duration-300 ${
                isActive ? "text-white/75" : "text-white"
              }`}
            >
              {numberLabel}
            </span>

            {/* Collapsed Vertical Label (Desktop only) */}
            <div
              className={`hidden lg:flex absolute inset-x-0 bottom-12 top-14 z-10 items-end justify-center pointer-events-none transition-opacity duration-300 ${
                isActive ? "opacity-0" : "opacity-100"
              }`}
            >
              <span
                className="text-white/95 text-[15px] font-medium tracking-tight whitespace-nowrap select-none"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                {post.category}
              </span>
            </div>

            {/* Expanded Content Overlay (cleared past bottom-left notch) */}
            <div
              className={`absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 pl-10 sm:pl-12 pb-8 flex flex-col justify-end transition-all duration-400 ${
                isActive
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-100 lg:opacity-0 lg:translate-y-3 lg:pointer-events-none"
              }`}
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10.5px] font-semibold uppercase tracking-wider text-white">
                  {post.category}
                </span>
                <span className="text-xs text-slate-300/90">
                  {post.readTime}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-medium text-white tracking-[-0.025em] leading-snug max-w-xl mb-2.5">
                {post.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-lg line-clamp-2 mb-5">
                {post.excerpt}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-white hover:text-emerald-300 transition-colors w-fit group/cta"
              >
                <span>Leer más</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#071318] group-hover/cta:bg-[#1E7B75] group-hover/cta:text-white flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-0.5 transition-transform stroke-[2.2]" />
                </span>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};
