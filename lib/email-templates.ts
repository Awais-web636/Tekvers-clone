import { escapeHtml } from "@/lib/mail";

function wrap(title: string, body: string) {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f6f7fb;font-family:Arial,Helvetica,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7fb;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:24px 28px;background:#0b0d12;color:#ffffff;">
                <div style="font-size:22px;font-weight:700;letter-spacing:0.08em;">TEKVERS</div>
                <div style="margin-top:6px;font-size:13px;color:#cbd5e1;">AI, Software &amp; Cloud Engineering Partner</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.6;color:#6b7280;">
                Tekvers &bull; <a href="https://www.tekvers.com" style="color:#3159ff;text-decoration:none;">www.tekvers.com</a><br/>
                This is an automated message. Please reply if you need assistance.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function contactAdminEmail(params: {
  name: string;
  email: string;
  company: string;
  service: string;
  website: string;
  message: string;
}) {
  const rows = [
    ["Name", params.name],
    ["Email", params.email],
    ["Company", params.company || "-"],
    ["Service", params.service || "-"],
    ["Website", params.website || "-"],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 0;color:#6b7280;vertical-align:top;width:120px;">${escapeHtml(label)}</td><td style="padding:8px 0;color:#111827;font-weight:500;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;color:#111827;">New contact form submission</h1>
    <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#4b5563;">A new inquiry was submitted on the Tekvers website.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.6;border-collapse:collapse;">
      ${rows}
    </table>
    <div style="margin-top:20px;padding:16px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#6b7280;margin-bottom:8px;">Message</div>
      <div style="font-size:14px;line-height:1.7;color:#111827;white-space:pre-wrap;">${escapeHtml(params.message)}</div>
    </div>
  `;

  const text = [
    "New contact form submission",
    "",
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    `Company: ${params.company || "-"}`,
    `Service: ${params.service || "-"}`,
    `Website: ${params.website || "-"}`,
    "",
    "Message:",
    params.message,
  ].join("\n");

  return { subject: `New contact inquiry from ${params.name}`, html: wrap("New contact inquiry", body), text };
}

export function contactUserEmail(params: { name: string; service: string; message: string }) {
  const firstName = params.name.trim().split(/\s+/)[0] || "there";
  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;color:#111827;">We received your message</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#4b5563;">Hi ${escapeHtml(firstName)},</p>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#4b5563;">Thank you for contacting Tekvers. Our team has received your inquiry${params.service ? ` about <strong>${escapeHtml(params.service)}</strong>` : ""} and will get back to you within one business day (usually within a few hours).</p>
    <div style="margin:20px 0;padding:16px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#6b7280;margin-bottom:8px;">Your message</div>
      <div style="font-size:14px;line-height:1.7;color:#111827;white-space:pre-wrap;">${escapeHtml(params.message)}</div>
    </div>
    <p style="margin:0;font-size:14px;line-height:1.7;color:#4b5563;">If you need to add anything, just reply to this email.</p>
  `;
  const text = `Hi ${firstName},\n\nThank you for contacting Tekvers. Our team has received your inquiry and will get back to you within one business day.\n\nYour message:\n${params.message}\n\n- Tekvers`;
  return { subject: "We received your message - Tekvers", html: wrap("We received your message", body), text };
}

export function verifyEmailEmail(params: { name: string; verifyUrl: string }) {
  const firstName = params.name.trim().split(/\s+/)[0] || "there";
  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;color:#111827;">Verify your email address</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#4b5563;">Hi ${escapeHtml(firstName)},</p>
    <p style="margin:0 0 24px;font-size:14px;line-height:1.7;color:#4b5563;">Thanks for creating a Tekvers account. Please confirm your email address to activate your account.</p>
    <p style="margin:0 0 24px;">
      <a href="${escapeHtml(params.verifyUrl)}" style="display:inline-block;padding:14px 24px;background:#3159ff;color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:700;">Verify email address</a>
    </p>
    <p style="margin:0 0 8px;font-size:13px;line-height:1.7;color:#6b7280;">Or copy and paste this link into your browser:</p>
    <p style="margin:0 0 20px;font-size:13px;line-height:1.7;word-break:break-all;"><a href="${escapeHtml(params.verifyUrl)}" style="color:#3159ff;text-decoration:none;">${escapeHtml(params.verifyUrl)}</a></p>
    <p style="margin:0;font-size:13px;line-height:1.7;color:#6b7280;">This link expires in 24 hours. If you didn’t create an account, you can safely ignore this email.</p>
  `;
  const text = `Hi ${firstName},\n\nThanks for creating a Tekvers account. Please verify your email address by opening this link:\n\n${params.verifyUrl}\n\nThis link expires in 24 hours. If you didn't create an account, you can ignore this email.\n\n- Tekvers`;
  return { subject: "Verify your email - Tekvers", html: wrap("Verify your email", body), text };
}

export function welcomeEmail(params: { name: string }) {
  const firstName = params.name.trim().split(/\s+/)[0] || "there";
  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;color:#111827;">Welcome to Tekvers</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#4b5563;">Hi ${escapeHtml(firstName)},</p>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#4b5563;">Your email has been verified and your Tekvers account is now active. We're glad to have you here.</p>
    <p style="margin:0 0 24px;font-size:14px;line-height:1.7;color:#4b5563;">You can now sign in and explore how Tekvers can help you build AI, software, and cloud products.</p>
    <p style="margin:0;">
      <a href="https://www.tekvers.com/login" style="display:inline-block;padding:14px 24px;background:#3159ff;color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:700;">Sign in to Tekvers</a>
    </p>
  `;
  const text = `Hi ${firstName},\n\nYour email has been verified and your Tekvers account is now active.\n\nSign in: https://www.tekvers.com/login\n\n- Tekvers`;
  return { subject: "Welcome to Tekvers - your account is active", html: wrap("Welcome to Tekvers", body), text };
}

export function signupAdminEmail(params: { name: string; email: string; company: string }) {
  const body = `
    <h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;color:#111827;">New account signup</h1>
    <p style="margin:0 0 20px;font-size:14px;line-height:1.7;color:#4b5563;">A new user created a Tekvers account (pending/verified per system flow).</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.6;">
      <tr><td style="padding:8px 0;color:#6b7280;width:120px;">Name</td><td style="padding:8px 0;color:#111827;font-weight:500;">${escapeHtml(params.name)}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;color:#111827;font-weight:500;">${escapeHtml(params.email)}</td></tr>
      <tr><td style="padding:8px 0;color:#6b7280;">Company</td><td style="padding:8px 0;color:#111827;font-weight:500;">${escapeHtml(params.company || "-")}</td></tr>
    </table>
  `;
  const text = `New account signup\n\nName: ${params.name}\nEmail: ${params.email}\nCompany: ${params.company || "-"}`;
  return { subject: `New signup: ${params.name}`, html: wrap("New account signup", body), text };
}
