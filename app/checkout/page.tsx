import { PlanId, PlanDuration } from "@/lib/plans";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { orderSchema } from "@/lib/validators";

async function createOrder(formData: FormData) {
  "use server";
  const payload = {
    plan: formData.get("plan")?.toString() as PlanId,
    duration: formData.get("duration")?.toString() as PlanDuration
  };
  const parsed = orderSchema.safeParse(payload);
  if (!parsed.success) {
    return { error: "Dados inválidos" };
  }
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed.data)
  });
  if (res.status === 401) return redirect("/auth/login");
  if (!res.ok) {
    const data = await res.json();
    return { error: data.error || "Falha ao criar pedido" };
  }
  return redirect("/dashboard");
}

export default function CheckoutPage({ searchParams }: { searchParams: { plan?: string } }) {
  const defaultPlan = (searchParams.plan as PlanId) || "basic";
  return (
    <div className="mx-auto max-w-xl space-y-6 rounded-xl border border-border bg-card p-6">
      <div>
        <h1 className="text-2xl font-semibold">Checkout</h1>
        <p className="text-sm text-muted-foreground">Selecione plano e duração. Verificaremos estoque antes de liberar a key.</p>
      </div>
      <form action={createOrder} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="plan">Plano</Label>
          <select
            id="plan"
            name="plan"
            defaultValue={defaultPlan}
            className="w-full rounded-md border border-input bg-background p-2"
          >
            <option value="basic">Basic</option>
            <option value="pro">Pro</option>
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="duration">Duração</Label>
          <select id="duration" name="duration" className="w-full rounded-md border border-input bg-background p-2">
            <option value="1d">1 dia</option>
            <option value="7d">7 dias</option>
            <option value="30d">30 dias</option>
          </select>
        </div>
        <Button type="submit" className="w-full">
          Confirmar compra
        </Button>
      </form>
    </div>
  );
}
