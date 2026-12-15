import nodemailer from "nodemailer";

type MailPayload = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

function getMailer() {
  const user = process.env.MAIL_USER?.trim();
  // Gmail app passwords are sometimes copied with spaces; remove them defensively.
  const pass = process.env.MAIL_PASS?.replace(/\s+/g, "");
  if (!user || !pass) {
    throw new Error("MAIL_USER and MAIL_PASS must be defined in environment variables.");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export function getAdminEmail() {
  return (process.env.MAIL_ADMIN || process.env.MAIL_USER || "").trim();
}

export function getFromAddress() {
  const user = process.env.MAIL_USER?.trim();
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
