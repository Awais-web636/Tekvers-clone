import nodemailer from "nodemailer";

type MailPayload = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

function normalizeEnv(value: string | undefined) {
  if (!value) return "";
  // Trim, strip accidental surrounding quotes (common when pasting into Vercel), then trim again.
  const trimmed = value.trim().replace(/^["']|["']$/g, "").trim();
  return trimmed;
}

function getMailer() {
  const user = normalizeEnv(process.env.MAIL_USER);
  // Gmail app passwords are often copied with spaces; remove all whitespace.
  const pass = normalizeEnv(process.env.MAIL_PASS).replace(/\s+/g, "");
  if (!user || !pass) {
    throw new Error("MAIL_USER and MAIL_PASS must be defined in environment variables.");
  }

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
}

export function getAdminEmail() {
  return normalizeEnv(process.env.MAIL_ADMIN) || normalizeEnv(process.env.MAIL_USER);
}

export function getFromAddress() {
  const user = normalizeEnv(process.env.MAIL_USER);
  return user ? `Tekvers <${user}>` : undefined;
}

export async function sendMail(payload: MailPayload) {
  const transporter = getMailer();
  const from = getFromAddress();

  const info = await transporter.sendMail({
    from,
    to: payload.to,
    subject: payload.subject,
    text: payload.text,
    html: payload.html,
    replyTo: payload.replyTo,
  });

  if (process.env.NODE_ENV !== "production") {
    console.log("[mail] sent:", { to: payload.to, subject: payload.subject, messageId: info.messageId, response: info.response });
  }

  return info;
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
