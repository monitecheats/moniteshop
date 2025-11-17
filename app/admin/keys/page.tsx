import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Key } from "@/models/Key";
import { addKeySchema } from "@/lib/validators";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

async function addKey(formData: FormData) {
  "use server";
  const payload = {
    key: formData.get("key")?.toString() || "",
    plan: formData.get("plan")?.toString() as "basic" | "pro",
    duration: formData.get("duration")?.toString() as "1d" | "7d" | "30d"
  };
  const parsed = addKeySchema.safeParse(payload);
  if (!parsed.success) return { error: "Dados inválidos" };
  await connectDB();
  await Key.create({ ...parsed.data });
  return { ok: true };
}

export default async function AdminKeysPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return redirect("/");
  await connectDB();
  const keys = await Key.find().sort({ createdAt: -1 }).lean();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admin - Keys</h1>
        <p className="text-sm text-muted-foreground">Gerencie estoque de keys.</p>
      </div>
      <form action={addKey} className="grid grid-cols-4 gap-3 rounded-lg border border-border bg-card p-4">
        <div className="col-span-2 space-y-2">
          <Label htmlFor="key">Key</Label>
          <input id="key" name="key" className="w-full rounded-md border border-input bg-background p-2" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan">Plano</Label>
          <select id="plan" name="plan" className="w-full rounded-md border border-input bg-background p-2">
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
        <div className="col-span-4 flex justify-end">
          <Button type="submit">Adicionar</Button>
        </div>
      </form>
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Key</TableHead>
              <TableHead>Plano</TableHead>
              <TableHead>Duração</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((key) => (
              <TableRow key={key._id.toString()}>
                <TableCell className="font-mono text-xs">{key.key}</TableCell>
                <TableCell>{key.plan}</TableCell>
                <TableCell>{key.duration}</TableCell>
                <TableCell>{key.isUsed ? "Usada" : "Disponível"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
