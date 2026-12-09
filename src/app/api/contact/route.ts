import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Revisá los campos del formulario e intentá nuevamente.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, company, industry, message } = parsed.data;
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Sunnix Web <onboarding@resend.dev>";
    const toEmail = process.env.CONTACT_TO_EMAIL || "hola@sunnixsoft.com";

    if (!resendApiKey) {
      if (process.env.NODE_ENV !== "production") {
        console.log("[/api/contact] Dev submission (no RESEND_API_KEY):", {
          fullName,
          email,
          phone,
          company,
          industry,
          message,
        });
        return NextResponse.json({ ok: true, mode: "dev-log" });
      }

      return NextResponse.json(
        {
          error:
            "El servicio de correo no está configurado. Escribinos directo a hola@sunnixsoft.com.",
        },
        { status: 503 }
      );
    }

    const html = `
      <div style="font-family:system-ui,-apple-system,sans-serif;max-width:580px;color:#0f172a;">
        <h2 style="margin:0 0 16px;color:#071318;">Nueva consulta desde sunnixsoft.com</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#64748b;width:130px;">Nombre</td><td style="padding:8px 0;font-weight:600;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;">Empresa</td><td style="padding:8px 0;">${escapeHtml(company)}</td></tr>
          <tr><td style="padding:8px 0;color:#64748b;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#64748b;">Teléfono</td><td style="padding:8px 0;">${escapeHtml(phone)}</td></tr>
          ${
            industry
              ? `<tr><td style="padding:8px 0;color:#64748b;">Motivo</td><td style="padding:8px 0;">${escapeHtml(industry)}</td></tr>`
              : ""
          }
        </table>
        <div style="margin-top:16px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;white-space:pre-wrap;font-size:14px;line-height:1.6;">
          ${escapeHtml(message)}
        </div>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Nueva consulta web — ${company} (${fullName})`,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error("[/api/contact] Resend error:", resendRes.status, errText);
      return NextResponse.json(
        {
          error:
            "No pudimos enviar el mensaje en este momento. Probá nuevamente o escribinos por WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Ocurrió un error al procesar tu consulta." },
      { status: 500 }
    );
  }
}
