// app/projects/[slug]/layouts/UiUxLayout.tsx
"use client";

import React from "react";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { BackButton } from "../components/BackButton";

export default function UiUxLayout({ p }: { p: Project }) {
  const { t } = useLanguage();

  return (
    <div className="bg-main min-h-screen text-textMuted px-5 py-10 md:px-12 lg:px-20 lg:py-16">
      <div className="max-w-6xl mx-auto">
        <BackButton labelSuffix="UI/UX" fallbackHref="/#projects" />

        <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-3">
          {p.overline}
          {p.date ? ` · ${p.date}` : ""}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-textMain mb-10 leading-tight">
          {p.title}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <section>
              <h2 className="text-textMain font-mono text-xs mb-3 uppercase tracking-wider font-semibold">
                {t("caseStudy.overview")}
              </h2>
              <p className="text-base md:text-lg text-textMuted leading-relaxed">
                {p.longDescription ?? p.shortDescription}
              </p>
            </section>

            <section className="border-t border-surface-light pt-6 space-y-6">
              {p.techStack && p.techStack.length > 0 && (
                <div>
                  <h3 className="text-textMain font-mono text-xs uppercase tracking-wider font-semibold mb-3">
                    {t("caseStudy.toolsAndTech")}
                  </h3>
                  <ul className="flex flex-wrap gap-2 font-mono text-xs">
                    {p.techStack.map((tItem) => (
                      <li
                        key={tItem}
                        className="text-textMuted border border-[#D4D4D8] bg-surface/50 px-3 py-1"
                      >
                        {tItem}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {p.figma && p.figma !== "#" && (
                <div>
                  <a
                    href={p.figma}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] text-white bg-primary hover:bg-secondary px-5 py-2.5 rounded-md font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    {t("caseStudy.viewFigma")} ↗
                  </a>
                </div>
              )}
            </section>
          </div>

          {p.figmaEmbed && (
            <section className="lg:col-span-7 lg:sticky lg:top-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-mono uppercase tracking-wider font-semibold text-textMain">
                  {t("caseStudy.interactivePrototype")}
                </h2>
                <span className="text-[11px] font-mono text-primary">
                  {t("caseStudy.livePreview")}
                </span>
              </div>

              <div className="w-full bg-surface border border-surface-light p-2">
                <iframe
                  style={{ border: "none" }}
                  className="w-full h-[420px] md:h-[520px] bg-main"
                  src={p.figmaEmbed}
                  allowFullScreen
                  loading="lazy"
                  title={`${p.title} Figma Prototype`}
                />
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
