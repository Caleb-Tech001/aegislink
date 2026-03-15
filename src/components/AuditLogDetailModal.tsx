import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { type AuditLog } from "@/lib/mock-data";
import { ShieldAlert, ExternalLink } from "lucide-react";

const uncertaintyWords = [
  "maybe", "not sure", "possibly", "I think", "sorry", "hallucination",
  "might", "could be", "uncertain", "arguably",
];

const highlightUncertainty = (text: string) => {
  const pattern = new RegExp(
    `(${uncertaintyWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi"
  );
  const parts = text.split(pattern);
  return parts.map((part, i) =>
    pattern.test(part) ? (
      <span key={i} className="text-destructive font-bold bg-destructive/10 px-0.5 rounded">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
};

const getScoreColor = (score: number) => {
  if (score >= 80) return "bg-success";
  if (score >= 50) return "bg-warning";
  return "bg-destructive";
};

const getScoreLabel = (score: number) => {
  if (score >= 80) return "High Confidence";
  if (score >= 50) return "Moderate Risk";
  return "High Risk";
};

interface Props {
  log: AuditLog | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AuditLogDetailModal = ({ log, open, onOpenChange }: Props) => {
  if (!log) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <ShieldAlert className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-foreground">
                Audit Detail — {log.ai_platform}
              </DialogTitle>
              <DialogDescription className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-mono">{new Date(log.created_at).toLocaleString()}</span>
                <a
                  href={log.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  Source <ExternalLink className="h-3 w-3" />
                </a>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Truth Score */}
        <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Truth Score</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-2xl font-bold text-foreground">{log.veracity_score}%</span>
              <Badge
                className={`border-0 text-xs font-medium ${
                  log.veracity_score >= 80
                    ? "bg-success/10 text-success"
                    : log.veracity_score >= 50
                    ? "bg-warning/10 text-warning"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                {getScoreLabel(log.veracity_score)}
              </Badge>
            </div>
          </div>
          <Progress
            value={log.veracity_score}
            className="h-3 bg-muted"
            style={{
              // Override indicator color via CSS variable
              ["--progress-color" as string]: `hsl(var(--${log.veracity_score >= 80 ? "success" : log.veracity_score >= 50 ? "warning" : "destructive"}))`,
            }}
          />
        </div>

        {/* Side-by-Side View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Original Prompt / Input
            </h3>
            <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
              {log.original_text}
            </p>
          </div>
          <div className="rounded-lg border border-border p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              AI Response / Summary
            </h3>
            <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
              {highlightUncertainty(log.summary_text)}
            </p>
          </div>
        </div>

        {/* Risk Flags */}
        {log.risk_flags.length > 0 && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-destructive">
              Risk Annotations
            </h3>
            <div className="flex flex-wrap gap-2">
              {log.risk_flags.map((flag) => (
                <Badge
                  key={flag}
                  variant="outline"
                  className="border-destructive/30 text-destructive font-mono text-xs"
                >
                  {flag.replace(/_/g, " ")}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AuditLogDetailModal;
