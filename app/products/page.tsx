import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/plans";

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Produtos</h1>
        <p className="text-muted-foreground">Selecione um produto para ver detalhes e planos.</p>
      </div>
      <Card className="border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Monite para Free Fire</CardTitle>
              <CardDescription>Pacote digital com otimizações, aimbot e ESP.</CardDescription>
            </div>
            <Badge>Disponível</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-muted-foreground">
            Inclui plano Basic e Pro com durações flexíveis (1, 7 ou 30 dias). Keys entregues imediatamente após a compra.
          </p>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-lg border border-border p-3">
              <p className="text-muted-foreground">Basic</p>
              <p className="font-semibold">R$ {plans.basic.prices["1d"]}</p>
              <p className="text-xs text-muted-foreground">1 dia</p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="text-muted-foreground">Basic</p>
              <p className="font-semibold">R$ {plans.basic.prices["7d"]}</p>
              <p className="text-xs text-muted-foreground">7 dias</p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="text-muted-foreground">Pro</p>
              <p className="font-semibold">R$ {plans.pro.prices["1d"]}</p>
              <p className="text-xs text-muted-foreground">1 dia</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button asChild>
            <Link href="/checkout">Comprar</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
