// Run with Node.js 22 or later. All requests are unsigned.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = "https://tracepair.naeem07n.workers.dev";
const usdc = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const merchant = "0x930FEAE1B277FF60B836D2cE27f162555A5B98b9";
const sample = JSON.parse(await readFile(new URL("./sample.json", import.meta.url), "utf8"));

async function quote(path, amount, input) {
  const response = await fetch(origin + path, {
    method: input ? "POST" : "GET",
    headers: input ? { "Content-Type": "application/json", "X-Tracepair-Validate": "1" } : {},
    body: input ? JSON.stringify(input) : undefined,
    redirect: "error",
    signal: AbortSignal.timeout(20000)
  });
  assert.equal(response.status, 402, "Expected a payment quote");
  const challenge = await response.json();
  assert.deepEqual(challenge, JSON.parse(atob(response.headers.get("payment-required"))));
  assert.equal(challenge.x402Version, 2);
  assert.equal(challenge.resource.url, origin + path);
  assert.equal(challenge.accepts.length, 1);
  const terms = challenge.accepts[0];
  assert.equal(terms.network, "eip155:8453");
  assert.equal(terms.scheme, "exact");
  assert.equal(terms.asset, usdc);
  assert.equal(terms.payTo, merchant);
  assert.equal(terms.amount, amount);
  console.log(path, "quotes", Number(amount) / 1_000_000, "USDC on Base");
}

assert.equal(sample.verdict, "repeat_candidate");
assert.equal(sample.transactions, 2);
assert.equal(sample.totalUSDC, "0.003312");
const [first, second] = sample.matches;
assert.equal(Date.parse(second.time) - Date.parse(first.time), 18000);
console.log("The sample shows two transfers 18 seconds apart.");
await quote("/v1/trace", "10000", { tx: first.tx, logIndex: first.logIndex });
await quote("/v1/cli", "1000000");
console.log("Both quotes match. No wallet or payment was used.");
