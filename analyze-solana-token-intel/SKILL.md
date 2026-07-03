---
name: analyze-solana-token-intel
description: Investigate Solana tokens with evidence-backed fundamentals, holder concentration, related-token opportunities, wallet relationships, social-media timelines, and abnormal trading analysis. Use when Codex needs to analyze a Solana mint, review top holders and their assets, identify coordinated wallets, reconstruct early X/community signals, compare related tokens, or produce a professional pre-trade research report. This skill is read-only and must not execute trades.
---

# Analyze Solana Token Intelligence

## Rules

- Treat results as research, not buy or sell instructions.
- Separate facts, metrics, hypotheses, and unknowns.
- Never identify an operator from one weak signal.
- Exclude verified pools, routers, bridges, burn accounts, and exchanges from controllable concentration.
- Record observation times and source URLs. Never present current data as historical data.
- Report missing data explicitly; never convert missing data to zero risk.
- Never request wallet private keys or seed phrases.

## Workflow

1. Validate the mint and distinguish same-name tokens.
2. Collect a timestamped snapshot using [data-sources.md](references/data-sources.md).
3. Normalize evidence using [report-schema.md](references/report-schema.md).
4. Run `node scripts/analyze-case.mjs <case.json> --format markdown`.
5. Apply [evidence-rules.md](references/evidence-rules.md).
6. Interpret scores with [scoring-model.md](references/scoring-model.md).
7. Produce the report below.

## Required analysis

### Token and liquidity

Calculate market capitalization, liquidity, market-cap-to-liquidity ratio, authorities, removable liquidity, infrastructure-adjusted concentration, and exit-capacity risk.

### Holders and relationships

Analyze at least the top 30 holder owners when available. Collect balance, classification, funding source, acquisition method, trading behavior, material related tokens, direct transfers, and bundle membership.

Classify relationships as `confirmed`, `strong`, `moderate`, `weak`, or `none`. Cite transaction signatures for every `confirmed` or `strong` edge.

### Related-token opportunities

Rank research candidates, not recommendations. Prefer overlap across non-infrastructure holders, common developers, strong wallet clusters, capital rotation, repeated early participation, and narratives preceding price movement. Penalize dust, spam airdrops, impersonators, and popular assets without target-specific links.

### Media intelligence

Build a timeline containing the first exact mint mention, project post, independent post, known KOL mention, deleted posts, engagement velocity, repeated text, associated wallet activity, and conflicts between promotion and on-chain facts.

Do not link an X account to a wallet without public proof or a signed message.

### Trading anomalies

Inspect bundled purchases, synchronized timing and amounts, wash-like round trips, liquidity changes, top-holder transfers, coordinated exits after media events, and volume inconsistent with holder growth or liquidity.

## Output

Return an executive conclusion, data completeness, token metrics, holder structure, wallet clusters, related-token candidates, media timeline, anomalies, operator-wallet hypotheses, invalidating evidence, unknowns, monitoring checklist, and source links.

Label important conclusions as `fact`, `derived`, or `hypothesis`.

## Validation

Run the skill validator and `node scripts/analyze-case.test.mjs`. The included fixture is synthetic and must not be presented as live ANSEM data.
