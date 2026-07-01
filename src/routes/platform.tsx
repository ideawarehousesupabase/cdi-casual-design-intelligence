import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { Kpi } from "@/components/Kpi";
import { Plug, Check, Plus, Wifi, WifiOff, Cpu, HardDrive, Network, Database, Brain, ArrowDown } from "lucide-react";
import { integrations, edgeNodes } from "@/mock-data/operations";
import { useState } from "react";

export const Route = createFileRoute("/platform")({
  head: () => ({ meta: [{ title: "Platform Architecture — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

function Page() {
  const [localIntegrations, setLocalIntegrations] = useState(integrations);

  const toggleIntegration = (name: string) => {
    setLocalIntegrations((prev) => 
      prev.map((i) => i.name === name ? { ...i, status: i.status === "Connected" ? "Disconnected" : "Connected" } : i)
    );
  };

  return (
    <AppLayout title="Platform Architecture & Integrations">
      {/* Section 1: Platform Architecture */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Network className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">System Architecture</h2>
        </div>
        
        <div className="rounded-xl border border-border bg-card p-8">
          <div className="max-w-3xl mx-auto space-y-4">
            
            {/* Input Layer */}
            <div className="grid grid-cols-4 gap-4 text-center">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/50 text-sm font-medium">POS Systems</div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/50 text-sm font-medium">Inventory Data</div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/50 text-sm font-medium">ERP Platforms</div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/50 text-sm font-medium">IoT Devices</div>
            </div>
            
            <div className="flex justify-center text-muted-foreground"><ArrowDown className="w-5 h-5" /></div>
            
            {/* Data Layer */}
            <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 text-center flex items-center justify-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              <span className="font-semibold text-primary">Data Collection & Edge Processing Layer</span>
            </div>
            
            <div className="flex justify-center text-muted-foreground"><ArrowDown className="w-5 h-5" /></div>
            
            {/* Engine Layer */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Causal Decision Engine
              </div>
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Digital Twin Engine
              </div>
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Decision Intelligence Engine
              </div>
            </div>
            
            <div className="flex justify-center text-muted-foreground"><ArrowDown className="w-5 h-5" /></div>
            
            {/* Output Layer */}
            <div className="p-4 rounded-lg bg-foreground text-background text-center flex items-center justify-center gap-2 shadow-lg">
              <Brain className="w-5 h-5" />
              <span className="font-bold tracking-wide">Operational Command Dashboard</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-border my-8" />

      {/* Section 2: Integrations */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Plug className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Integrations</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Connect CDI to your existing operational systems.</p>
        
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {localIntegrations.map((i) => (
            <div key={i.name} className="rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-md bg-secondary grid place-items-center text-secondary-foreground">
                  <Plug className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{i.type}</span>
              </div>
              <div className="mt-4 font-semibold">{i.name}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {i.type === "POS" ? "Point-of-sale syncing" : i.type === "ERP" ? "Enterprise resource planning" : "Custom integration endpoint"}
              </div>
              <button 
                onClick={() => toggleIntegration(i.name)}
                className={`mt-4 w-full flex items-center justify-center gap-2 text-sm rounded-md py-2 transition-colors ${
                  i.status === "Connected"
                    ? "bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {i.status === "Connected" ? <><Check className="w-4 h-4" /> Connected</> : <><Plus className="w-4 h-4" /> Connect</>}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-border my-8" />

      {/* Section 3: Edge Intelligence */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Cpu className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Edge Intelligence</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Monitor local offline processing and system uptime.</p>
        
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-3 mb-6">
          <Kpi label="Edge nodes online" value="3 / 4" hint="1 in local cache mode" accent="text-amber-500" icon={<Cpu />} />
          <Kpi label="Average latency" value="13 ms" hint="Edge AI inference" accent="text-emerald-500" icon={<Wifi />} />
          <Kpi label="Local processing" value="92%" hint="Offline-resilient" icon={<HardDrive />} />
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Edge node health</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs uppercase text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3">Node</th>
                  <th className="text-left py-2 px-3">Site</th>
                  <th className="text-left py-2 px-3">Status</th>
                  <th className="text-left py-2 px-3">Latency</th>
                  <th className="text-left py-2 px-3">Mode</th>
                </tr>
              </thead>
              <tbody>
                {edgeNodes.map((n) => (
                  <tr key={n.id} className="border-b border-border/50 hover:bg-accent/30 transition-colors">
                    <td className="py-2.5 px-3 font-mono text-xs">{n.id}</td>
                    <td className="py-2.5 px-3">{n.site}</td>
                    <td className="py-2.5 px-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${n.status === "Online" ? "text-emerald-500" : "text-red-500"}`}>
                        {n.status === "Online" ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                        {n.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">{n.latency}</td>
                    <td className="py-2.5 px-3 text-muted-foreground">{n.mode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
