import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings as SettingsIcon, Database, Shield, Key } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";

const Settings = () => {
  const [dbStatus, setDbStatus] = useState<"checking" | "connected" | "error">("checking");

  useEffect(() => {
    supabase.from("audit_logs").select("id").limit(1).then(({ error }) => {
      setDbStatus(error ? "error" : "connected");
    });
  }, []);

  const statusBadge = {
    checking: <Badge className="border-0 bg-warning/10 text-warning">Checking...</Badge>,
    connected: <Badge className="border-0 bg-success/10 text-success">Connected</Badge>,
    error: <Badge className="border-0 bg-destructive/10 text-destructive">Error</Badge>,
  };

  const connections = [
    { icon: Database, name: "Database", description: "Lovable Cloud PostgreSQL", status: dbStatus },
    { icon: Shield, name: "RLS Policy", description: "Public INSERT enabled for Chrome extension", status: "connected" as const },
    { icon: Key, name: "Anon Key", description: "Configured for client-side access", status: "connected" as const },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <header className="flex h-16 items-center gap-3 border-b border-border bg-card px-8">
          <SettingsIcon className="h-5 w-5 text-muted-foreground" />
          <div>
            <h1 className="text-xl font-bold text-foreground">Settings</h1>
            <p className="text-xs text-muted-foreground">API connection status & configuration</p>
          </div>
        </header>
        <div className="p-8 space-y-6">
          <Card className="border border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-foreground">API Connections</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {connections.map((conn) => (
                <div key={conn.name} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <conn.icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{conn.name}</p>
                      <p className="text-xs text-muted-foreground">{conn.description}</p>
                    </div>
                  </div>
                  {statusBadge[conn.status]}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-foreground">Chrome Extension</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Use the Supabase anon key and project URL to POST audit logs from your Chrome extension.
                The <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">audit_logs</code> table
                has a public INSERT policy enabled.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Settings;
