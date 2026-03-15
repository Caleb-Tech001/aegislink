import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import DashboardSidebar from "@/components/DashboardSidebar";
import AuditLogsTable from "@/components/AuditLogsTable";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";
import type { AuditLog } from "@/lib/mock-data";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

const AuditLogs = () => {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["audit_logs_all"],
    queryFn: async (): Promise<AuditLog[]> => {
      const { data, error } = await supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []).map((row: any) => ({
        id: row.id, url: row.url, ai_platform: row.ai_platform,
        original_text: row.original_text, summary_text: row.summary_text,
        veracity_score: row.veracity_score,
        risk_flags: Array.isArray(row.risk_flags) ? row.risk_flags : [],
        created_at: row.created_at,
      }));
    },
  });

  const exportCSV = () => {
    if (logs.length === 0) return toast.error("No logs to export");
    const headers = ["Timestamp", "Platform", "URL", "Veracity Score", "Risk Flags", "Summary"];
    const rows = logs.map((l) => [
      new Date(l.created_at).toISOString(),
      l.ai_platform,
      l.url,
      l.veracity_score,
      l.risk_flags.join("; "),
      `"${l.summary_text.replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aegislink-audit-logs-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported successfully");
  };

  const exportPDF = () => {
    if (logs.length === 0) return toast.error("No logs to export");
    try {
      const doc = new jsPDF({ orientation: "landscape" });
      doc.setFontSize(18);
      doc.text("AegisLink — Audit Logs Report", 14, 20);
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Generated: ${new Date().toLocaleString()}  |  Total: ${logs.length} entries`, 14, 28);

      autoTable(doc, {
        startY: 34,
        head: [["Timestamp", "Platform", "Score", "Risk Flags", "Summary"]],
        body: logs.map((l) => [
          new Date(l.created_at).toLocaleString(),
          l.ai_platform,
          `${l.veracity_score}%`,
          l.risk_flags.join(", ") || "None",
          (l.summary_text ?? "").slice(0, 80),
        ]),
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [15, 23, 42] },
        alternateRowStyles: { fillColor: [248, 250, 252] },
      });

      doc.save(`aegislink-audit-logs-${new Date().toISOString().slice(0, 10)}.pdf`);
      toast.success("PDF exported successfully");
    } catch (err) {
      console.error("PDF export failed:", err);
      toast.error(err instanceof Error ? err.message : "Failed to export PDF");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-8">
          <div>
            <h1 className="text-xl font-bold text-foreground">Audit Logs</h1>
            <p className="text-xs text-muted-foreground">Complete history of AI output verifications</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={exportCSV} disabled={logs.length === 0}>
              <Download className="h-4 w-4 mr-1" /> CSV
            </Button>
            <Button variant="outline" size="sm" onClick={exportPDF} disabled={logs.length === 0}>
              <Download className="h-4 w-4 mr-1" /> PDF
            </Button>
          </div>
        </header>
        <div className="p-8">
          {isLoading ? (
            <p className="text-muted-foreground text-sm">Loading...</p>
          ) : logs.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center shadow-sm">
              <p className="text-muted-foreground">No audit logs found.</p>
            </div>
          ) : (
            <AuditLogsTable logs={logs} title="All Audit Logs" />
          )}
        </div>
      </main>
    </div>
  );
};

export default AuditLogs;
