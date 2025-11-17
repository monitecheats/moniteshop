import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validators";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { signSession, setSessionCookie, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    await connectDB();
    const user = await User.findOne({ email: parsed.data.email.toLowerCase() });
    if (!user) return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
    const valid = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!valid) return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
    const token = signSession({ userId: user._id.toString(), email: user.email, role: user.role });
    setSessionCookie(token);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao autenticar" }, { status: 500 });
  }
}
