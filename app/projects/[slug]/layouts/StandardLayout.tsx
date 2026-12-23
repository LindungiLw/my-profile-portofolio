// app/projects/[slug]/layouts/StandardLayout.tsx
"use client";

import React from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { BackButton } from "../components/BackButton";

export default function StandardLayout({ p }: { p: Project }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen text-textMuted px-5 py-10 md:px-12 lg:px-20 lg:py-16">
      <div className="max-w-4xl mx-auto">
        <BackButton fallbackHref="/#projects" />

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-textMain mb-8 leading-tight">
          {p.title}
        </h1>

        {p.image && (
          <div className="mb-10 rounded-2xl glass-panel p-2 overflow-hidden">
            <Image
              src={p.image}
              alt={p.title}
              width={1200}
              height={750}
              sizes="(max-width: 1024px) 100vw, 896px"
              className="w-full h-auto object-cover rounded-xl"
            />
          </div>
        )}

        <section className="rounded-2xl glass-panel p-6 md:p-8">
          <h2 className="text-textMain font-mono text-xs mb-4 uppercase tracking-wider font-semibold">
            {t("caseStudy.overview")}
          </h2>
          <p className="text-base md:text-lg text-textMuted leading-relaxed">
            {p.longDescription ?? p.shortDescription}
          </p>
        </section>
      </div>
    </div>
  );
}
