import { z } from "zod";
import { SERVICE_KEYS } from "@/lib/site";

export const SERVICE_OPTIONS = [...SERVICE_KEYS, "notSure"] as const;

export type ContactErrorKey =
  | "fullName"
  | "email"
  | "phone"
  | "destination"
  | "message"
  | "consent";

/** The form passes translated messages; the API uses the plain keys. */
export function createContactSchema(
  message: (key: ContactErrorKey) => string = (key) => key
) {
  return z.object({
    fullName: z.string().trim().min(2, message("fullName")).max(120),
    company: z.string().trim().max(120).optional(),
    email: z.email(message("email")).max(200),
    phone: z
      .string()
      .trim()
      .max(40)
      .refine((v) => /^[+\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7, {
        message: message("phone"),
      }),
    service: z.enum(SERVICE_OPTIONS),
    destination: z.string().trim().min(2, message("destination")).max(160),
    message: z.string().trim().min(10, message("message")).max(5000),
    // Hidden field: people leave it empty, bots fill it in.
    website: z.string().max(500).optional(),
    consent: z.boolean().refine((v) => v, { message: message("consent") }),
  });
}

export type ContactFormData = z.infer<ReturnType<typeof createContactSchema>>;
