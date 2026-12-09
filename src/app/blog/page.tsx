import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Sunnix Software",
  description:
    "Guías prácticas sobre ERP, facturación electrónica ARCA, integraciones y analítica operativa para empresas.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#1E7B75] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>

        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E7B75]" />
            <span className="text-[13px] font-medium text-slate-600">
              Recursos Sunnix
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-medium text-[#111827] tracking-[-0.03em] leading-[1.1] mb-4">
            Artículos y novedades
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Ideas prácticas sobre sistemas de gestión, integración fiscal con
            ARCA y automatización operativa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E7B75] rounded-3xl"
            >
              <div className="relative w-full h-[380px] overflow-hidden rounded-[24px] vamtam-cp-bot-left-sm bg-slate-200">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 z-10 pointer-events-none">
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-semibold tracking-wider uppercase text-slate-800 shadow-xs">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="pt-5 px-1 flex-1 flex flex-col">
                <div className="text-xs text-slate-500 mb-2">
                  {formatPostDate(post.date)} · {post.readTime}
                </div>
                <h2 className="text-xl font-medium text-[#111827] group-hover:text-[#1E7B75] transition-colors tracking-[-0.02em] leading-snug mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E7B75]">
                  <span>Leer artículo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
