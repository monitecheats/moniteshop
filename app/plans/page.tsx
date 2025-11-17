import { headers } from "next/headers";
import { detectLocale, formatPrice } from "@/lib/utils";
import { dictionary } from "@/lib/i18n";
import { plans } from "@/lib/plans";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PlansPage() {
  const headerList = headers();
  const locale = detectLocale(headerList.get("accept-language") || "");
  const t = dictionary[locale];
  const durations = ["1d", "7d", "30d"] as const;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{t.plansTitle}</h1>
        <p className="text-muted-foreground">Selecione o plano que melhor se encaixa.</p>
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
    </div>
  );
}
