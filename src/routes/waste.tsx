import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { Kpi } from "@/components/Kpi";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { wasteTrend, tripleCost, wasteDrivers } from "@/mock-data/operations";
import { Trash2, PoundSterling, Zap, TrendingUp, Leaf, Target, Info } from "lucide-react";

export const Route = createFileRoute("/waste")({
  head: () => ({ meta: [{ title: "Waste & Business Impact — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

function Page() {
  return (
    <AppLayout title="Waste & Business Impact">
      {/* Section 1: Waste Analytics */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Trash2 className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Waste Analytics</h2>
        </div>
        
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-3 mb-6">
          <Kpi label="Food cost loss (week)" value="£17,600" hint="▼ 4% vs avg" accent="text-emerald-500" icon={<PoundSterling />} />
          <Kpi label="Labour loss (week)" value="£12,600" hint="Stable" icon={<Target />} />
          <Kpi label="Utilities loss (week)" value="£4,040" hint="▲ 6%" accent="text-amber-500" icon={<Zap />} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold mb-4">Waste trend (kg)</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <LineChart data={wasteTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Line dataKey="waste" stroke="hsl(0 70% 55%)" strokeWidth={2} name="Actual Waste" />
                  <Line dataKey="predicted" stroke="hsl(160 65% 45%)" strokeWidth={2} strokeDasharray="5 5" name="Predicted" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold mb-4">Triple cost breakdown (£)</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <BarChart data={tripleCost}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="food" fill="hsl(220 70% 55%)" name="Food Loss" />
                  <Bar dataKey="labour" fill="hsl(160 65% 45%)" name="Labour Loss" />
                  <Bar dataKey="utilities" fill="hsl(35 90% 55%)" name="Utility Loss" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 mt-6 w-full lg:w-1/2">
          <h3 className="text-sm font-semibold mb-4">Waste by category</h3>
          <ul className="space-y-3">
            {wasteDrivers.map((d) => (
              <li key={d.cause} className="flex items-center justify-between text-sm">
                <span className="font-medium">{d.cause}</span>
                <div className="flex items-center gap-3 w-1/2">
                  <div className="flex-1 h-2.5 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${d.impact * 2.5}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground w-10 text-right">{d.impact}%</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="w-full h-px bg-border my-8" />

      {/* Section 2: Business Impact */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">Business Impact (Simulated Outcomes)</h2>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
            <Info className="w-3.5 h-3.5" />
            Prototype Simulation Data
          </div>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5 hover:border-emerald-500/50 transition-colors">
            <div className="text-sm text-muted-foreground mb-1">Expected Waste Reduction</div>
            <div className="text-3xl font-bold text-emerald-500">-34%</div>
            <div className="text-xs text-muted-foreground mt-2">Projected monthly avg. reduction across all sites.</div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-5 hover:border-emerald-500/50 transition-colors">
            <div className="text-sm text-muted-foreground mb-1">GP Margin Improvement</div>
            <div className="text-3xl font-bold text-emerald-500">+4.2%</div>
            <div className="text-xs text-muted-foreground mt-2">Direct result of causal recommendations.</div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-5 hover:border-emerald-500/50 transition-colors">
            <div className="text-sm text-muted-foreground mb-1">Estimated Cost Savings</div>
            <div className="text-3xl font-bold text-emerald-500">£142k</div>
            <div className="text-xs text-muted-foreground mt-2">Annualized savings based on current throughput.</div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors">
            <div className="text-sm text-muted-foreground mb-1">Operational Efficiency</div>
            <div className="text-3xl font-bold text-primary">+18%</div>
            <div className="text-xs text-muted-foreground mt-2">Time saved on manual prep forecasting.</div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start mb-1">
              <div className="text-sm text-muted-foreground">Sustainability Improvement</div>
              <Leaf className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-3xl font-bold text-primary">A+ rating</div>
            <div className="text-xs text-muted-foreground mt-2">Projected ESG compliance score.</div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors">
            <div className="text-sm text-muted-foreground mb-1">Carbon Reduction</div>
            <div className="text-3xl font-bold text-primary">24.5 tCO₂e</div>
            <div className="text-xs text-muted-foreground mt-2">Annual reduction in Scope 3 emissions.</div>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-[10px] text-muted-foreground max-w-2xl mx-auto border border-border/50 rounded-lg p-3 bg-card/30">
          The operational metrics, recommendations, and performance indicators displayed in this prototype are generated using simulated datasets and are intended solely to demonstrate the platform's capabilities and user experience.
        </p>
      </div>
    </AppLayout>
  );
}