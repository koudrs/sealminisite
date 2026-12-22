import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="mx-auto max-w-2xl px-4 pb-32 pt-40 text-center">
      <h1 className="mb-4 text-4xl md:text-5xl">{t("title")}</h1>
      <p className="mb-8 text-lg">{t("description")}</p>
      <Link
        href="/"
        className="inline-flex h-12 items-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        {t("cta")}
      </Link>
    </div>
  );
}
