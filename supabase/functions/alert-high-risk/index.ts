import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface AuditLogPayload {
  type: "INSERT";
  table: string;
  record: {
    id: string;
    url: string;
    ai_platform: string;
    original_text: string;
    summary_text: string;
    veracity_score: number;
    risk_flags: string[];
    created_at: string;
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY not configured");
    }

    const payload: AuditLogPayload = await req.json();
    const record = payload.record;

    // Only alert if veracity_score < 70
    if (!record || record.veracity_score >= 70) {
      return new Response(
        JSON.stringify({ message: "No alert needed — score is acceptable" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const riskLevel =
      record.veracity_score < 50 ? "🔴 CRITICAL" : "🟡 WARNING";
    const flagsList =
      record.risk_flags?.length > 0
        ? record.risk_flags.join(", ")
        : "None identified";

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <div style="background: #0f172a; color: white; padding: 20px 24px; border-radius: 12px 12px 0 0;">
          <h1 style="margin: 0; font-size: 20px;">⚠️ AegisLink High-Risk Alert</h1>
          <p style="margin: 4px 0 0; opacity: 0.7; font-size: 13px;">${riskLevel} — Veracity Score: ${record.veracity_score}%</p>
        </div>
        <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 130px;">Platform</td><td style="padding: 8px 0; font-weight: 600;">${record.ai_platform}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Veracity Score</td><td style="padding: 8px 0; font-weight: 600; color: ${record.veracity_score < 50 ? '#ef4444' : '#eab308'};">${record.veracity_score}%</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Risk Flags</td><td style="padding: 8px 0;">${flagsList}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Source URL</td><td style="padding: 8px 0;"><a href="${record.url}" style="color: #3b82f6;">${record.url}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Timestamp</td><td style="padding: 8px 0;">${new Date(record.created_at).toLocaleString()}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="font-size: 13px; color: #64748b; margin: 0;">Summary: ${record.summary_text}</p>
        </div>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "AegisLink Alerts <onboarding@resend.dev>",
        to: ["delivered@resend.dev"],
        subject: `${riskLevel} AI Output — Score ${record.veracity_score}% — ${record.ai_platform}`,
        html: emailHtml,
      }),
    });

    const resendData = await resendRes.json();

    if (!resendRes.ok) {
      throw new Error(`Resend error: ${JSON.stringify(resendData)}`);
    }

    return new Response(
      JSON.stringify({ message: "Alert sent", id: resendData.id }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
