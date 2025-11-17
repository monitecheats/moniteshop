import { headers } from "next/headers";
import { detectLocale, formatPrice } from "@/lib/utils";
import { dictionary } from "@/lib/i18n";
import { plans } from "@/lib/plans";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function HomePage() {
  const headerList = headers();
  const locale = detectLocale(headerList.get("accept-language") || "");
  const t = dictionary[locale];
  const durations = ["1d", "7d", "30d"] as const;

  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-2 items-center">
        <div className="space-y-4">
          <Badge variant="outline">Monite Free Fire</Badge>
          <h1 className="text-4xl font-bold leading-tight">{t.heroTitle}</h1>
          <p className="text-lg text-muted-foreground">{t.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="#plans">{t.cta}</Link>
            </Button>
            <Button variant="secondary">{t.heroCTASecondary}</Button>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 shadow">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Monite Premium</h2>
            <p className="text-muted-foreground">
              A experiência definitiva para Free Fire com aimbot, ESP, otimizações de desempenho e segurança. Tudo com entrega imediata de keys.
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border p-4">
                <p className="text-muted-foreground">Básico</p>
                <p className="text-xl font-semibold">R$ 15</p>
                <p className="text-xs text-muted-foreground">1 dia</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-muted-foreground">Pro</p>
                <p className="text-xl font-semibold">R$ 25</p>
                <p className="text-xs text-muted-foreground">1 dia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="plans" className="space-y-4">
        <div>
          <h2 className="text-3xl font-bold">{t.plansTitle}</h2>
          <p className="text-muted-foreground">Escolha o plano e a duração ideal para você.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {Object.values(plans).map((plan) => (
            <Card key={plan.id} className="border-border/60">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>
                    {plan.id === "basic" ? "Recursos essenciais" : "Tudo do Basic + extras exclusivos"}
                  </CardDescription>
                </div>
                <Badge variant={plan.id === "basic" ? "secondary" : "default"}>
                  {plan.id === "basic" ? "🥉" : "🏅"} {plan.id === "basic" ? "Basic" : "Pro"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {durations.map((duration) => (
                    <div key={duration} className="rounded-lg border border-border p-3">
                      <p className="text-sm text-muted-foreground">{duration}</p>
                      <p className="text-xl font-semibold">{formatPrice(plan.prices[duration])}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <span>•</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="w-full">
                  <Link href={`/checkout?plan=${plan.id}`}>{t.buyNow}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
