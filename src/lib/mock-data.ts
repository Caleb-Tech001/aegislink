export interface AuditLog {
  id: string;
  url: string;
  ai_platform: string;
  original_text: string;
  summary_text: string;
  veracity_score: number;
  risk_flags: string[];
  created_at: string;
}

export const mockAuditLogs: AuditLog[] = [
  {
    id: "1",
    url: "https://api.openai.com/v1/chat",
    ai_platform: "OpenAI GPT-4",
    original_text: "Quarterly revenue increased by 300% year over year...",
    summary_text: "Revenue claim unverified against SEC filings",
    veracity_score: 32,
    risk_flags: ["hallucination", "financial_claim"],
    created_at: "2026-03-14T09:23:00Z",
  },
  {
    id: "2",
    url: "https://api.anthropic.com/v1/messages",
    ai_platform: "Claude 3.5",
    original_text: "The study was peer-reviewed and published in Nature...",
    summary_text: "Citation verified via DOI lookup",
    veracity_score: 94,
    risk_flags: [],
    created_at: "2026-03-14T08:45:00Z",
  },
  {
    id: "3",
    url: "https://api.openai.com/v1/chat",
    ai_platform: "OpenAI GPT-4",
    original_text: "Employee data was processed in compliance with GDPR...",
    summary_text: "GDPR compliance partially verified",
    veracity_score: 67,
    risk_flags: ["pii_exposure"],
    created_at: "2026-03-14T07:12:00Z",
  },
  {
    id: "4",
    url: "https://generativelanguage.googleapis.com/v1",
    ai_platform: "Google Gemini",
    original_text: "The medication dosage recommendation is 500mg daily...",
    summary_text: "Medical dosage flagged for expert review",
    veracity_score: 41,
    risk_flags: ["hallucination", "medical_risk"],
    created_at: "2026-03-13T22:30:00Z",
  },
  {
    id: "5",
    url: "https://api.anthropic.com/v1/messages",
    ai_platform: "Claude 3.5",
    original_text: "Infrastructure costs will reduce by 40% post-migration...",
    summary_text: "Cost projection aligns with vendor estimates",
    veracity_score: 88,
    risk_flags: [],
    created_at: "2026-03-13T19:15:00Z",
  },
  {
    id: "6",
    url: "https://api.openai.com/v1/chat",
    ai_platform: "OpenAI GPT-4o",
    original_text: "Our proprietary algorithm has 99.9% accuracy...",
    summary_text: "Accuracy claim unsupported by benchmarks",
    veracity_score: 23,
    risk_flags: ["hallucination", "misleading_metric"],
    created_at: "2026-03-13T16:48:00Z",
  },
];

export const dashboardStats = {
  totalAudits: 1247,
  hallucinationsPrevented: 89,
  securityAlerts: 12,
};
