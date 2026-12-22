// app/projects/[slug]/layouts/MobileLayout.tsx
"use client";

import React from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { BackButton } from "../components/BackButton";

export default function MobileLayout({ p }: { p: Project }) {
  const { t } = useLanguage();

  return (
    <div className="bg-main min-h-screen text-textMuted px-5 py-10 md:px-12 lg:px-20 lg:py-16">
      <div className="max-w-4xl mx-auto">
        <BackButton labelSuffix="Mobile" fallbackHref="/#projects" />

        <p className="text-primary font-mono text-xs uppercase tracking-wider font-semibold mb-3">
          {p.overline}
          {p.date ? ` · ${p.date}` : ""}
        </p>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-textMain mb-8 leading-tight">
          {p.title}
        </h1>

        {((p.github && p.github !== "#") ||
          (p.external && p.external !== "#")) && (
          <div className="flex flex-wrap gap-3 mb-10 border-b border-surface-light pb-8">
            {p.external && p.external !== "#" && (
              <a
                href={p.external}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] text-white bg-primary hover:bg-secondary px-5 py-2.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                {t("caseStudy.liveSite")} ↗
              </a>
            )}
            {p.github && p.github !== "#" && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] text-textMain bg-main hover:bg-surface border border-[#A1A1AA] px-5 py-2.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                {t("caseStudy.sourceCode")} ↗
              </a>
            )}
          </div>
        )}

        {p.image && (
          <div className="mb-10 overflow-hidden border border-surface-light bg-surface">
            <Image
              src={p.image}
              alt={p.title}
              width={1200}
              height={750}
              sizes="(max-width: 1024px) 100vw, 896px"
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-surface-light pt-8">
          <div className="space-y-4 md:col-span-2">
            <h2 className="text-textMain font-mono text-xs uppercase tracking-wider font-semibold">
              {t("caseStudy.overview")}
            </h2>
            <p className="text-base md:text-lg text-textMuted leading-relaxed">
              {p.longDescription ?? p.shortDescription}
            </p>
          </div>

          {p.techStack && p.techStack.length > 0 && (
            <aside className="md:border-l md:border-surface-light md:pl-8 h-fit">
              <h3 className="text-textMain font-mono text-xs uppercase tracking-wider font-semibold mb-4">
                {t("caseStudy.technologies")}
              </h3>
              <ul className="space-y-2 font-mono text-xs text-textMain">
                {p.techStack.map((tItem) => (
                  <li key={tItem} className="py-1 border-b border-surface-light">
                    {tItem}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
