import { useTranslations } from "next-intl";
import { Logo } from "@/components/shared/logo";
import { Link } from "@/i18n/navigation";
import { ADDRESS_LINE_2, SERVICE_KEYS, SITE } from "@/lib/site";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tServices = useTranslations("services.items");
  const heading = "mb-4 text-sm font-semibold text-primary";
  const link = "text-sm transition-colors hover:text-primary";

  return (
    <footer className="border-t border-border bg-white text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="mb-4" />
            <p className="max-w-xs text-sm">{t("description")}</p>
          </div>

          <div>
            <h3 className={heading + " md:text-sm"}>{t("services")}</h3>
            <ul className="space-y-3">
              {SERVICE_KEYS.map((key) => (
                <li key={key}>
                  <Link href="/#services" className={link}>
                    {tServices(`${key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading + " md:text-sm"}>{t("company")}</h3>
            <ul className="space-y-3">
              <li><Link href="/#how-it-works" className={link}>{tNav("howItWorks")}</Link></li>
              <li><Link href="/#about" className={link}>{tNav("about")}</Link></li>
              <li><Link href="/#contact" className={link}>{tNav("getQuote")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={heading + " md:text-sm"}>{t("contact")}</h3>
            <address className="space-y-3 text-sm not-italic">
              <p>
                {SITE.address.street}
                <br />
                {ADDRESS_LINE_2}
              </p>
              <p><a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a></p>
                              <p><a href={`tel:${SITE.phone.e164}`} className={link}>{SITE.phone.display}</a></p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. {t("rights")}</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-primary">{t("privacy")}</Link>
            <span>{t("since")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
