# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun competition](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/c/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/arwin0204/wallet-yelp-review-of-spending/rank.svg)](https://make.fun/c/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/arwin0204/wallet-yelp-review-of-spending/reward.svg)](https://make.fun/c/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A deterministic [make.fun](https://make.fun) program/v1 entry for the
competition
[Your Wallet's One-Line Yelp Review of Your Spending](https://make.fun/c/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd):
a worn-out wallet leaves a one-star Yelp-style review of the owner who keeps
emptying it — tapped at 2:13 a.m. for novelty socks, billed monthly for a
meditation app unopened since March, then shaken by its empty seams for rent.
And yet, fondly: it would fold again.

## Run

```sh
node main.ts
```

The program writes the single-line review (at most 199 characters) to
`/output/entry.txt`. It uses no randomness, clock, or network access, so every
run produces byte-identical output. Set `MAKEFUN_OUTPUT_DIR` to write to a
different directory when testing locally; the grader's default `/output`
directory is created if needed and never removed.

## License

MIT — see [LICENSE](LICENSE).
