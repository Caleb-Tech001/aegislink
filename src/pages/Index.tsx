import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { ShieldCheck, AlertTriangle, ShieldAlert, TrendingUp } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import StatCard from "@/components/StatCard";
import AuditLogsTable from "@/components/AuditLogsTable";
import type { AuditLog } from "@/lib/mock-data";

const fetchLogs = async (): Promise<AuditLog[]> => {
  const { data, error } = await supabase
    .from("audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw error;
  return (data ?? []).map((row: any) => ({
    id: row.id, url: row.url, ai_platform: row.ai_platform,
    original_text: row.original_text, summary_text: row.summary_text,
    veracity_score: row.veracity_score,
    risk_flags: Array.isArray(row.risk_flags) ? row.risk_flags : [],
    created_at: row.created_at,
  }));
};

const Index = () => {
  const { data: logs = [], isLoading } = useQuery({ queryKey: ["audit_logs"], queryFn: fetchLogs });

  const totalAudits = logs.length;
  const avgVeracity = totalAudits > 0
    ? Math.round(logs.reduce((sum, l) => sum + l.veracity_score, 0) / totalAudits)
    : 0;
  const highRiskAlerts = logs.filter((l) => l.veracity_score < 70).length;
  const hallucinationsPrevented = logs.filter((l) => l.veracity_score < 50).length;

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-8">
          <div>
            <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
            <p className="text-xs text-muted-foreground">Enterprise AI Governance Overview</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">
              {isLoading ? "Syncing..." : `${logs.length} records`}
            </span>
            <span className={`h-2 w-2 rounded-full ${isLoading ? "bg-warning animate-pulse" : "bg-success"}`} />
          </div>
        </header>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <StatCard title="Total Audits" value={totalAudits} icon={ShieldCheck} accentColor="primary" index={0} />
            <StatCard title="Average Veracity" value={`${avgVeracity}%`} icon={TrendingUp} accentColor="primary" index={1} />
            <StatCard title="High Risk Alerts" value={highRiskAlerts} icon={ShieldAlert} accentColor="destructive" index={2} />
            <StatCard title="Hallucinations" value={hallucinationsPrevented} icon={AlertTriangle} accentColor="warning" index={3} />
          </div>

          {isLoading ? (
            <p className="text-muted-foreground text-sm">Loading audit logs...</p>
          ) : logs.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center shadow-sm">
              <p className="text-muted-foreground">No audit logs yet. Insert data from your browser extension to get started.</p>
            </div>
          ) : (
            <AuditLogsTable logs={logs} />
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
