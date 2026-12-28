import { NextResponse } from "next/server";
import { markContractPaid } from "@/lib/store";
import { paymentGatewayStatus, verifyWebhookSignature } from "@/lib/payment-gateway";

export async function POST(req: Request) {
  const gw = paymentGatewayStatus();
  if (!gw.ready) {
    return NextResponse.json({ error: "Payment gateway disabled." }, { status: 503 });
  }

  const rawBody = await req.text();
  const sig = req.headers.get("x-webhook-signature") || req.headers.get("hashstring");
  if (!verifyWebhookSignature(rawBody, sig)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  try {
    const payload = JSON.parse(rawBody) as {
      status?: string;
      id?: string;
      metadata?: { contractId?: string };
    };
    const contractId = payload.metadata?.contractId;
    if (payload.status === "paid" && contractId && payload.id) {
      markContractPaid({ contractId, paymentReference: `${gw.provider}:${payload.id}` });
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload." }, { status: 400 });
  }
}
