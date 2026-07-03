# Normalized case schema

Use one JSON object with:

- `observedAt`: ISO-8601 timestamp;
- `token`: mint, symbol, name, marketCapUsd, liquidityUsd, authority flags, liquidityRemovable;
- `developer`: address, currentSharePct, creatorRewardsSol, fundingSources;
- `holders[]`: address, sharePct, type, label, fundingSources, directTransfers, bundleIds, relatedTokens;
- `media[]`: id, URL, author, authorWallet, createdAt, containsExactMint, isDeleted, suspectedCoordinated, engagement;
- `transactions[]`: signature, timestamp, wallet, type, amountUsd, bundleId.

Holder `type` is one of `wallet`, `pool`, `cex`, `router`, `bridge`, `burn`, or `program`. Unknown entities remain `wallet` until verified.

Each related token requires mint, symbol, and observed value in USD. Keep only material positions.

Use typed funding sources:

```json
{"address": "source-wallet", "type": "wallet"}
```

Set `type` to `cex` for verified exchange sources. Untyped sources remain `unknown`; never label one as an exchange based only on naming.

Use evidenced direct transfers:

```json
{"address": "other-holder", "signature": "transaction-signature"}
```
