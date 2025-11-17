import { loginSchema } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";

async function login(formData: FormData) {
  "use server";
  const payload = {
    email: formData.get("email")?.toString() || "",
    password: formData.get("password")?.toString() || ""
  };
  const parsed = loginSchema.safeParse(payload);
  if (!parsed.success) return { error: "Invalid data" };
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed.data)
  });
  if (!res.ok) return { error: "Login failed" };
  return { success: true };
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md space-y-6 rounded-xl border border-border bg-card p-6">
      <div>
        <h1 className="text-2xl font-semibold">Entrar</h1>
        <p className="text-sm text-muted-foreground">Acesse sua conta para visualizar pedidos e comprar keys.</p>
      </div>
      <form action={login} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required />
        </div>
        <Button type="submit" className="w-full">
          Login
        </Button>
      </form>
      <p className="text-sm text-muted-foreground">
        Ainda não tem conta? <Link className="text-primary" href="/auth/register">Registrar</Link>
      </p>
    </div>
  );
}
