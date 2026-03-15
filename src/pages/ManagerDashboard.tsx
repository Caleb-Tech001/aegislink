import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AuditLog } from "@/lib/mock-data";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Tooltip,
} from "recharts";

const fetchAllLogs = async (): Promise<AuditLog[]> => {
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
};

const riskCategories = [
  { key: "hallucination", label: "Hallucination" },
  { key: "pii", label: "PII Risk" },
  { key: "coding", label: "Coding Error" },
  { key: "compliance", label: "Compliance" },
  { key: "financial", label: "Financial Claim" },
  { key: "medical", label: "Medical Risk" },
];

const categorizeFlags = (logs: AuditLog[]) => {
  const counts: Record<string, number> = {};
  riskCategories.forEach((c) => (counts[c.key] = 0));

  logs.forEach((log) => {
    log.risk_flags.forEach((flag) => {
      const lower = flag.toLowerCase();
      if (lower.includes("hallucination") || lower.includes("misleading")) counts.hallucination++;
      else if (lower.includes("pii")) counts.pii++;
      else if (lower.includes("coding") || lower.includes("code")) counts.coding++;
      else if (lower.includes("compliance") || lower.includes("gdpr")) counts.compliance++;
      else if (lower.includes("financial")) counts.financial++;
      else if (lower.includes("medical")) counts.medical++;
    });
  });

  return riskCategories.map((c) => ({
    category: c.label,
    count: counts[c.key],
    fullMark: Math.max(...Object.values(counts), 5),
  }));
};

const ManagerDashboard = () => {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["audit_logs_manager"],
    queryFn: fetchAllLogs,
  });

  const radarData = categorizeFlags(logs);
  const totalRisks = logs.reduce((sum, l) => sum + l.risk_flags.length, 0);
  const avgScore = logs.length > 0
    ? Math.round(logs.reduce((s, l) => s + l.veracity_score, 0) / logs.length)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <header className="flex h-16 items-center border-b border-border bg-card px-8">
          <div>
            <h1 className="text-xl font-bold text-foreground">Statistical View</h1>
            <p className="text-xs text-muted-foreground">Risk category analysis across all AI interactions</p>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {isLoading ? (
            <p className="text-muted-foreground text-sm">Loading analytics...</p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border border-border bg-card shadow-sm">
                  <CardContent className="p-6 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Total Interactions</p>
                    <p className="mt-1 text-3xl font-bold text-foreground">{logs.length}</p>
                  </CardContent>
                </Card>
                <Card className="border border-border bg-card shadow-sm">
                  <CardContent className="p-6 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Avg. Veracity Score</p>
                    <p className="mt-1 text-3xl font-bold text-foreground">{avgScore}%</p>
                  </CardContent>
                </Card>
                <Card className="border border-border bg-card shadow-sm">
                  <CardContent className="p-6 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Total Risk Flags</p>
                    <p className="mt-1 text-3xl font-bold text-destructive">{totalRisks}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border border-border bg-card shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Risk Categories Radar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis
                          dataKey="category"
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                        />
                        <PolarRadiusAxis
                          angle={30}
                          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                        />
                        <Radar
                          name="Risk Count"
                          dataKey="count"
                          stroke="hsl(var(--primary))"
                          fill="hsl(var(--primary))"
                          fillOpacity={0.3}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "0.5rem",
                            fontSize: "12px",
                          }}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
