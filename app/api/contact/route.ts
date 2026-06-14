import { NextRequest, NextResponse } from "next/server";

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

    // Here you would send the email via Nodemailer, Resend, SendGrid, etc.
    // For now we log and return success.
    console.log("New contact form submission:", {
      name,
      company: body.company,
      phone,
      email,
      city: body.city,
      projectType: body.projectType,
      progress: body.progress,
      message,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
