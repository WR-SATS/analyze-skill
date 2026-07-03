import assert from "node:assert/strict";
import fs from "node:fs";
import { analyzeCase } from "./analyze-case.mjs";

const fixture = JSON.parse(fs.readFileSync(new URL("./test-case.json", import.meta.url), "utf8"));
const report = analyzeCase(fixture);

assert.equal(report.version, "0.1.0");
assert.equal(report.metrics.liquidity.marketCapToLiquidity, 100);
assert.equal(report.metrics.concentration.top10RawPct, 66.5);
assert.equal(report.metrics.concentration.top10ControllablePct, 65);
assert.equal(report.metrics.concentration.infrastructurePct, 1.5);
assert.equal(report.metrics.relationships[0].confidence, "strong");
assert.deepEqual(
  [...report.metrics.relationships[0].signals].sort(),
  ["direct_transfer", "shared_bundle", "shared_non_cex_funder", "multiple_material_token_overlap"].sort()
);
assert.ok(report.metrics.relationships[0].evidence.includes("TransferSignature"));
assert.equal(report.metrics.relationships.filter((edge) => edge.wallets.includes("WalletC")).every((edge) => !edge.signals.includes("shared_non_cex_funder")), true);
assert.equal(report.metrics.relatedTokens[0].symbol, "ALLY");
assert.equal(report.metrics.relatedTokens[0].holderCount, 3);
assert.equal(report.metrics.anomalies[0].type, "multi_wallet_bundle");
assert.ok(report.metrics.scores.overall >= 50);

console.log("analyze-case tests passed");
