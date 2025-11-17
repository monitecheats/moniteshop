import { registerSchema } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

async function register(formData: FormData) {
  "use server";
  const payload = {
    firstName: formData.get("firstName")?.toString() || "",
    lastName: formData.get("lastName")?.toString() || "",
    email: formData.get("email")?.toString() || "",
    password: formData.get("password")?.toString() || "",
    acceptTerms: Boolean(formData.get("acceptTerms")),
    acceptPrivacy: Boolean(formData.get("acceptPrivacy"))
  };
  const parsed = registerSchema.safeParse(payload);
  if (!parsed.success) {
    return { error: "Invalid data" };
  }
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed.data)
  });
  if (!res.ok) return { error: "Registration failed" };
  return { success: true };
}

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md space-y-6 rounded-xl border border-border bg-card p-6">
      <div>
        <h1 className="text-2xl font-semibold">Criar conta</h1>
        <p className="text-sm text-muted-foreground">Acesse o dashboard para comprar e gerenciar keys.</p>
      </div>
      <form action={register} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="firstName">Primeiro nome</Label>
            <Input id="firstName" name="firstName" required />
          </div>
          <div>
            <Label htmlFor="lastName">Último nome</Label>
            <Input id="lastName" name="lastName" required />
          </div>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required minLength={6} />
        </div>
        <div className="space-y-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="acceptTerms" required /> Aceito os Termos de Serviço
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="acceptPrivacy" required /> Aceito a Política de Privacidade
          </label>
        </div>
        <Button type="submit" className="w-full">
          Registrar
        </Button>
      </form>
    </div>
  );
}
