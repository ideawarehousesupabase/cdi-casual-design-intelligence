import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { Kpi } from "@/components/Kpi";
import { Package, AlertTriangle, Snowflake, ArrowRightLeft } from "lucide-react";
import { inventory, ingredientUsage } from "@/mock-data/operations";
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/inventory")({
  head: () => ({ meta: [{ title: "Inventory — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

const riskColor = (r: string) => r === "high"
  ? "bg-red-500/15 text-red-500"
  : r === "medium" ? "bg-amber-500/15 text-amber-500" : "bg-emerald-500/15 text-emerald-500";

// Mock data for stock movement
const stockMovement = [
  { day: "Mon", stock: 120, usage: 20 },
  { day: "Tue", stock: 100, usage: 25 },
  { day: "Wed", stock: 150, usage: 18 }, // Delivery day
  { day: "Thu", stock: 132, usage: 22 },
  { day: "Fri", stock: 110, usage: 30 },
  { day: "Sat", stock: 80, usage: 35 },
  { day: "Sun", stock: 45, usage: 20 },
];

function Page() {
  return (
    <AppLayout title="Inventory & Ingredient Tracking">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-4">
        <Kpi label="SKUs tracked" value="248" hint="Perishable + dry" icon={<Package />} />
        <Kpi label="Expiring ≤ 3 days" value="14" hint="Action required" accent="text-amber-500" icon={<AlertTriangle />} />
        <Kpi label="Stock Turnover Rate" value="4.2" hint="Days avg" accent="text-emerald-500" icon={<ArrowRightLeft />} />
        <Kpi label="Cold-storage utilisation" value="78%" hint="Within range" icon={<Snowflake />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Ingredient usage trends</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={ingredientUsage}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Bar dataKey="value" fill="hsl(160 65% 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Stock levels vs Production Usage</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={stockMovement}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Line type="monotone" dataKey="stock" stroke="hsl(220 70% 55%)" strokeWidth={2} name="Total Stock" />
                <Line type="monotone" dataKey="usage" stroke="hsl(340 70% 55%)" strokeWidth={2} name="Daily Usage" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 mt-6">
        <h3 className="text-sm font-semibold mb-4">Perishable inventory linked with production</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground uppercase">
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3">SKU</th>
                <th className="text-left py-2 px-3">Ingredient</th>
                <th className="text-left py-2 px-3">Quantity</th>
                <th className="text-left py-2 px-3">Expires</th>
                <th className="text-left py-2 px-3">Production Link</th>
                <th className="text-left py-2 px-3">Waste risk</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((i) => (
                <tr key={i.sku} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                  <td className="py-2.5 px-3 font-mono text-xs">{i.sku}</td>
                  <td className="py-2.5 px-3 font-medium">{i.name}</td>
                  <td className="py-2.5 px-3">{i.qty}</td>
                  <td className="py-2.5 px-3">{i.expiresIn}</td>
                  <td className="py-2.5 px-3 text-xs text-muted-foreground">
                    {i.risk === 'high' ? 'Overstocked for forecast' : 'Aligned with prep plan'}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md ${riskColor(i.risk)}`}>{i.risk}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}