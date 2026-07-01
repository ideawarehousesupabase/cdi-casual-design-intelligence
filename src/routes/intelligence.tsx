import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { ResponsiveContainer, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { wasteDrivers, digitalTwinStages } from "@/mock-data/operations";
import { GitBranch, Boxes } from "lucide-react";

export const Route = createFileRoute("/intelligence")({
  head: () => ({ meta: [{ title: "Intelligence — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

function Page() {
  return (
    <AppLayout title="Intelligence">
      {/* Section 1: Causal Analysis */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <GitBranch className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Causal Analysis</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Root cause identification, waste driver analysis, and decision mapping.</p>
        
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold mb-4">Root-cause waste drivers (%)</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={wasteDrivers} layout="vertical" margin={{ left: 24 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis type="category" dataKey="cause" stroke="hsl(var(--muted-foreground))" fontSize={12} width={140} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Bar dataKey="impact" fill="hsl(220 70% 55%)" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold mb-4">Causal chain — Friday dinner waste</h3>
              <div className="space-y-3 text-sm">
                {[
                  ["Over-ordering (Mon delivery)", "+18% surplus chicken stock"],
                  ["Prep schedule unchanged", "Standard batch size held"],
                  ["Demand shift (rain forecast)", "Footfall ↓ 22%"],
                  ["Holding-time threshold exceeded", "Yield loss on 2 trays"],
                  ["Disposal at end of service", "12.4 kg waste · £74 cost"],
                ].map(([k, v], i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs grid place-items-center">{i + 1}</div>
                      {i < 4 && <div className="w-px flex-1 bg-border mt-1" />}
                    </div>
                    <div className="pb-3">
                      <div className="font-medium">{k}</div>
                      <div className="text-xs text-muted-foreground">{v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold mb-3">Recommendation reasoning</h3>
              <p className="text-sm text-muted-foreground">
                By analyzing the causal chain, the AI detected the anomaly at the <span className="text-foreground font-medium">Over-ordering</span> stage. 
                If Monday's order had been dynamically adjusted and the Friday prep cycle delayed,
                projected waste would be <span className="text-emerald-500 font-medium">31% lower</span>,
                improving GP margin by <span className="text-emerald-500 font-medium">2.4 points</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-border my-8" />

      {/* Section 2: Digital Twin */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Boxes className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Digital Twin</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Visualizing ingredient movement and yield leakage through the kitchen workflow.</p>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Stage-by-stage yield & operational bottlenecks</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={digitalTwinStages}>
                <defs>
                  <linearGradient id="y" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(160 65% 45%)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(160 65% 45%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="stage" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Area type="monotone" dataKey="yield" stroke="hsl(160 65% 45%)" fill="url(#y)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid gap-3 grid-cols-2 lg:grid-cols-6 mt-6">
          {digitalTwinStages.map((s, i) => (
            <div key={s.stage} className="rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors">
              <div className="text-xs text-muted-foreground">Stage {i + 1}</div>
              <div className="font-semibold mt-1">{s.stage}</div>
              <div className="text-2xl font-semibold mt-2">{s.yield}%</div>
              <div className="text-xs text-red-500">-{s.loss}% leakage</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-5 mt-6">
          <h3 className="text-sm font-semibold mb-3">Ingredient lifecycle workflow</h3>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {digitalTwinStages.map((s, i) => (
              <span key={s.stage} className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground">{s.stage}</span>
                {i < digitalTwinStages.length - 1 && <span className="text-muted-foreground">→</span>}
              </span>
            ))}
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
