import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/validators";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Key } from "@/models/Key";
import { Order } from "@/models/Order";
import { plans } from "@/lib/plans";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  await connectDB();
  const price = plans[parsed.data.plan].prices[parsed.data.duration];
  const keyDoc = await Key.findOneAndUpdate(
    { plan: parsed.data.plan, duration: parsed.data.duration, isUsed: false },
    { $set: { isUsed: true, assignedToUserId: session.userId, soldAt: new Date() } },
    { new: true }
  );
  if (!keyDoc) return NextResponse.json({ error: "Estoque indisponível" }, { status: 400 });
  await Order.create({
    userId: session.userId,
    plan: parsed.data.plan,
    duration: parsed.data.duration,
    price,
    keyCode: keyDoc.key
  });
  return NextResponse.json({ ok: true, key: keyDoc.key });
}
