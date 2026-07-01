import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { Download, FileText, FileBarChart, Leaf, FileCheck, Target, Eye, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

const reportData = [
  { 
    name: "Waste Analytics Q2 Report", 
    category: "Waste", 
    size: "2.8 MB", 
    date: "2026-05-18",
    description: "Comprehensive breakdown of food, labour, and utility losses with causal analysis.",
    icon: <FileBarChart className="w-5 h-5 text-primary" />
  },
  { 
    name: "Executive Summary", 
    category: "Finance", 
    size: "640 KB", 
    date: "2026-05-22",
    description: "High-level overview of GP Margin improvement and estimated cost savings.",
    icon: <Target className="w-5 h-5 text-emerald-500" />
  },
  { 
    name: "Weekly ESG Report", 
    category: "ESG", 
    size: "1.2 MB", 
    date: "2026-05-20",
    description: "Sustainability metrics, carbon reduction mapping, and ESG compliance score.",
    icon: <Leaf className="w-5 h-5 text-emerald-500" />
  },
  { 
    name: "Operational Summary", 
    category: "Operations", 
    size: "1.6 MB", 
    date: "2026-05-23",
    description: "Production timeline efficiency, active batch variance, and bottleneck identification.",
    icon: <FileText className="w-5 h-5 text-primary" />
  },
  { 
    name: "HACCP Compliance Export", 
    category: "Compliance", 
    size: "920 KB", 
    date: "2026-05-21",
    description: "Full log of temperature controls, cross-contamination checks, and audit readiness.",
    icon: <FileCheck className="w-5 h-5 text-amber-500" />
  },
];

function Page() {
  const [previewReport, setPreviewReport] = useState<typeof reportData[0] | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleExport = (name: string) => {
    setToastMsg(`Exporting ${name} as PDF...`);
    setTimeout(() => {
      setToastMsg(`Successfully exported ${name}. Check your downloads.`);
      setTimeout(() => setToastMsg(null), 3000);
    }, 1500);
  };

  return (
    <AppLayout title="Reports & Exports">
      <div className="mb-6 max-w-3xl">
        <p className="text-sm text-muted-foreground">
          Generate, preview, and export enterprise-grade reports detailing operational efficiency, waste reduction, and compliance readiness.
        </p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative">
        {reportData.map((r) => (
          <div key={r.name} className="flex flex-col rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary grid place-items-center">
                {r.icon}
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded bg-secondary/50 text-muted-foreground">{r.category}</span>
            </div>
            
            <h3 className="font-semibold text-base mb-1">{r.name}</h3>
            <div className="text-xs text-muted-foreground mb-3 flex items-center gap-2">
              <span>{r.date}</span>
              <span>&bull;</span>
              <span>{r.size}</span>
            </div>
            
            <p className="text-sm text-muted-foreground flex-1 mb-6">
              {r.description}
            </p>
            
            <div className="grid grid-cols-2 gap-2 mt-auto">
              <button 
                onClick={() => setPreviewReport(r)}
                className="flex items-center justify-center gap-2 text-xs rounded-md bg-secondary text-secondary-foreground py-2.5 hover:bg-secondary/80 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
              <button 
                onClick={() => handleExport(r.name)}
                className="flex items-center justify-center gap-2 text-xs rounded-md bg-primary text-primary-foreground py-2.5 hover:bg-primary/90 transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Export PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-4 right-4 bg-foreground text-background px-4 py-3 rounded-md shadow-lg z-50 text-sm font-medium animate-in slide-in-from-bottom-5">
          {toastMsg}
        </div>
      )}

      {/* Preview Modal */}
      {previewReport && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                {previewReport.icon}
                <h2 className="font-semibold">{previewReport.name} Preview</h2>
              </div>
              <button onClick={() => setPreviewReport(null)} className="p-1 rounded-md hover:bg-muted text-muted-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold border-b border-border pb-2 mb-4">CONFIDENTIAL & PROPRIETARY</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                    <div>
                      <p className="text-muted-foreground">Report Type:</p>
                      <p className="font-medium">{previewReport.category}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Generated On:</p>
                      <p className="font-medium">{previewReport.date}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {previewReport.category === "Waste" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-muted/40 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Total Food Waste Segregated</p>
                        <p className="text-xl font-bold">142 kg</p>
                      </div>
                      <div className="p-4 bg-muted/40 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Scope 3 Emissions Est.</p>
                        <p className="text-xl font-bold">360 kg CO2e</p>
                      </div>
                    </div>
                  )}
                  {previewReport.category === "Finance" && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-muted/40 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Est. Cost Savings</p>
                        <p className="text-xl font-bold text-emerald-500">£1,240.00</p>
                      </div>
                      <div className="p-4 bg-muted/40 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">GP Margin Improvement</p>
                        <p className="text-xl font-bold text-emerald-500">+1.2%</p>
                      </div>
                    </div>
                  )}
                  {previewReport.category === "Operations" && (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Key Findings</h4>
                      <ul className="text-sm space-y-2 text-muted-foreground list-disc pl-4">
                        <li>Active batch variance reduced by 4% over the quarter.</li>
                        <li>Prep timeline efficiency improved; average delay down to 14m.</li>
                        <li>Overproduction of high-cost items (e.g., protein) remains a primary bottleneck.</li>
                      </ul>
                    </div>
                  )}
                  {previewReport.category === "Compliance" && (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Audit Summary</h4>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        <li><span className="text-emerald-500 mr-2">✓</span> Temperature logs verified (24h)</li>
                        <li><span className="text-emerald-500 mr-2">✓</span> Cross-contamination controls passed</li>
                        <li><span className="text-emerald-500 mr-2">✓</span> Critical control points audited</li>
                        <li><span className="text-amber-500 mr-2">⚠</span> 1 minor non-conformance pending review</li>
                      </ul>
                    </div>
                  )}
                  {previewReport.category === "ESG" && (
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-muted/40 rounded-lg text-center">
                        <p className="text-xs text-muted-foreground mb-1">Score</p>
                        <p className="text-xl font-bold text-emerald-500">88/100</p>
                      </div>
                      <div className="col-span-2 p-4 bg-muted/40 rounded-lg flex items-center">
                         <p className="text-sm text-muted-foreground">Sustainability metrics and carbon reduction mapping are fully aligned with Q2 targets.</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-muted/30 rounded-lg border border-border mt-8">
                  <p className="text-sm italic text-muted-foreground text-center">
                    This is a simulated preview of the {previewReport.name}. 
                    In the full version, detailed charts, tables, and AI-generated causal insights will be rendered here.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border flex justify-end">
              <button 
                onClick={() => { setPreviewReport(null); handleExport(previewReport.name); }}
                className="flex items-center gap-2 text-sm rounded-md bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition-colors"
              >
                <Download className="w-4 h-4" /> Download Full PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}