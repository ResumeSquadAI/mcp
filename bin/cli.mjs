#!/usr/bin/env node
/**
 * @resumesquadai/mcp: Zero-dependency MIT stdio-to-HTTP MCP bridge.
 *
 * Forwards newline-delimited JSON-RPC 2.0 MCP requests from stdin to
 * ResumeSquadAI's read-only Streamable HTTP endpoint (default:
 * https://www.resumesquadai.com/api/mcp) and writes validated JSON-RPC
 * responses to stdout.
 */

import readline from "node:readline";

const VERSION = "1.0.0";
const DEFAULT_ENDPOINT = "https://www.resumesquadai.com/api/mcp";
const ENDPOINT = (process.env.RESUMESQUAD_MCP_URL || DEFAULT_ENDPOINT).trim();
const REQUEST_TIMEOUT_MS = 25_000;

const args = process.argv.slice(2);
if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(`@resumesquadai/mcp/${VERSION}\n`);
  process.exit(0);
}
if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(
    [
      `@resumesquadai/mcp v${VERSION}`,
      "",
      "Zero-dependency stdio bridge for ResumeSquadAI's free read-only MCP server.",
      `Default endpoint: ${DEFAULT_ENDPOINT}`,
      "Override endpoint with RESUMESQUAD_MCP_URL.",
      "",
      "Usage (in Claude Desktop, Cursor, Windsurf, or any stdio MCP client):",
      "  npx -y @resumesquadai/mcp",
      "",
      "Docs & direct Streamable HTTP setup:",
      "  https://www.resumesquadai.com/mcp",
    ].join("\n") + "\n"
  );
  process.exit(0);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeJsonRpcError(id, code, message) {
  if (id === undefined) return;
  process.stdout.write(
    JSON.stringify({
      jsonrpc: "2.0",
      id,
      error: { code, message },
    }) + "\n"
  );
}

async function forwardMessage(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeJsonRpcError(null, -32700, "Parse error: invalid JSON on stdin.");
    return;
  }

  const requestId =
    parsed && typeof parsed === "object" && !Array.isArray(parsed) && "id" in parsed
      ? parsed.id
      : undefined;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": `@resumesquadai/mcp/${VERSION}`,
      },
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (res.status === 202 || res.status === 204) {
      return;
    }

    const text = (await res.text()).trim();
    if (!text) {
      if (!res.ok) {
        writeJsonRpcError(
          requestId,
          -32000,
          `ResumeSquadAI MCP HTTP ${res.status}: empty response.`
        );
      }
      return;
    }

    // Validate response is valid JSON before emitting to stdout so an HTML
    // gateway error or rate-limit page never corrupts the MCP stdio stream.
    try {
      const json = JSON.parse(text);
      process.stdout.write(JSON.stringify(json) + "\n");
    } catch {
      writeJsonRpcError(
        requestId,
        -32000,
        `ResumeSquadAI MCP HTTP ${res.status}: non-JSON response received.`
      );
    }
  } catch (err) {
    writeJsonRpcError(
      requestId,
      -32000,
      `ResumeSquadAI MCP transport error: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

let queue = Promise.resolve();
rl.on("line", (line) => {
  queue = queue.then(() => forwardMessage(line));
});
