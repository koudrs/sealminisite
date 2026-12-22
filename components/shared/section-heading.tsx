"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionHeading({
  badge,
  title,
  subtitle,
  inverted = false,
}: {
  badge: string;
  title: string;
  subtitle: string;
  inverted?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-16 max-w-2xl text-center"
    >
      <span
        className={cn(
          "mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider",
          inverted ? "bg-white/10 text-white" : "bg-primary/10 text-primary"
        )}
      >
        {badge}
      </span>
      <h2 className={cn("mb-4 text-balance", inverted && "text-white")}>{title}</h2>
      <p className={cn("text-lg", inverted ? "text-white/80" : "text-foreground")}>{subtitle}</p>
    </motion.div>
  );
}
