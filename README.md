<div align="center">

# AegisLink

### **Governing Shadow AI Before It Governs You.**

*The enterprise-grade audit layer that intercepts, verifies, and logs every AI-generated decision across your organization.*

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Built with React](https://img.shields.io/badge/Built_with-React_18-61DAFB?logo=react)](https://react.dev)
[![Powered by Supabase](https://img.shields.io/badge/Powered_by-Supabase-3ECF8E?logo=supabase)](https://supabase.com)

---

</div>

## 🔴 The Problem: Shadow AI Is Already Inside Your Organization

Employees across every department are using ChatGPT, Gemini, Claude, and other AI tools to draft emails, summarize contracts, generate code, and make decisions **without any oversight, audit trail, or verification.**

This "Shadow AI" crisis means your organization is exposed to **hallucinated data influencing business decisions**, **sensitive PII leaking into third-party models**, and **zero compliance documentation** for regulators who are already drafting AI accountability laws.

**The question isn't whether your teams are using AI. It's whether you know *what* the AI told them.**

---

## ✅ The Solution: AegisLink

**AegisLink** is a lightweight browser extension paired with a centralized analytics dashboard that creates a **complete audit trail** for every AI interaction across your enterprise.

When an employee uses any supported AI platform, AegisLink silently captures the AI-generated response, runs it through a veracity scoring engine, flags hallucination risks and PII exposure, and logs the full interaction to a secure, centralized database; all in real time.

The result: **full visibility into AI-assisted decisions** without disrupting employee workflows.

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        EMPLOYEE BROWSER                          │
│                                                                  │
│   ┌──────────┐    ┌──────────────────────────────────────┐       │
│   │ ChatGPT  │    │     AegisLink Browser Extension      │       │
│   │  Gemini  │──▶│   ┌─────────────┐  ┌─────────────┐   │       │
│   │  Claude  │    │  │   Content   │  │   Veracity   │   │       │
│   │ Co-pilot │    │  │ Interceptor │  │    Scorer    │   │       │
│   └──────────┘    │  └──────┬──────┘  └──────┬───────┘   │       │
│                   │         │                │           │       │
│                   │         ▼                ▼           │       │
│                   │    ┌─────────────────────────┐       │       │
│                   │    │   Risk Flag Engine      │       │       │
│                   │    │   (PII · Hallucination) │       │       │
│                   │    └────────────┬────────────┘       │       │
│                   └─────────────────┼────────────────────┘       │
└─────────────────────────────────────┼────────────────────────────┘
                                      │ HTTPS POST
                                      ▼
                    ┌────────────────────────────────┐
                    │      Supabase Backend          │
                    │  ┌──────────┐  ┌───────────┐   │
                    │  │ REST API │  │ RLS Layer │   │
                    │  └────┬─────┘  └───────────┘   │
                    │       ▼                        │
                    │    ┌──────────────────────┐    │
                    │    │   audit_logs table   │    │
                    │    └──────────┬───────────┘    │
                    └───────────────┼────────────────┘
                                    │
                                    ▼
                    ┌────────────────────────────────┐
                    │    AegisLink Dashboard (Web)   │
                    │                                │
                    │  📊 Analytics  🔍 Audit Logs  │
                    │  🚨 Alerts     ⚙️ Settings    │
                    └────────────────────────────────┘
```

---

## ⭐ Key Features

- 🛡️ **Real-time Verification** — Every AI response is scored for factual accuracy the moment it's generated
- 📊 **Audit Analytics Dashboard** — Centralized visibility into AI usage trends, risk patterns, and platform breakdown
- 🔍 **PII Masking & Detection** — Automatically flags when sensitive data appears in AI interactions
- 🚨 **High-Risk Hallucination Alerts** — Instant flagging of AI outputs with low veracity scores
- 📋 **Full Audit Trail** — Complete log of original prompts, AI responses, timestamps, and source URLs
- 🔌 **Multi-Platform Support** — Works across ChatGPT, Gemini, Claude, Copilot, and more
- 🏢 **Enterprise-Ready Architecture** — Built on Row Level Security with scalable cloud infrastructure

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 · TypeScript · Vite |
| **Styling** | Tailwind CSS · shadcn/ui · Framer Motion |
| **Backend** | Supabase (PostgreSQL · REST API · RLS) |
| **Data Fetching** | TanStack React Query |
| **Extension** | Manifest V3 |
| **Font** | Jost (Google Fonts) |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm or bun

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/aegislink.git

# 2. Navigate to the project directory
cd aegislink

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The dashboard will be available at `http://localhost:5173`.

### Browser Extension Setup

1. Build or locate the extension in the `/extension` directory
2. Open `edge://extensions` or `chrome://extensions` or other equivalent links depending on your browser
3. Enable **Developer mode**
4. Click **Load unpacked** and select the extension folder
5. Configure the extension with your Supabase URL and anon key

---

## 🗺️ Future Roadmap

- [ ] **SSO & RBAC** — Enterprise single sign-on with role-based access control
- [ ] **SOC 2 Compliance Reports** — Auto-generated compliance documentation
- [ ] **Slack & Teams Integration** — Real-time alerts piped to your communication tools
- [ ] **Custom Policy Engine** — Define organization-specific AI usage policies
- [ ] **Multi-Tenant Architecture** — Department-level isolation and reporting
- [ ] **On-Premise Deployment** — Self-hosted option for regulated industries
- [ ] **AI Model Allowlisting** — Control which AI platforms employees can use

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Credits

Built with [React](https://react.dev), [Supabase](https://supabase.com), [shadcn/ui](https://ui.shadcn.com), and [Tailwind CSS](https://tailwindcss.com).

Designed and developed as part of the AegisLink initiative to bring transparency and governance to enterprise AI adoption.

---

<div align="center">

**AegisLink**: *Every AI decision deserves an audit trail.*

</div>
