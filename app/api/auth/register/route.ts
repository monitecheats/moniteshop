import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validators";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { hashPassword, signSession, setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success || !parsed.data.acceptTerms || !parsed.data.acceptPrivacy) {
      return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    }
    await connectDB();
    const existing = await User.findOne({ email: parsed.data.email });
    if (existing) return NextResponse.json({ error: "Email já utilizado" }, { status: 400 });
    const passwordHash = await hashPassword(parsed.data.password);
    const user = await User.create({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email.toLowerCase(),
      passwordHash,
      acceptedTermsAt: new Date(),
      acceptedPrivacyAt: new Date()
    });
    const token = signSession({ userId: user._id.toString(), email: user.email, role: user.role });
    setSessionCookie(token);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao registrar" }, { status: 500 });
  }
}
