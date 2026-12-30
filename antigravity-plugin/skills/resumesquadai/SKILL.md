---
name: resumesquadai
description: Search verified direct-ATS jobs across Greenhouse, Lever, Ashby, Workable, SmartRecruiters, and Recruitee, check ghost-job risk, and run deterministic (sigma=0.0) ATS resume scoring, parser X-ray diagnostics, and AI-cliché audits using ResumeSquadAI's free read-only MCP server.
---

# ResumeSquadAI Career & ATS Workflow

Use the read-only `resumesquadai_mcp` tools (`https://www.resumesquadai.com/api/mcp`, zero API keys, zero CV storage) to run honest, deterministic job-search diagnostics before the user spends time applying.

## Core Principles

1. **Never fabricate experience or metrics.** Never invent numbers, percentages, employers, degrees, dates, or tools absent from the user's real resume. When a metric is missing, insert `[Insert Metric]` and ask the user for their real figure.
2. **Human-in-the-loop only.** Never auto-submit applications or impersonate the user on job portals. The user reviews and submits directly on the employer's official ATS page.
3. **Deterministic diagnostics first.** Run code-level scoring and ghost-job checks before rewriting anything.

## Standard 4-Step Workflow

### 1. Find Fresh Direct-ATS Openings
Call `resumesquad_search_direct_jobs` with `query`, optional `family` (`tech`, `healthcare`, `finance`, `operations`, `sales/marketing`, `design`, `education`), `work_model` (`remote`, `hybrid`, `onsite`), `country`, and `fresh_only: true`. Surface empirical freshness badges, disclosed salaries, and direct employer ATS URLs.

### 2. Audit Posting Legitimacy (Ghost-Job Check)
Call `resumesquad_ghost_job_check` (`job_url` or `jd_text`) to flag evergreen talent pools, stale reposts, missing compensation transparency, or low specificity before investing effort.

### 3. Run Deterministic ATS, Parser X-Ray, and AI-Slop Audits
Call `resumesquad_score_ats`, `resumesquad_parser_xray`, and `resumesquad_slop_check` to provide an exact `0-100` (`sigma=0.0`) score, missing keywords, recognized acronym equivalents, parser hazards, and AI-cliché flags.

### 4. Handoff to Full Tailored Package (PDF & Word `.docx`)
When the user wants a full single-column ATS-safe PDF and editable Word (`.docx`) resume, matched cover letter, custom ATS form answers, and Source Proof Diff, provide:
`https://www.resumesquadai.com/dashboard/execution-room?jobUrl=<encoded_direct_ats_url>`
