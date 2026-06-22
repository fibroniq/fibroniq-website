import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Adresse de réception des demandes (surchargée via .env si besoin)
const TO = process.env.CONTACT_TO || "fibroniq.store@gmail.com";
// Expéditeur : un domaine vérifié dans Resend, ou onboarding@resend.dev en test
const FROM = process.env.CONTACT_FROM || "FIBRONIQ <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function row(label: string, value?: string) {
  if (!value) return "";
  return `<tr>
    <td style="padding:6px 12px;font-weight:600;color:#0a1b3d;vertical-align:top;white-space:nowrap;">${label}</td>
    <td style="padding:6px 12px;color:#1f2937;">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
  </tr>`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Anti-spam: honeypot check
    if (body._honey) {
      return NextResponse.json({ ok: true });
    }

    // Validate required fields
    const { name, phone, email, message } = body;
    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants." },
        { status: 400 }
      );
    }

    // Email validation
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      return NextResponse.json({ error: "Email invalide." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY manquante — email non envoyé.");
      return NextResponse.json(
        { error: "Service d'envoi non configuré." },
        { status: 500 }
      );
    }
    const resend = new Resend(apiKey);

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;">
        <h2 style="color:#0a1b3d;border-bottom:3px solid #00b4d8;padding-bottom:8px;">
          Nouvelle demande d'étude — FIBRONIQ
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${row("Nom", name)}
          ${row("Société", body.company)}
          ${row("Téléphone", phone)}
          ${row("Email", email)}
          ${row("Ville", body.city)}
          ${row("Type de projet", body.projectType)}
          ${row("Avancement", body.progress)}
        </table>
        <h3 style="color:#0a1b3d;margin-top:24px;">Description du projet</h3>
        <p style="font-size:14px;color:#1f2937;line-height:1.6;white-space:pre-wrap;">${escapeHtml(
          message
        )}</p>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `Demande d'étude — ${name}${body.company ? ` (${body.company})` : ""}`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "L'envoi de l'email a échoué." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
