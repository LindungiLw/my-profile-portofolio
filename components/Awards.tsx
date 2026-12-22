// components/Awards.tsx
"use client";

import React from "react";
import Link from "next/link";
import { licensesProjects } from "@/data/projects_data/licenses";
import { useLanguage } from "@/context/LanguageContext";
import type { Project } from "@/data/projects";

function CredentialGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-surface-light border border-surface-light">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={`/projects/${item.slug}`}
          className={`bg-main p-6 flex flex-col justify-between gap-6 hover:bg-surface/60 transition-colors group ${
            item.featured ? "sm:col-span-2" : ""
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                {item.badge ?? item.overline}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-xs text-textMuted group-hover:text-primary transition-colors"
              >
                ↗
              </span>
            </div>

            <h4 className="text-base md:text-lg font-semibold text-textMain leading-snug group-hover:text-primary transition-colors">
              {item.title}
            </h4>
          </div>

          <div className="pt-4 border-t border-surface-light flex items-center justify-between gap-3 font-mono text-[11px] text-textMuted uppercase tracking-wider">
            <span className="truncate">{item.issuer ?? item.overline}</span>
            {item.date && (
              <span className="flex-shrink-0 tabular-nums">{item.date}</span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}

export const Awards = () => {
  const { t } = useLanguage();

  const awards = licensesProjects.filter((item) => item.kind === "award");
  const certifications = licensesProjects.filter(
    (item) => item.kind !== "award",
  );

  return (
    <section
      id="awards"
      className="w-full scroll-mt-16 border-b border-surface-light bg-main"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
        <div className="border-b border-surface-light pb-4 mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-textMain uppercase">
            <span className="font-mono text-primary mr-2">
              {t("awards.sectionNum")}
            </span>
            {t("awards.title")}
          </h2>
        </div>

        <div className="space-y-12">
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-textMuted">
              {t("awards.competitionsHeading")}
            </h3>
            <CredentialGrid items={awards} />
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-textMuted">
              {t("awards.certificationsHeading")}
            </h3>
            <CredentialGrid items={certifications} />
          </div>
        </div>
      </div>
    </section>
  );
};
