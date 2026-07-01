import { createFileRoute } from "@tanstack/react-router";
import { Protected } from "@/components/Protected";
import { AppLayout } from "@/components/AppLayout";
import { ShieldCheck, FileCheck, Stethoscope, Lock, X, FileText, Loader2, Download, Leaf } from "lucide-react";
import { compliance } from "@/mock-data/operations";
import { useState } from "react";

export const Route = createFileRoute("/esg")({
  head: () => ({ meta: [{ title: "ESG & Compliance — CDI" }] }),
  component: () => (<Protected><Page /></Protected>),
});

function Page() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowReport(true);
    }, 1500);
  };

  const handleDownload = () => {
    setToastMsg("Downloading full ESG report PDF...");
    setTimeout(() => setToastMsg(null), 3000);
    setShowReport(false);
  };

  return (
    <AppLayout title="ESG & Compliance">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {compliance.map((c) => (
          <div key={c.name} className="rounded-xl border border-border bg-card p-5">
            <div className="text-xs text-muted-foreground">{c.name}</div>
            <div className="text-3xl font-semibold mt-2">{c.score}</div>
            <div className="text-xs text-emerald-500 mt-1">{c.status}</div>
            <div className="mt-3 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${c.score}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mt-6">
        <div className="rounded-xl border border-border bg-card p-5 flex flex-col items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileCheck className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-semibold">UK Waste Regulation reporting</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Auto-generated weekly submissions covering food waste segregation, disposal routes and
              Scope 3 emissions accounting.
            </p>
          </div>
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="mt-6 text-sm rounded-md bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</> : "Generate this week's report"}
          </button>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <h3 className="text-sm font-semibold">HACCP compliance</h3>
          </div>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li>✓ Temperature logs verified · 24h</li>
            <li>✓ Cross-contamination controls passed</li>
            <li>✓ Critical control points audited</li>
            <li>⚠ 1 minor non-conformance pending review</li>
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Stethoscope className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold">NHS DTAC readiness</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            81% complete · Clinical safety review and accessibility (WCAG 2.2) attestations in progress.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-emerald-500" />
            <h3 className="text-sm font-semibold">GDPR compliance</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Data processing register up to date · DPIA approved · Sub-processor list current.
          </p>
        </div>
      </div>

      {/* Mock Report Modal */}
      {showReport && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-500" />
                <h2 className="font-semibold">Weekly ESG & Waste Report</h2>
              </div>
              <button onClick={() => setShowReport(false)} className="p-1 rounded-md hover:bg-muted text-muted-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="flex justify-between items-end border-b border-border pb-4">
                <div>
                  <h3 className="text-2xl font-bold">UK Waste Regulations</h3>
                  <p className="text-sm text-muted-foreground">Submission ready for week of {new Date().toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</p>
                  <p className="text-emerald-500 font-bold">COMPLIANT</p>
                </div>
              </div>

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

              <div className="space-y-3">
                <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-5/6 bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-4/6 bg-muted rounded animate-pulse"></div>
              </div>

              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <p className="text-sm text-primary font-medium text-center">
                  This report has been automatically compiled using verified edge IoT data and POS records.
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-border flex justify-end gap-3">
              <button onClick={() => setShowReport(false)} className="text-sm font-medium hover:underline text-muted-foreground">Close</button>
              <button onClick={handleDownload} className="flex items-center gap-2 text-sm rounded-md bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition-colors">
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-4 right-4 bg-foreground text-background px-4 py-3 rounded-md shadow-lg z-50 text-sm font-medium animate-in slide-in-from-bottom-5">
          {toastMsg}
        </div>
      )}
    </AppLayout>
  );
}