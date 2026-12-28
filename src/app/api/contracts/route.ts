import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";
import { acceptContract, createContract, listContractsForUser, markContractPaid } from "@/lib/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ ok: true, user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role }, contracts: listContractsForUser(user) });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as {
    action?: "create" | "accept" | "mark_paid";
    contractId?: string;
    paymentReference?: string;
    clientEmail?: string;
    clientName?: string;
    clientPhone?: string;
    projectTitle?: string;
    scopeSummary?: string;
    terms?: string[];
    totalAmountSar?: number;
  };

  try {
    if (body.action === "accept" && body.contractId) {
      const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
      const contract = acceptContract({ contractId: body.contractId, user, ip });
      return NextResponse.json({ ok: true, contract });
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden — Admin only" }, { status: 403 });
    }

    if (body.action === "mark_paid" && body.contractId && body.paymentReference) {
      const contract = markContractPaid({ contractId: body.contractId, paymentReference: body.paymentReference });
      return NextResponse.json({ ok: true, contract });
    }

    if (!body.clientEmail || !body.projectTitle || !body.scopeSummary || !body.totalAmountSar) {
      return NextResponse.json({ error: "يرجى تعبئة بريد العميل، عنوان المشروع، الملخص، والسعر الإجمالي." }, { status: 400 });
    }

    const contract = createContract({
      clientEmail: body.clientEmail,
      clientName: body.clientName,
      clientPhone: body.clientPhone,
      projectTitle: body.projectTitle,
      scopeSummary: body.scopeSummary,
      terms: body.terms ?? [],
      totalAmountSar: Number(body.totalAmountSar),
    });
    return NextResponse.json({ ok: true, contract });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Operation failed" }, { status: 400 });
  }
}
