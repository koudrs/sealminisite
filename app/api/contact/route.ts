import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createContactSchema } from "@/lib/schemas/contact";
import { SITE } from "@/lib/site";

const schema = createContactSchema();

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const data = result.data;
  if (data.website) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is missing");
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to: process.env.CONTACT_TO_EMAIL || SITE.email,
    replyTo: data.email,
    subject: `New quote request: ${data.fullName.replace(/\s+/g, " ")}`,
    text: [
      `Name: ${data.fullName}`,
      `Company: ${data.company || "-"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Destination: ${data.destination}`,
      "",
      data.message,
    ].join("\n"),
  });

  if (error) {
    console.error("Contact form: Resend rejected the email:", error.name);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
