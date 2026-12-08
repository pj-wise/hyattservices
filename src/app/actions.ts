"use server";

import { Resend } from "resend";
import { z } from "zod";
import type { ContactState } from "@/lib/contact";
import { site } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, {
      message: "Please enter a 10-digit phone number.",
    }),
  email: z
    .string()
    .trim()
    .max(200)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "That email doesn't look right.",
    }),
  address: z.string().trim().max(200),
  frequency: z.string().trim().max(50),
  message: z.string().trim().max(3000, "Please keep it under 3,000 characters."),
  services: z.array(z.string().max(100)).max(10),
});

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: str(formData.get("name")),
    phone: str(formData.get("phone")),
    email: str(formData.get("email")),
    address: str(formData.get("address")),
    frequency: str(formData.get("frequency")),
    message: str(formData.get("message")),
    services: formData.getAll("services").filter((v) => typeof v === "string"),
  };

  // Honeypot: real visitors never see or fill this field.
  if (str(formData.get("company")) !== "") {
    return { status: "success" };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      errors,
      values,
    };
  }

  const d = parsed.data;
  const text = [
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email || "—"}`,
    `Address / area: ${d.address || "—"}`,
    `Services: ${d.services.length ? d.services.join(", ") : "—"}`,
    `Frequency: ${d.frequency || "—"}`,
    "",
    d.message || "(no message)",
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const fallback = `Sorry — the message couldn't be sent. Please call ${site.phone} or email ${site.email} instead.`;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log("\n[contact form] RESEND_API_KEY not set — submission logged only:\n" + text + "\n");
      return {
        status: "success",
        message: "Dev mode: no email was sent (RESEND_API_KEY is not set). The submission was logged to the server console.",
      };
    }
    console.error("[contact form] RESEND_API_KEY is not set; submission was not delivered.");
    return { status: "error", message: fallback, values };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Hyatt Services Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL ?? site.email,
      replyTo: d.email || undefined,
      subject: `New quote request — ${d.name}`,
      text,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[contact form] send failed:", err);
    return { status: "error", message: fallback, values };
  }

  return { status: "success" };
}
