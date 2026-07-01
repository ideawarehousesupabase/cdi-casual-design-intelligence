import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { Kpi } from "@/components/Kpi";
import { Activity, Timer, Bell, CheckCircle2, Loader2, X } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { efficiency, productionBatches, alerts } from "@/mock-data/operations";
import { useState } from "react";

export const Route = createFileRoute("/operations")({
  head: () => ({ meta: [{ title: "Operations — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

const badge = (s: string) => s === "high"
  ? "bg-red-500/15 text-red-500"
  : s === "medium" ? "bg-amber-500/15 text-amber-500" : "bg-emerald-500/15 text-emerald-500";

type FlowState = "idle" | "confirm" | "loading" | "success";

function Page() {
  const [localEfficiency, setLocalEfficiency] = useState([...efficiency]);
  const [appliedAlerts, setAppliedAlerts] = useState<Set<string>>(new Set());
  const [flowState, setFlowState] = useState<FlowState>("idle");
  const [selectedAlert, setSelectedAlert] = useState<typeof alerts[0] | null>(null);
  const [loadingMsg, setLoadingMsg] = useState("");

  const startFlow = (alert: typeof alerts[0]) => {
    setSelectedAlert(alert);
    setFlowState("confirm");
  };

  const cancelFlow = () => {
    setFlowState("idle");
    setSelectedAlert(null);
  };

  const confirmApply = () => {
    setFlowState("loading");
    setLoadingMsg("Applying Recommendation...");
    
    setTimeout(() => setLoadingMsg("Updating operational plan..."), 600);
    setTimeout(() => setLoadingMsg("Calculating projected impact..."), 1200);
    
    setTimeout(() => {
      setFlowState("success");
      setAppliedAlerts(new Set([...appliedAlerts, selectedAlert!.id]));
      
      // Bump efficiency for visual impact
      setLocalEfficiency(prev => {
        const newEff = [...prev];
        const lastIdx = newEff.length - 1;
        newEff[lastIdx] = { ...newEff[lastIdx], value: Math.min(100, newEff[lastIdx].value + 3) };
        return newEff;
      });
    }, 1800);
  };

  const closeSuccess = () => {
    setFlowState("idle");
    setSelectedAlert(null);
  };

  return (
    <AppLayout title="Operations">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        <Kpi label="Active batches" value="12" hint="3 in cooking · 4 holding" icon={<Activity />} />
        <Kpi label="Avg prep time" value="14m" hint="▼ 2m vs target" accent="text-emerald-500" icon={<Timer />} />
        <Kpi label="Production variance" value="-3%" hint="Within tolerance" accent="text-emerald-500" icon={<Activity />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold mb-4">Live operational efficiency (%)</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <LineChart data={localEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                  <Line type="monotone" dataKey="value" stroke="hsl(160 65% 45%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold mb-4">Batch monitoring</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs text-muted-foreground uppercase">
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3">Batch</th>
                    <th className="text-left py-2 px-3">Item</th>
                    <th className="text-left py-2 px-3">Qty</th>
                    <th className="text-left py-2 px-3">Status</th>
                    <th className="text-left py-2 px-3">Variance</th>
                  </tr>
                </thead>
                <tbody>
                  {productionBatches.map((b) => (
                    <tr key={b.id} className="border-b border-border/50">
                      <td className="py-2.5 px-3 font-mono text-xs">{b.id}</td>
                      <td className="py-2.5 px-3">{b.item}</td>
                      <td className="py-2.5 px-3">{b.qty}</td>
                      <td className="py-2.5 px-3">
                        <span className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">{b.status}</span>
                      </td>
                      <td className={`py-2.5 px-3 font-medium ${b.variance < 0 ? "text-red-500" : b.variance > 0 ? "text-emerald-500" : "text-muted-foreground"}`}>
                        {b.variance > 0 ? "+" : ""}{b.variance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold mb-4">Production timeline</h3>
            <ol className="relative border-l border-border pl-6 space-y-4">
              {["08:00 — Delivery received", "09:15 — Prep cycle started", "11:00 — Cooking station 1 active",
                "12:30 — Service line ready", "14:00 — Mid-shift holding refresh", "18:00 — Dinner prep cycle"].map((t, i) => (
                <li key={i} className="text-sm">
                  <span className="absolute -left-1.5 w-3 h-3 rounded-full bg-primary" />
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">AI Prescriptive Alerts</h3>
            </div>
            <ul className="space-y-4">
              {alerts.map((a) => {
                const isApplied = appliedAlerts.has(a.id);
                return (
                  <li key={a.id} className="rounded-lg border border-border p-4 bg-background">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        {isApplied ? (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-semibold">
                            IMPLEMENTED
                          </span>
                        ) : (
                          <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${badge(a.severity)} font-semibold`}>
                            {a.severity}
                          </span>
                        )}
                      </div>
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{a.issue}</h4>
                    
                    <div className="text-xs space-y-2 mt-3 text-muted-foreground">
                      <p><strong className="text-foreground">Root Cause:</strong> {a.rootCause}</p>
                      <p><strong className="text-foreground">Recommendation:</strong> {a.recommendation}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-border/50 text-xs">
                      <div>
                        <span className="block text-muted-foreground">Confidence</span>
                        <span className="font-medium text-emerald-500">{a.confidence}</span>
                      </div>
                      <div>
                        <span className="block text-muted-foreground">Est. Savings</span>
                        <span className="font-medium text-emerald-500">{a.savings}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-muted-foreground">Expected Impact</span>
                        <span className="font-medium">{a.improvement}</span>
                      </div>
                    </div>

                    {isApplied ? (
                      <div className="mt-4 text-center">
                        <button disabled className="w-full flex items-center justify-center gap-1 text-xs bg-emerald-500/10 text-emerald-500 py-2 rounded-md font-medium border border-emerald-500/20">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Recommendation Applied
                        </button>
                        <span className="block mt-2 text-[10px] text-muted-foreground">Applied at {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    ) : (
                      <button 
                        onClick={() => startFlow(a)}
                        className="w-full mt-4 flex items-center justify-center gap-1 text-xs bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-colors font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Apply Recommendation
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-[10px] text-muted-foreground max-w-2xl mx-auto border border-border/50 rounded-lg p-3 bg-card/30">
          The operational metrics, recommendations, and performance indicators displayed in this prototype are generated using simulated datasets and are intended solely to demonstrate the platform's capabilities and user experience.
        </p>
      </div>

      {/* Confirmation Modal */}
      {flowState === "confirm" && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-3">Apply AI Recommendation?</h2>
              <p className="text-sm text-muted-foreground mb-6">
                You are about to apply the AI-generated operational recommendation. This action is simulated for demonstration purposes only.
              </p>
              
              <div className="flex gap-3 justify-end mt-4">
                <button onClick={cancelFlow} className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted text-foreground transition-colors">
                  Cancel
                </button>
                <button onClick={confirmApply} className="px-4 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                  Apply Recommendation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Modal */}
      {flowState === "loading" && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-sm p-8 flex flex-col items-center justify-center text-center">
            <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
            <h2 className="text-lg font-semibold">{loadingMsg}</h2>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {flowState === "success" && selectedAlert && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-emerald-500/20 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 pb-4 flex items-center gap-3 border-b border-border bg-emerald-500/5">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Recommendation Applied Successfully</h2>
            </div>
            
            <div className="p-6">
              <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Status</span>
                  <span className="font-medium text-emerald-500">Implemented (Simulation)</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Estimated Savings</span>
                  <span className="font-medium">{selectedAlert.savings}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Expected Improvement</span>
                  <span className="font-medium">{selectedAlert.improvement}</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-muted-foreground">Confidence Score</span>
                  <span className="font-medium text-emerald-500">{selectedAlert.confidence}</span>
                </div>
              </div>

              <div className="mt-8 p-3 bg-muted/50 rounded-lg border border-border text-center">
                <p className="text-xs text-muted-foreground">
                  This is a simulated prototype action. No real production systems or operational data have been modified.
                </p>
              </div>
              
              <button onClick={closeSuccess} className="w-full mt-6 px-4 py-2.5 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
