"use server";

import { COMPANY } from "@/lib/constants";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  country: z.string().min(2, "Country is required"),
  businessType: z.string().min(1, "Please select a business type"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  website: z.string().max(0).optional(),
});

export type ContactFormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    country: formData.get("country"),
    businessType: formData.get("businessType"),
    message: formData.get("message"),
    website: formData.get("website") ?? "",
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  if (parsed.data.website) {
    return { success: true };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? COMPANY.email;
  const from = process.env.RESEND_FROM_EMAIL ?? "RDA Commercial <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return { success: false, error: "Email service is not configured." };
  }

  const resend = new Resend(apiKey);
  const { name, country, businessType, message } = parsed.data;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `Discovery Call Request: ${businessType}, ${name}`,
      html: `
        <h2>New discovery call request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p><strong>Business type:</strong> ${businessType}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error: "Failed to send email. Please try WhatsApp." };
    }

    return { success: true };
  } catch (e) {
    console.error(e);
    return { success: false, error: "Failed to send email. Please try WhatsApp." };
  }
}
