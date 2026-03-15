import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { type AuditLog } from "@/lib/mock-data";
import { ExternalLink } from "lucide-react";
import AuditLogDetailModal from "@/components/AuditLogDetailModal";

interface AuditLogsTableProps {
  logs: AuditLog[];
  title?: string;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return "success";
  if (score >= 50) return "warning";
  return "destructive";
};

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
};

const AuditLogsTable = ({ logs, title = "Recent Audit Logs" }: AuditLogsTableProps) => {
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }}>
        <Card className="border border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold text-foreground">{title}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Platform</TableHead>
                  <TableHead className="text-muted-foreground">Summary</TableHead>
                  <TableHead className="text-muted-foreground w-[180px]">Truth Score</TableHead>
                  <TableHead className="text-muted-foreground">Risk Flags</TableHead>
                  <TableHead className="text-muted-foreground">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => {
                  const color = getScoreColor(log.veracity_score);
                  return (
                    <TableRow
                      key={log.id}
                      className="border-border hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedLog(log)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground text-sm">{log.ai_platform}</span>
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[280px]">
                        <p className="text-sm text-muted-foreground truncate">{log.summary_text}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={log.veracity_score}
                            className="h-2 w-20 bg-muted"
                            style={{
                              ["--progress-color" as string]: `hsl(var(--${color}))`,
                            }}
                          />
                          <Badge className={`border-0 bg-${color}/10 text-${color} hover:bg-${color}/20 font-mono text-xs`}>
                            {log.veracity_score}%
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {log.risk_flags.length === 0 ? (
                            <span className="text-xs text-muted-foreground">None</span>
                          ) : (
                            log.risk_flags.map((flag) => (
                              <Badge key={flag} variant="outline" className="text-xs border-border text-muted-foreground font-mono">
                                {flag}
                              </Badge>
                            ))
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground font-mono">{formatDate(log.created_at)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      <AuditLogDetailModal
        log={selectedLog}
        open={!!selectedLog}
        onOpenChange={(open) => { if (!open) setSelectedLog(null); }}
      />
    </>
  );
};

export default AuditLogsTable;
