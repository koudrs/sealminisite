"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/navigation";
import { createContactSchema, SERVICE_OPTIONS, type ContactFormData } from "@/lib/schemas/contact";
import { ADDRESS_LINE_2, DIRECTIONS_URL, MAP_EMBED_URL, SITE } from "@/lib/site";

const TEXT_FIELDS = [
  { name: "fullName", type: "text", autoComplete: "name", required: true },
  { name: "company", type: "text", autoComplete: "organization", required: false },
  { name: "email", type: "email", autoComplete: "email", required: true },
  { name: "phone", type: "tel", autoComplete: "tel", required: true },
] as const;

export function Contact() {
  const t = useTranslations("contact");
  const tServices = useTranslations("services.items");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const schema = useMemo(() => createContactSchema((key) => t(`errors.${key}`)), [t]);
  const serviceItems = SERVICE_OPTIONS.map((value) => ({
    value,
    label: value === "notSure" ? t("form.notSure") : tServices(`${value}.title`),
  }));

  const form = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      service: "notSure",
      destination: "",
      message: "",
      website: "",
      consent: false,
    },
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const infoIcon = "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15";
  const infoLink = "break-words text-white/80 underline-offset-4 hover:text-white hover:underline";

  return (
    <section id="contact" className="relative overflow-hidden bg-muted py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={t("badge")} title={t("title")} subtitle={t("subtitle")} />

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-5">
          <div className="rounded-lg border border-border bg-white p-6 shadow-xl shadow-black/5 md:p-8 lg:col-span-3">
            {status === "success" ? (
              <div role="status" className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                  <CheckCircle className="h-8 w-8 text-white" />
                </span>
                <h3 className="mb-3">{t("success.title")}</h3>
                <p className="mb-8">{t("success.message")}</p>
                <Button onClick={() => setStatus("idle")}>{t("success.another")}</Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div className="grid items-start gap-5 sm:grid-cols-2">
                    {TEXT_FIELDS.map((f) => (
                      <FormField
                        key={f.name}
                        control={form.control}
                        name={f.name}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t(`form.${f.name}`)}{f.required && " *"}</FormLabel>
                            <FormControl>
                              <Input
                                type={f.type}
                                autoComplete={f.autoComplete}
                                placeholder={t(`form.${f.name}Placeholder`)}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ))}

                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("form.service")} *</FormLabel>
                          <Select items={serviceItems} value={field.value} onValueChange={field.onChange}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent alignItemWithTrigger={false}>
                              {serviceItems.map((s) => (
                                <SelectItem key={s.value} value={s.value} className="py-2">
                                  {s.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("form.destination")} *</FormLabel>
                          <FormControl>
                            <Input placeholder={t("form.destinationPlaceholder")} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("form.message")} *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={t("form.messagePlaceholder")}
                            className="min-h-28 rounded-md border-border bg-white px-4 py-3 text-sm placeholder:text-muted-foreground/60"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <input
                    type="text"
                    {...form.register("website")}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-start gap-3">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              className="mt-0.5"
                            />
                          </FormControl>
                          <FormLabel className="block text-sm font-normal leading-relaxed text-foreground">
                            {t("form.consent")}{" "}
                            <Link href="/privacy" className="text-primary underline">
                              {t("form.privacyPolicy")}
                            </Link>{" "}
                            {t("form.consentEnd")} *
                          </FormLabel>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {status === "error" && (
                    <p role="alert" className="flex items-start gap-2 rounded-md bg-red-50 p-4 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      {t("error", { email: SITE.email })}
                    </p>
                  )}

                  <Button type="submit" size="lg" disabled={status === "loading"} className="h-12 w-full rounded-md">
                    {status === "loading" ? t("form.sending") : (<><Send />{t("form.submit")}</>)}
                  </Button>
                </form>
              </Form>
            )}
          </div>

          <div className="flex flex-col overflow-hidden rounded-lg bg-primary text-white lg:col-span-2">
            <div className="space-y-6 p-6 md:p-8">
              <h3 className="text-xl text-white md:text-xl">{t("info.title")}</h3>
              <div className="flex gap-4">
                <span className={infoIcon}><Mail className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="font-medium">{t("info.email")}</p>
                  <a href={`mailto:${SITE.email}`} className={infoLink}>{SITE.email}</a>
                </div>
              </div>
                              <div className="flex gap-4">
                  <span className={infoIcon}><Phone className="h-5 w-5" /></span>
                  <div>
                    <p className="font-medium">{t("info.phone")}</p>
                    <a href={`tel:${SITE.phone.e164}`} className={infoLink}>{SITE.phone.display}</a>
                  </div>
                </div>
              <div className="flex gap-4">
                <span className={infoIcon}><MapPin className="h-5 w-5" /></span>
                <div>
                  <p className="font-medium">{t("info.address")}</p>
                  <address className="not-italic text-white/80">
                    {SITE.address.street}<br />{ADDRESS_LINE_2}
                  </address>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-medium underline underline-offset-4"
                  >
                    {t("info.directions")}
                  </a>
                </div>
              </div>
            </div>
            <iframe
              src={MAP_EMBED_URL}
              title={t("info.mapTitle")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-72 w-full flex-1 border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
