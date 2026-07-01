import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { Brain, Target, ShieldCheck, Zap, Factory, GraduationCap, Building2, UtensilsCrossed, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About CDI — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

function Page() {
  return (
    <AppLayout title="About Causal Decision Intelligence (CDI)">
      
      {/* What is CDI */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold">What is Causal Decision Intelligence?</h2>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          Causal Decision Intelligence (CDI) is an enterprise-grade AI operational platform designed to transform commercial kitchens and institutional food environments. It moves beyond traditional descriptive analytics (what happened) to prescriptive action (what to do about it), powered by causal AI that understands the underlying root causes of production drift, yield leakage, and demand volatility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        {/* Problem Statement */}
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
          <div className="flex items-center gap-2 mb-4 text-red-500">
            <Target className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Problem Statement</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The food-service industry operates in a high-volatility environment where margins are incredibly thin. Current systems (POS, Inventory, ERP) operate in silos and only report data historically. This leads to massive food waste, unoptimized production cycles, over-ordering, holding-time failures, and compromised sustainability goals. Managers are forced to make reactive decisions rather than proactive ones.
          </p>
        </div>

        {/* Solution */}
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
          <div className="flex items-center gap-2 mb-4 text-emerald-500">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="text-lg font-semibold">The CDI Solution</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            CDI acts as an operational command center. By ingesting real-time data from edge devices, POS, and inventory systems, our Causal Engine creates a Digital Twin of the kitchen workflow. It continuously monitors production, identifies bottlenecks, predicts waste before it happens, and generates high-confidence, actionable recommendations to adjust production dynamically—saving costs and reducing environmental impact.
          </p>
        </div>
      </div>

      {/* Core Technologies */}
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-6">Core Technologies</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { title: "Causal Decision Intelligence", desc: "Understanding the 'why' behind data." },
            { title: "Digital Twin", desc: "Virtual mapping of physical workflows." },
            { title: "Predictive Analytics", desc: "Forecasting demand and waste." },
            { title: "Prescriptive Recommendations", desc: "Actionable AI adjustments." },
            { title: "Edge Intelligence", desc: "Local, offline-resilient processing." }
          ].map((tech) => (
            <div key={tech.title} className="rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors">
              <Zap className="w-5 h-5 text-primary mb-3" />
              <h4 className="font-semibold text-sm mb-2">{tech.title}</h4>
              <p className="text-xs text-muted-foreground">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
        {/* Target Industries */}
        <div>
          <h2 className="text-xl font-bold mb-6">Target Industries</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: "Hospitals", icon: <Building2 className="w-4 h-4" /> },
              { name: "Universities", icon: <GraduationCap className="w-4 h-4" /> },
              { name: "Hotels", icon: <Building2 className="w-4 h-4" /> },
              { name: "Restaurant Chains", icon: <UtensilsCrossed className="w-4 h-4" /> },
              { name: "Care Homes", icon: <Building2 className="w-4 h-4" /> },
              { name: "Commercial Kitchens", icon: <Factory className="w-4 h-4" /> },
            ].map((ind) => (
              <div key={ind.name} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                <div className="text-primary">{ind.icon}</div>
                <span className="text-sm font-medium">{ind.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div>
          <h2 className="text-xl font-bold mb-6">Key Benefits</h2>
          <ul className="space-y-4">
            {[
              "Reduced food waste and yield leakage",
              "Better, proactive production decisions",
              "Improved operational efficiency and staff allocation",
              "Lower operating costs and increased GP margins",
              "Enhanced sustainability and carbon reduction (Scope 3)",
              "Automated ESG reporting and regulatory compliance"
            ].map((benefit, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-sm text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
    </AppLayout>
  );
}
