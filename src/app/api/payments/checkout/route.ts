import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";
import { listContractsForUser } from "@/lib/store";
import { paymentGatewayStatus } from "@/lib/payment-gateway";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const gw = paymentGatewayStatus();
  if (!gw.ready) {
    return NextResponse.json(
      {
        error: "بوابة الدفع الإلكتروني جاهزة للتفعيل وستُتاح فور ربط المفاتيح الرسمية.",
        provider: gw.provider,
        enabled: gw.enabled,
      },
      { status: 503 },
    );
  }

  const body = (await req.json()) as { contractId?: string };
  const contract = listContractsForUser(user).find((c) => c.id === body.contractId);
  if (!contract) return NextResponse.json({ error: "الاتفاق غير موجود." }, { status: 404 });
  if (contract.status !== "ACCEPTED") {
    return NextResponse.json({ error: "يجب المصادقة على الاتفاق قبل الدفع." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    provider: gw.provider,
    contractNumber: contract.contractNumber,
    amountMinor: contract.totalAmountSar * 100,
    currency: contract.currency,
  });
}
