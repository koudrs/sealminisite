"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Languages, Plane, Ship, Warehouse } from "lucide-react";

// The map library is large, so it loads after the text is on screen.
const RoutesMap = dynamic(() => import("./routes-map"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-muted" />,
});

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Hero() {
  const t = useTranslations("hero");
  const features = [
    { icon: Warehouse, text: t("features.warehouse") },
    { icon: Plane, text: t("features.modes") },
    { icon: Languages, text: t("features.bilingual") },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-muted">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50" />
        <Image
          src="/warehouse.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.07] grayscale"
        />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-40 top-1/2 h-[400px] w-[400px] rounded-full bg-blue-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-28 pt-28 sm:px-6 md:pt-36 lg:min-h-[92svh] lg:grid-cols-2 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p
            variants={item}
            className="mb-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30"
          >
            {t("badge")}
          </motion.p>
          <motion.h1
            variants={item}
            className="mb-6 text-balance text-4xl leading-[1.08] sm:text-5xl xl:text-6xl"
          >
            {t("title")}
          </motion.h1>
          <motion.p variants={item} className="mb-8 max-w-xl text-lg text-foreground md:text-xl">
            {t("subtitle")}
          </motion.p>

          <motion.div variants={item} className="mb-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="#contact"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-base font-semibold text-white shadow-xl shadow-primary/30 transition-all hover:bg-primary/90"
            >
              {t("cta")}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex h-14 items-center justify-center rounded-xl border-2 border-primary/20 bg-white/80 px-8 text-base font-medium text-primary transition-all hover:border-primary/40 hover:bg-white"
            >
              {t("secondaryCta")}
            </a>
          </motion.div>

          <motion.ul variants={item} className="flex flex-wrap gap-x-6 gap-y-3">
            {features.map((f) => (
              <li key={f.text} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <f.icon className="h-4 w-4 text-primary" />
                {f.text}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-primary/10"
        >
          <div role="img" aria-label={t("map.label")} className="h-80 sm:h-96 lg:h-[440px]">
            <RoutesMap />
          </div>
          <p className="flex items-center gap-3 border-t border-border px-5 py-4 text-sm font-semibold text-primary">
            <Ship className="h-5 w-5" />
            {t("map.caption")}
          </p>
        </motion.div>
      </div>

      <svg
        viewBox="0 0 1440 120"
        fill="none"
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px w-full"
      >
        <path
          d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H0Z"
          className="fill-white"
        />
      </svg>
    </section>
  );
}
