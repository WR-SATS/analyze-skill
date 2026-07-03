# Data sources

Use multiple sources for material claims.

## On-chain

Prefer canonical Solana JSON-RPC data. Use indexed history providers only to simplify pagination or decoding. Preserve full addresses and transaction signatures even when a provider supplies labels.

## Market

Cross-check pool data with DexScreener, Birdeye, Jupiter, or the venue itself. Verify mint, quote asset, program, reserves, liquidity, and observation time. Do not sum duplicate representations of one pool.

## Wallet labels

Treat GMGN, Solscan, explorer, and community labels as hints. Verify pools and programs by ownership. Shared exchange funding is not common-control evidence.

## Media

Prefer exact-mint X search, original posts, project pages, and public community messages. Store post ID, author, creation time, URL, text hash, metrics observation time, and search query. Search-engine snippets are discovery evidence, not authoritative post history.

## Missing access

Do not require credentials. If X API or an indexer is unavailable, use public read-only pages or user-provided exports and lower data completeness. Never treat unavailable data as zero risk.
