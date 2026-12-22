"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Languages, MapPin, Users } from "lucide-react";
import { ADDRESS_LINE_2, SITE } from "@/lib/site";

const POINTS = [
  { key: "miami", icon: MapPin },
  { key: "single", icon: Users },
  { key: "bilingual", icon: Languages },
] as const;

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-primary px-8 py-16 text-white sm:px-12 sm:py-20"
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.14),transparent_55%)]"
            aria-hidden="true"
          />
          <p className="relative text-xl font-medium text-white/80">{t("sinceLabel")}</p>
          <p className="relative font-heading text-[clamp(6rem,15vw,11rem)] font-bold leading-none tracking-tight">
            {SITE.foundingYear}
          </p>
          <p className="relative mt-8 border-t border-white/20 pt-6 text-white/80">
            {SITE.address.street}
            <br />
            {ADDRESS_LINE_2}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            {t("badge")}
          </span>
          <h2 className="mb-5 text-balance">{t("title")}</h2>
          <p className="mb-10 text-lg leading-relaxed">{t("body")}</p>
          <ul className="space-y-6">
            {POINTS.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <h3 className="mb-1 text-lg md:text-lg">{t(`points.${key}.title`)}</h3>
                  <p>{t(`points.${key}.description`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
