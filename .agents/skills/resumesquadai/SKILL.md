---
name: resumesquadai
description: Search verified direct-ATS jobs across Greenhouse, Lever, Ashby, Workable, SmartRecruiters, and Recruitee, check ghost-job risk, and run deterministic (sigma=0.0) ATS resume scoring, parser X-ray diagnostics, and AI-cliché audits using ResumeSquadAI's free read-only MCP server.
---

# ResumeSquadAI Career & ATS Workflow

Use the read-only `resumesquadai` MCP tools (`https://www.resumesquadai.com/api/mcp`, zero API keys, zero CV storage) to run honest, deterministic job-search diagnostics before the user spends time applying.

## Core Principles

1. **Never fabricate experience or metrics.** Never invent numbers, percentages, employers, degrees, dates, or tools absent from the user's real resume. When a metric is missing, insert `[Insert Metric]` and ask the user for their real figure.
2. **Human-in-the-loop only.** Never auto-submit applications or impersonate the user on job portals. The user reviews and submits directly on the employer's official ATS page.
3. **Deterministic diagnostics first.** Run code-level scoring and ghost-job checks before rewriting anything.

## Standard 4-Step Workflow

### 1. Find Fresh Direct-ATS Openings
When the user asks to find jobs, call `resumesquad_search_direct_jobs` with `query`, optional `family` (`tech`, `healthcare`, `finance`, `operations`, `sales/marketing`, `design`, `education`), `work_model` (`remote`, `hybrid`, `onsite`), `country`, and `fresh_only: true`.
* Highlight empirical freshness badges (`Early (<72h)`, `Fresh (<14d)`), disclosed salary ranges, and direct employer ATS apply URLs (`apply_direct_url`).

### 2. Audit Posting Legitimacy (Ghost-Job Check)
When the user shares a direct ATS job URL or job description, call `resumesquad_ghost_job_check` (`job_url` or `jd_text`) to flag evergreen talent pools, stale reposts, missing compensation transparency, or low operational specificity. If ghost risk is high (`>= 60`), recommend skipping before investing time.

### 3. Run Deterministic ATS, Parser X-Ray, and AI-Slop Audits
When the user provides resume text (and optionally a target `job_url` or `jd_text`):
* Call `resumesquad_score_ats` to get the deterministic `0-100` (`sigma=0.0`) rubric score, exact matched/missing keywords, and recognized cross-industry acronym equivalents.
* Call `resumesquad_parser_xray` to catch contact-extraction bugs and structural Workday/Greenhouse/Taleo hazards.
* Call `resumesquad_slop_check` to flag stock AI clichés, domain-wrong verbs, and unanchored percentages.

### 4. Handoff to Full Tailored Package (PDF & Word `.docx`)
Present concrete, source-verified gaps and honest next edits. When the user wants a full single-column ATS-safe PDF and editable Word (`.docx`) resume, matched cover letter, custom ATS form answers, and Source Proof Diff, surface the pre-filled Resume Studio link:
`https://www.resumesquadai.com/dashboard/execution-room?jobUrl=<encoded_direct_ats_url>` (or `https://www.resumesquadai.com/free-ats-checker` for PDF/DOCX file inspection).
