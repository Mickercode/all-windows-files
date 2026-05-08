// Email delivery via Resend.
//
// Set RESEND_API_KEY in env to enable. If not set, sendIntakeEmail logs the
// payload and returns successfully so forms still work in development.

import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const FROM = process.env.RESEND_FROM ?? "Handel Cores <hello@handelcores.com>";
const TO = process.env.RESEND_TO ?? "mrcadeleye@gmail.com";

const client = apiKey ? new Resend(apiKey) : null;

type Payload = Record<string, unknown>;

export async function sendIntakeEmail(payload: Payload) {
  const formType = String(payload.formType ?? "general");
  const name = String(payload.name ?? "Unknown");
  const company = String(payload.company ?? "");

  const subject = `[${formType}] ${name}${company ? ` from ${company}` : ""}`;

  const lines = Object.entries(payload).map(([k, v]) => `${k}: ${String(v)}`);
  const text = lines.join("\n");

  if (!client) {
    console.log("[email] RESEND_API_KEY not set, skipping send");
    console.log(`To: ${TO}\nSubject: ${subject}\n\n${text}`);
    return { ok: true, sent: false };
  }

  const { error } = await client.emails.send({
    from: FROM,
    to: TO,
    subject,
    text,
  });

  if (error) {
    throw new Error(error.message ?? "Resend send failed");
  }

  return { ok: true, sent: true };
}
