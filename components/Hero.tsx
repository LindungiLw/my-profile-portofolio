// components/Hero.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export const Hero = () => {
  const { t } = useLanguage();

  const facts = [
    { label: t("hero.locationLabel"), value: t("hero.locationValue") },
    { label: t("hero.educationLabel"), value: t("hero.educationValue") },
    { label: t("hero.statusLabel"), value: t("hero.statusValue") },
  ];

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/LindungiLw" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rahma-lindungi-laowo-4aa49a349/",
    },
    { label: "Email", href: "mailto:rahmalindungilaowo380@gmail.com" },
  ];

  return (
    <section className="w-full border-b border-surface-light bg-main">
      <div className="mx-auto max-w-6xl px-5 md:px-10 py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-textMain leading-[1.08]">
                {t("hero.name")}
              </h1>
              <p className="text-lg md:text-xl font-medium text-primary">
                {t("hero.role")}
              </p>
            </div>

            <p className="text-base md:text-lg text-textMuted leading-relaxed max-w-2xl">
              {t("hero.summary")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-primary hover:bg-secondary text-white text-sm font-medium transition-colors active:translate-y-px"
              >
                {t("hero.ctaProjects")}
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md border border-[#A1A1AA] bg-main hover:bg-surface text-textMain text-sm font-medium transition-colors"
              >
                {t("hero.ctaContact")}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono uppercase tracking-wider">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-textMuted hover:text-primary underline underline-offset-4 decoration-surface-light hover:decoration-primary transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[300px] aspect-[4/5] rounded-lg overflow-hidden border border-surface-light bg-surface">
              <Image
                src="/profile.png"
                alt="Rahma Lindungi Laowo"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 300px, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        <dl className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 border border-surface-light divide-y sm:divide-y-0 sm:divide-x divide-surface-light bg-surface/50">
          {facts.map((fact) => (
            <div key={fact.label} className="px-5 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-textMuted mb-1">
                {fact.label}
              </dt>
              <dd className="text-sm font-medium text-textMain">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
