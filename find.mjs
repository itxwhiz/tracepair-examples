// Node.js 22+ · public catalog and sample data, with no wallet.
import { parseArgs } from "node:util";

const origin = "https://tracepair.naeem07n.workers.dev";

async function readJson(url, method = "GET", body) {
  const response = await fetch(url, {
    method,
    redirect: "error",
    signal: AbortSignal.timeout(20000),
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined
  });
  if (!response.ok) throw Error(url.pathname + " returned HTTP " + response.status);
  return response.json();
}

async function sample({ url, method, body }) {
  const target = new URL(url);
  const validOrigin = target.origin === origin && !target.username && !target.password && !target.hash;
  const validGet = method === "GET" && !body &&
    (target.pathname.startsWith("/v1/") || target.pathname === "/sample.json");
  const validPost = method === "POST" && body &&
    /^\/v1\/(?:[a-z0-9-]+\/preview|receipt)$/.test(target.pathname);
  if (!validOrigin || !(validGet || validPost)) throw Error("Unexpected example request.");
  return readJson(target, method, body);
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      access: { type: "string" },
      "max-usdc": { type: "string" },
      sample: { type: "boolean" },
      help: { type: "boolean", short: "h" }
    }
  });
  if (values.help || !positionals.length) {
    console.log("node find.mjs <public search words> [--max-usdc 0.005] [--access api|mcp|offline|node|python|vapi] [--sample]");
    console.log("Search up to three matches. --sample runs the top result's published example and defaults to API access.");
    process.exitCode = values.help ? 0 : 1;
    return;
  }
  const url = new URL("/v1/tools", origin);
  const query = positionals.join(" ").trim();
  if (!query || query.length > 100) throw Error("Use 1 to 100 characters for the search.");
  url.searchParams.set("query", query);
  url.searchParams.set("limit", "3");
  if (values.access || values.sample) url.searchParams.set("access", values.access ?? "api");
  const cap = values["max-usdc"];
  if (cap !== undefined) {
    if (!/^(0|[1-9]\d{0,11})(\.\d{1,6})?$/.test(cap)) throw Error("Use a nonnegative USDC price with up to six decimal places.");
    url.searchParams.set("maxUSDC", cap);
  }
  const catalog = await readJson(url);
  if (catalog.origin !== origin || catalog.network !== "eip155:8453" || !Array.isArray(catalog.tools)) {
    throw Error("Unexpected catalog response.");
  }
  const result = { search: url.href, total: catalog.total, matches: catalog.tools };
  if (values.sample) {
    const first = catalog.tools[0];
    if (!first) throw Error("No tools match the search and price limit.");
    if (!first.requests?.example) throw Error(first.id + " has no public API example. Search without --sample for its page.");
    result.example = { tool: first.id, data: await sample(first.requests.example) };
  }
  console.log(JSON.stringify(result, null, 2));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
