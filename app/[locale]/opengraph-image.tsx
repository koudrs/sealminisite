import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { ADDRESS_LINE_2, SITE } from "@/lib/site";

export const alt = "Seal Logistics, Miami";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#041532",
          color: "#fff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, alignItems: "center" }}>
          <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: -3 }}>Seal</span>
          <span style={{ opacity: 0.75 }}>{t("badge")}</span>
        </div>
        <div style={{ display: "flex", fontSize: 80, lineHeight: 1.1, maxWidth: 1000 }}>
          {t("title")}
        </div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.75 }}>
          {`${SITE.address.street}, ${ADDRESS_LINE_2}`}
        </div>
      </div>
    ),
    size
  );
}
