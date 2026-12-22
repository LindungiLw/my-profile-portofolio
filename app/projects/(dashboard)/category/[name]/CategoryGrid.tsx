// app/projects/(dashboard)/category/[name]/CategoryGrid.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project, ProjectCategory } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

interface CategoryGridProps {
  category: ProjectCategory;
  items: Project[];
}

export function CategoryGrid({ category, items }: CategoryGridProps) {
  const { t } = useLanguage();

  const heading =
    category === "Licenses"
      ? t("categoryPage.licensesTitle")
      : `${category} ${t("categoryPage.projectsSuffix")}`;

  return (
    <div className="pb-12">
      <div className="border-b border-surface-light pb-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-textMain">
          {heading}
        </h1>
        <p className="text-textMuted text-sm font-mono">
          {t("categoryPage.subtitlePrefix")}
          <span className="text-primary font-semibold">{category}</span>
          {t("categoryPage.subtitleSuffix")}
        </p>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface-light border border-surface-light">
          {items.map((p) => {
            const isPDF = p.image?.toLowerCase().endsWith(".pdf") ?? false;

            if (p.category === "Licenses") {
              return (
                <article
                  key={p.slug}
                  className="group relative flex flex-col bg-main hover:bg-surface/60 transition-colors"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-surface flex items-center justify-center p-2 border-b border-surface-light">
                    {p.image ? (
                      isPDF ? (
                        <div className="w-full h-full pointer-events-none">
                          <iframe
                            src={`${p.image}#toolbar=0&navpanes=0&scrollbar=0`}
                            className="w-full h-full border-none"
                            title={p.title}
                          />
                        </div>
                      ) : (
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface/50">
                        <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-2">
                          {p.badge ?? "Credential"}
                        </span>
                        {p.issuer && (
                          <p className="text-textMain font-semibold text-sm line-clamp-2 max-w-[220px]">
                            {p.issuer}
                          </p>
                        )}
                        {p.date && (
                          <p className="text-textMuted font-mono text-xs mt-1">
                            {p.date}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="font-mono text-[10px] text-primary mb-2 uppercase tracking-wider font-semibold">
                      {p.overline}
                    </p>
                    <h2 className="text-lg font-semibold text-textMain mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="before:absolute before:inset-0"
                      >
                        {p.title}
                      </Link>
                    </h2>
                    <p className="text-textMuted text-sm leading-relaxed line-clamp-2">
                      {p.shortDescription}
                    </p>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={p.slug}
                className="group relative flex flex-col bg-main hover:bg-surface/60 transition-colors"
              >
                <div className="relative h-44 w-full overflow-hidden bg-surface border-b border-surface-light">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between p-5 bg-surface/50">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">
                        {p.category}
                      </span>
                      <p className="text-textMain font-semibold text-base leading-snug line-clamp-2">
                        {p.title}
                      </p>
                      <span className="font-mono text-[10px] text-textMuted uppercase tracking-wider">
                        {p.overline}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-[10px] text-primary mb-2 uppercase tracking-wider font-semibold">
                    {p.overline}
                  </p>
                  <h2 className="text-lg font-semibold text-textMain mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="before:absolute before:inset-0"
                    >
                      {p.title}
                    </Link>
                  </h2>
                  <p className="text-textMuted text-sm leading-relaxed mb-6 line-clamp-3">
                    {p.shortDescription}
                  </p>
                  {p.techStack && p.techStack.length > 0 && (
                    <div className="mt-auto pt-4 border-t border-surface-light flex flex-wrap gap-1.5">
                      {p.techStack.map((techItem) => (
                        <span
                          key={techItem}
                          className="text-[10px] font-mono text-textMuted border border-[#D4D4D8] px-2 py-0.5 bg-main"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 border border-dashed border-surface-light bg-surface/30">
          <p className="text-textMuted font-mono text-sm">
            {t("categoryPage.emptyState")}
          </p>
        </div>
      )}
    </div>
  );
}
