import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export type PaymentProvider = "MOYASAR" | "TAP";

export function paymentGatewayStatus() {
  const enabled = process.env.PAYMENT_GATEWAY_ENABLED === "true";
  const provider = (process.env.PAYMENT_PROVIDER?.toUpperCase() || "MOYASAR") as PaymentProvider;
  const hasSecret = Boolean(process.env.PAYMENT_SECRET_KEY?.trim());
  const hasWebhookSecret = Boolean(process.env.PAYMENT_WEBHOOK_SECRET?.trim());
  return {
    enabled,
    provider,
    ready: enabled && hasSecret,
    webhookReady: hasWebhookSecret,
  };
}

/** Verify HMAC-SHA256 webhook signature in constant time. */
export function verifyWebhookSignature(rawBody: string, signatureHeader: string | null): boolean {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET?.trim();
  if (!secret || !signatureHeader) return false;
  const expected = createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
  const cleanSig = signatureHeader.replace(/^sha256=/i, "").trim();
  if (cleanSig.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(cleanSig, "utf8"), Buffer.from(expected, "utf8"));
}
