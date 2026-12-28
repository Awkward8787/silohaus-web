# silohaus-web

Product website and subscription portal for [silohaus.online](https://silohaus.online).

Silohaus is a local-first multi-profile browser for Mac and Windows. This site sells Pro and Business subscriptions, links to the desktop downloads, and publishes the privacy, terms, refund, acceptable use, and security pages. The contact address for support, billing, legal, privacy, refunds, and security reports is `info@silohaus.online`.

The desktop app source is [Awkward8787/Silohaus](https://github.com/Awkward8787/Silohaus). This website and that app are AGPL-3.0.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run build` writes the static site to `dist/`. Hostinger Git auto-deploy should publish that directory. Client-side routes fall back through `404.html` and `public/.htaccess`.

## Configuration

Copy `.env.example` to `.env` if you need to override the defaults. No secrets belong in the repository.

| Variable | Default |
| --- | --- |
| `VITE_API_URL` | `https://api.silohaus.online` |
| `VITE_MAC_DMG_URL` | `$VITE_API_URL/v1/downloads/mac` |
| `VITE_MAC_ZIP_URL` | `$VITE_API_URL/v1/downloads/mac.zip` |
| `VITE_WIN_EXE_URL` | `$VITE_API_URL/v1/downloads/windows` |
| `VITE_MAC_DMG_SHA256` | empty until the release publishes a digest |
| `VITE_MAC_ZIP_SHA256` | empty until the release publishes a digest |
| `VITE_WIN_EXE_SHA256` | empty until the release publishes a digest |

Checkout posts to `POST /v1/checkout/square` or `POST /v1/checkout/btc`. If that API is unreachable, the page says checkout is temporarily unavailable.
