import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) return redirect("/auth/login");
  await connectDB();
  const orders = await Order.find({ userId: user._id }).sort({ createdAt: -1 }).lean();

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      <aside className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-lg font-semibold mb-4">Conta</h2>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>{user.firstName + " " + user.lastName}</p>
          <p>{user.email}</p>
        </div>
        <div className="mt-4 space-y-2">
          <Link href="/products" className="block rounded-md bg-secondary px-3 py-2 text-secondary-foreground">
            Produtos
          </Link>
          <Link href="/checkout" className="block rounded-md bg-primary px-3 py-2 text-primary-foreground">
            Comprar novamente
          </Link>
        </div>
      </aside>
      <div className="lg:col-span-3 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Minhas keys</h1>
            <p className="text-sm text-muted-foreground">Histórico de pedidos e downloads.</p>
          </div>
          <Link href="/api/auth/logout" className="text-sm text-muted-foreground underline">
            Sair
          </Link>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plano</TableHead>
                <TableHead>Duração</TableHead>
                <TableHead>Key</TableHead>
                <TableHead>Download</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-muted-foreground">
                    Nenhum pedido ainda.
                  </TableCell>
                </TableRow>
              )}
              {orders.map((order) => (
                <TableRow key={order._id.toString()}>
                  <TableCell>
                    <Badge variant={order.plan === "pro" ? "default" : "secondary"}>{order.plan}</Badge>
                  </TableCell>
                  <TableCell>{order.duration}</TableCell>
                  <TableCell>
                    <span className="font-mono text-sm">{order.keyCode}</span>
                  </TableCell>
                  <TableCell>
                    <Link className="text-primary" href={order.downloadUrl}>
                      Download
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
