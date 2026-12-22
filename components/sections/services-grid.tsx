"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Boxes, FileCheck2, Plane, Ship, Truck, Warehouse } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SERVICE_KEYS, type ServiceKey } from "@/lib/site";

const ICONS: Record<ServiceKey, typeof Ship> = {
  warehousing: Warehouse,
  forwarding: FileCheck2,
  air: Plane,
  ocean: Ship,
  consolidation: Boxes,
  delivery: Truck,
};

export function ServicesGrid() {
  const t = useTranslations("services");

  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={t("badge")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_KEYS.map((key, i) => {
            const Icon = ICONS[key];
            return (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <div className="group h-full rounded-lg border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary">
                    <Icon className="h-6 w-6 text-primary transition-colors group-hover:text-white" />
                  </div>
                  <h3 className="mb-2 text-lg md:text-lg">{t(`items.${key}.title`)}</h3>
                  <p className="leading-relaxed">{t(`items.${key}.description`)}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("cta")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
