import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artículo no encontrado | Sunnix Software" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `https://sunnixsoft.com/blog/${post.slug}`,
      publishedTime: `${post.date}T12:00:00Z`,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#111827]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function renderMarkdown(content: string): React.ReactNode {
  const blocks = content.split(/\n\n+/);

  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="text-2xl sm:text-[26px] font-medium text-[#111827] tracking-[-0.025em] leading-snug mt-10 mb-4"
        >
          {trimmed.slice(3)}
        </h2>
      );
    }

    if (trimmed.startsWith("### ")) {
      return (
        <h3
          key={index}
          className="text-xl font-medium text-[#111827] tracking-[-0.02em] mt-8 mb-3"
        >
          {trimmed.slice(4)}
        </h3>
      );
    }

    const lines = trimmed.split("\n");
    if (lines.every((l) => l.trim().startsWith("- "))) {
      return (
        <ul
          key={index}
          className="space-y-3 my-5 pl-5 list-disc marker:text-[#1E7B75] text-[15.5px] text-slate-700 leading-relaxed"
        >
          {lines.map((line, i) => (
            <li key={i}>{renderInlineFormatting(line.trim().slice(2))}</li>
          ))}
        </ul>
      );
    }

    if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
      return (
        <ol
          key={index}
          className="space-y-3 my-5 pl-5 list-decimal marker:text-[#1E7B75] marker:font-semibold text-[15.5px] text-slate-700 leading-relaxed"
        >
          {lines.map((line, i) => (
            <li key={i}>
              {renderInlineFormatting(line.trim().replace(/^\d+\.\s+/, ""))}
            </li>
          ))}
        </ol>
      );
    }

    return (
      <p
        key={index}
        className="text-[15.5px] sm:text-base text-slate-700 leading-[1.75] my-4"
      >
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `https://sunnixsoft.com${post.image}`,
    datePublished: `${post.date}T12:00:00Z`,
    inLanguage: "es-AR",
    author: {
      "@type": "Organization",
      name: "Sunnix Software",
      url: "https://sunnixsoft.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Sunnix Software",
      logo: {
        "@type": "ImageObject",
        url: "https://sunnixsoft.com/images/logo_sunnix.png",
      },
    },
    mainEntityOfPage: `https://sunnixsoft.com/blog/${post.slug}`,
  };

  return (
    <article className="bg-white min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500 hover:text-[#1E7B75] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Todos los artículos</span>
        </Link>

        {/* Meta & Title */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EDF6F5] text-[#1E7B75] text-[11px] font-semibold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-xs text-slate-500">
              {formatPostDate(post.date)} · Lectura de {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-medium text-[#111827] tracking-[-0.03em] leading-[1.14] mb-4">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Cover Image */}
        <div className="relative w-full h-[320px] sm:h-[440px] rounded-[24px] overflow-hidden bg-slate-100 mb-10">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="max-w-none">{renderMarkdown(post.content)}</div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-[24px] bg-[#071318] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] mb-2">
              ¿Querés aplicar esto en tu empresa?
            </h3>
            <p className="text-sm text-slate-300 max-w-md">
              Conversemos sobre tu operación y armemos un plan concreto con
              Sunnix.
            </p>
          </div>
          <Link
            href="/#contacto"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1E7B75] hover:bg-[#17635E] text-white text-sm font-medium shrink-0 transition-colors"
          >
            <span>Solicitar demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
