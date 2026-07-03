# Solana Token Intelligence Skill

Portable Codex skill for evidence-backed Solana token, holder, related-token, media, wallet-cluster, and trading-anomaly analysis.

## Use with Codex

Copy the folder below into the target computer's Codex skills directory:

```text
analyze-solana-token-intel/
```

Then ask:

```text
Use $analyze-solana-token-intel to analyze <Solana mint>.
```

The deterministic analyzer requires only the Node.js runtime already available to Codex:

```powershell
node analyze-solana-token-intel/scripts/analyze-case.mjs case.json --format markdown
```

No package installation, GitHub CLI, browser extension, API key, wallet connection, or environment variable is required for offline case analysis.

Live X and indexed Solana APIs are optional data sources. When credentials are unavailable, Codex must use public read-only sources, record missing fields, and continue with reduced data completeness.

## Continue development on another computer

Open this repository in Codex and ask it to read `AGENTS.md` before making changes. The repository is intentionally dependency-free. Do not install tools merely to edit, test, or validate the skill.

Run:

```powershell
node analyze-solana-token-intel/scripts/analyze-case.test.mjs
```

The test fixture is synthetic and is not live market data.

## Safety

This project performs research only. It must not place trades, connect wallets, request private keys, or present related-token candidates as investment recommendations.
