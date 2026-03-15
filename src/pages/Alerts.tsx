import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import AuditLogsTable from "@/components/AuditLogsTable";
import type { AuditLog } from "@/lib/mock-data";

const Alerts = () => {
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ["alerts"],
    queryFn: async (): Promise<AuditLog[]> => {
      const { data, error } = await supabase
        .from("audit_logs")
        .select("*")
        .lt("veracity_score", 50)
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

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <header className="flex h-16 items-center gap-3 border-b border-border bg-card px-8">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <div>
            <h1 className="text-xl font-bold text-foreground">Alerts</h1>
            <p className="text-xs text-muted-foreground">High-risk hallucinations flagged by the system</p>
          </div>
        </header>
        <div className="p-8">
          {isLoading ? (
            <p className="text-muted-foreground text-sm">Loading...</p>
          ) : alerts.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <AlertTriangle className="h-6 w-6 text-success" />
              </div>
              <p className="font-semibold text-foreground">No active alerts</p>
              <p className="mt-1 text-sm text-muted-foreground">All AI outputs are within acceptable veracity thresholds.</p>
            </div>
          ) : (
            <AuditLogsTable logs={alerts} title="Flagged Hallucinations" />
          )}
        </div>
      </main>
    </div>
  );
};

export default Alerts;
