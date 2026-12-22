import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

const SECTIONS = ["collect", "use", "share", "third", "rights"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale, "/privacy"),
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "privacy" });

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6 md:pt-40">
      <h1 className="mb-4 text-4xl md:text-5xl">{t("title")}</h1>
      <p className="mb-12 text-sm">{t("updated")}</p>
      {SECTIONS.map((key) => (
        <section key={key} className="mb-10">
          <h2 className="mb-3 text-xl md:text-2xl">{t(`sections.${key}.title`)}</h2>
          <p className="text-lg leading-relaxed">
            {t(`sections.${key}.body`, { email: SITE.email })}
          </p>
        </section>
      ))}
    </article>
  );
}
