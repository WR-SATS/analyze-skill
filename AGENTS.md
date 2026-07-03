# AGENTS.md

## Scope

Maintain the portable `analyze-solana-token-intel` Codex skill. Keep the project read-only with respect to wallets, exchanges, social accounts, and blockchains.

## Portability

- Use Node.js standard-library modules only for core scripts.
- Do not add required npm, Python, CLI, plugin, browser-extension, MCP, or paid API dependencies.
- Do not require environment variables for offline analysis or tests.
- Treat authenticated APIs as optional adapters. Always preserve a public-source or user-supplied JSON path.
- Do not install GitHub CLI or other tooling merely to edit or validate the skill.
- Keep secrets out of the repository. Provide placeholders only when an optional adapter needs credentials.

## Engineering

- Preserve the normalized case schema and version changes explicitly.
- Keep facts, derived metrics, hypotheses, and unknowns separate.
- Add a deterministic fixture or test for each scoring or clustering rule change.
- Reject hindsight leakage: historical tests may use only evidence available at the declared observation time.
- Prefer precision over recall when labeling coordinated or operator-controlled wallets.
- Never classify shared exchange funding, common routers, or popular-token overlap as strong ownership evidence by themselves.

## Validation

Run:

```powershell
node analyze-solana-token-intel/scripts/analyze-case.test.mjs
```

If the bundled Codex skill validator is available, also validate `analyze-solana-token-intel`. Its absence is not a reason to install anything.

## Publishing

Inspect the diff and stage only intended files. Do not include credentials, live wallet exports, paid API responses, or unrelated local artifacts.
