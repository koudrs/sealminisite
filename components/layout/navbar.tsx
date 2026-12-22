"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { hash: "home", key: "home" },
  { hash: "services", key: "services" },
  { hash: "how-it-works", key: "howItWorks" },
  { hash: "about", key: "about" },
  { hash: "contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "en" ? "es" : "en";

  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300",
        isScrolled ? "bg-white/95 shadow-sm backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8">
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.hash}
              href={`/#${link.hash}`}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {t(link.key)}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={pathname}
            locale={other}
            hrefLang={other}
            aria-label={t("switchLanguage")}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
          >
            <Globe className="h-4 w-4" />
            {other.toUpperCase()}
          </Link>
          <Link
            href="/#contact"
            className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("getQuote")}
          </Link>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger
            aria-label={t("openMenu")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-muted lg:hidden"
          >
            <Menu className="h-6 w-6 text-primary" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] p-0 sm:w-[350px]">
            <SheetTitle className="sr-only">{t("menuTitle")}</SheetTitle>
            <div className="flex h-full flex-col">
              <div className="border-b border-border px-6 py-5">
                <Logo />
              </div>
              <ul className="flex-1 space-y-1 p-4">
                {LINKS.map((link) => (
                  <li key={link.hash}>
                    <Link
                      href={`/#${link.hash}`}
                      onClick={() => setIsOpen(false)}
                      className="flex rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                    >
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 border-t border-border p-4">
                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex h-12 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground"
                >
                  {t("getQuote")}
                </Link>
                <Link
                  href={pathname}
                  locale={other}
                  hrefLang={other}
                  className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium text-foreground"
                >
                  <Globe className="h-4 w-4" />
                  {t("switchLanguage")}
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
