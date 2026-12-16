import { randomUUID } from "node:crypto";
import { saveLead } from "../lib/leads.mts";

type LeadPayload = {
  firstName: string;
  lastName: string;
  email?: string;
  company?: string;
  countryCode?: string;
  phone?: string;
  service?: string;
  clientProfile?: string;
  projectStage?: string;
  discoverySource: string;
  message: string;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const hostname = new URL(origin).hostname;
    return hostname === "nexiamorocco.com" ||
      hostname === "www.nexiamorocco.com" ||
      hostname === "nexiamorocco.ma" ||
      hostname === "www.nexiamorocco.ma" ||
      hostname === "localhost" ||
      hostname.endsWith(".netlify.app");
  } catch {
    return false;
  }
}

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) console.error("[notify-lead] notification refusée", response.status);
    return response.ok;
  } catch (error) {
    console.error("[notify-lead] service de notification inaccessible", error);
    return false;
  }
}

export default async (request: Request) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  }
  if (!isAllowedOrigin(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const lead: LeadPayload = {
    firstName: text(input.firstName, 80),
    lastName: text(input.lastName, 80),
    email: text(input.email, 160),
    company: text(input.company, 160),
    countryCode: text(input.countryCode, 8),
    phone: text(input.phone, 40),
    service: text(input.service, 80),
    clientProfile: text(input.clientProfile, 80),
    projectStage: text(input.projectStage, 80),
    discoverySource: text(input.discoverySource, 120),
    message: text(input.message, 4000),
  };
  const notes = text(input.notes, 4000);

  if (!lead.firstName || !lead.lastName || !lead.message || (!lead.email && !lead.phone)) {
    return Response.json({ error: "Missing required fields" }, { status: 422 });
  }

  // 1. Le lead est d'abord enregistré (back-office), l'e-mail n'est qu'une notification.
  let stored = false;
  try {
    const createdAt = new Date().toISOString();
    await saveLead({
      id: `${createdAt.replace(/[:.]/g, "-")}_${randomUUID().slice(0, 8)}`,
      created_at: createdAt,
      status: "new",
      first_name: lead.firstName,
      last_name: lead.lastName,
      email: lead.email || "",
      company: lead.company || "",
      country_code: lead.countryCode || "",
      phone: lead.phone || "",
      service: lead.service || "",
      client_profile: lead.clientProfile || "",
      project_stage: lead.projectStage || "",
      discovery_source: lead.discoverySource,
      message: lead.message,
      notes,
    });
    stored = true;
  } catch (error) {
    console.error("[notify-lead] stockage impossible", error);
  }

  const apiKey = Netlify.env.get("RESEND_API_KEY");
  const recipient = Netlify.env.get("LEAD_NOTIFICATION_EMAIL");
  const from = Netlify.env.get("LEAD_FROM_EMAIL");
  if (!apiKey || !recipient || !from) {
    return stored
      ? Response.json({ stored, notified: false })
      : Response.json({ error: "Email notifications are not configured" }, { status: 503 });
  }

  const fullName = `${lead.firstName} ${lead.lastName}`;
  const notified = await sendEmail(apiKey, {
    from,
    to: [recipient],
    subject: `Nouveau lead Nexia Morocco — ${lead.service || "Besoin à qualifier"}`,
    reply_to: lead.email || undefined,
    html: `
      <h1>Nouveau lead depuis nexiamorocco.com</h1>
      <p><strong>Nom :</strong> ${escapeHtml(fullName)}</p>
      <p><strong>Entreprise :</strong> ${escapeHtml(lead.company || "Non renseignée")}</p>
      <p><strong>Email :</strong> ${escapeHtml(lead.email || "Non renseigné")}</p>
      <p><strong>Téléphone :</strong> ${escapeHtml(`${lead.countryCode || ""} ${lead.phone || "Non renseigné"}`.trim())}</p>
      <p><strong>Service :</strong> ${escapeHtml(lead.service || "À qualifier")}</p>
      <p><strong>Profil :</strong> ${escapeHtml(lead.clientProfile || "À qualifier")}</p>
      <p><strong>Avancement :</strong> ${escapeHtml(lead.projectStage || "À qualifier")}</p>
      ${lead.discoverySource ? `<p><strong>Comment avez-vous connu Nexia ?</strong> ${escapeHtml(lead.discoverySource)}</p>` : ""}
      <p><strong>Message :</strong></p>
      <p>${escapeHtml(lead.message).replaceAll("\n", "<br>")}</p>
      <p><a href="https://nexiamorocco.com/admin/contacts/">Ouvrir le back-office</a></p>
    `,
  });

  if (!notified && !stored) {
    return Response.json({ error: "Notification provider rejected the request" }, { status: 502 });
  }

  let autoReplySent = false;
  if (lead.email && Netlify.env.get("LEAD_AUTOREPLY_ENABLED") === "true") {
    autoReplySent = await sendEmail(apiKey, {
      from,
      to: [lead.email],
      subject: "Nous avons bien reçu votre demande — Nexia Morocco",
      html: `
        <p>Bonjour ${escapeHtml(lead.firstName)},</p>
        <p>Nous avons bien reçu votre demande. Un membre de l’équipe Nexia Morocco reviendra vers vous dans les meilleurs délais ouvrés.</p>
        <p>Cordialement,<br>L’équipe Nexia Morocco</p>
      `,
    });
  }

  return Response.json({ stored, notified, autoReplySent });
};

export const config = {
  path: "/api/notify-lead",
  method: "POST",
};
