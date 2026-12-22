"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const STEPS = ["quote", "receive", "consolidate", "ship", "deliver"] as const;

export function HowItWorks() {
  const t = useTranslations("howItWorks");

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-primary py-24 md:py-32">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading inverted badge={t("badge")} title={t("title")} subtitle={t("subtitle")} />

        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-[10%] right-[10%] top-8 hidden h-0.5 origin-left bg-white/20 lg:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex gap-5 lg:block lg:text-center"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-primary shadow-lg shadow-black/20 lg:mx-auto lg:mb-6 lg:h-16 lg:w-16"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="mb-2 text-lg text-white md:text-lg">{t(`steps.${step}.title`)}</h3>
                  <p className="leading-relaxed text-white/80">{t(`steps.${step}.description`)}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-8 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
          >
            {t("cta")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
