# @resumesquadai/mcp

Zero-dependency MIT stdio bridge for **ResumeSquadAI's free, read-only deterministic MCP server** (`https://www.resumesquadai.com/api/mcp`).

Run deterministic ATS resume audits, Workday/Greenhouse parser X-ray checks, AI cliché detection, ghost-job scoring, and verified direct-ATS job search right inside Claude Code, Claude Desktop, Cursor, Windsurf, VS Code, or Gemini CLI with zero API keys and zero CV storage.

## 5 Tools Included (Read-Only, $0 LLM Cost, No Auth Required)

1. `resumesquad_score_ats`: Deterministic 0-100 ATS rubric score (`sigma = 0.0`), missing keywords, cross-industry acronym equivalents, and parser flags. Accepts either `jd_text` or a direct ATS `job_url`.
2. `resumesquad_parser_xray`: Contact extraction, standard section detection, and Workday/Greenhouse/Taleo parser hazard audit.
3. `resumesquad_ghost_job_check`: Deterministic ghost-job and evergreen talent-pool risk check (supports `jd_text` or direct ATS `job_url`).
4. `resumesquad_slop_check`: Deterministic AI cliché, domain-mismatch, and unanchored-metric audit (`0-100` authenticity score).
5. `resumesquad_search_direct_jobs`: Search 6,400+ active openings across 187 verified direct employer ATS boards (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee) with empirical freshness badges and disclosed salary filters.

## Option 1: Connect via Streamable HTTP (Recommended)

### Claude Code
```bash
claude mcp add --transport http resumesquadai https://www.resumesquadai.com/api/mcp
```

### Cursor / Windsurf / Gemini CLI
```json
{
  "mcpServers": {
    "resumesquadai": {
      "url": "https://www.resumesquadai.com/api/mcp"
    }
  }
}
```

## Option 2: Connect via Stdio (`npx`)

Ideal for Claude Desktop and any MCP client that requires a local stdio command:

```json
{
  "mcpServers": {
    "resumesquadai": {
      "command": "npx",
      "args": ["-y", "@resumesquadai/mcp"]
    }
  }
}
```

## Privacy & Rate Limits

* **Read-only and ephemeral:** Inputs are evaluated in memory and never stored or used for model training.
* **No API key required:** Public rate limit of 60 requests per 10 minutes per IP.
* **Custom endpoint override:** Set `RESUMESQUAD_MCP_URL` to point the bridge at a staging or local endpoint.

## Links

* MCP Documentation: https://www.resumesquadai.com/mcp
* Free Direct ATS Job Map (6,400+ verified jobs): https://www.resumesquadai.com/jobs
* Free Web ATS Checker: https://www.resumesquadai.com/free-ats-checker
* ResumeSquadAI: https://www.resumesquadai.com
