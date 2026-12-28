# Agent Instructions — silohaus-web

- **Read `DESIGN.md` in the project root before any UI or styling work.** Follow its color tokens, typography scale, radius discipline, motion tokens, and accessibility rules.
- **Preserve backend contracts:** Keep `src/lib/checkout.ts`, `src/lib/downloads.ts`, and `src/lib/pricing.ts` compatible with `silohaus-license` (`https://api.silohaus.online`, `/v1/downloads/*`, `/v1/checkout/square`, `/v1/checkout/btc`, `plan_id: "${plan}_${interval}"`).
- **Truthfulness:** Never add fabricated testimonials, fake customer counts, or unverified product claims.
- **Verification:** Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` before opening a PR.
