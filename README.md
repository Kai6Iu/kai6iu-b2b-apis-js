# `kai6iu-b2b-apis` — Zero-Dependency Node.js 18+ & TypeScript SDK for 20 RapidAPI B2B APIs

Call **20 production Cloudflare Edge REST APIs (25 merged live services)** from Node.js 18+, Next.js, Cloudflare Workers, Deno & TypeScript with **zero external dependencies**.

- **20-API Interactive Directory**: https://kai6iu-api-directory.pages.dev/
- **20 Free Zero-Signup Online Web Tools**: https://kai6iu-dev-tools.pages.dev/
- **2027 Affordable API Comparison Guides (EN & 日本語)**: https://kai6iu-api-guides.pages.dev/
- **Python SDK**: https://github.com/Kai6Iu/kai6iu-b2b-apis-python

## Install

```bash
npm install github:Kai6Iu/kai6iu-b2b-apis-js
```

## Quickstart

```js
import { Kai6IuClient } from "kai6iu-b2b-apis";

const api = new Kai6IuClient(process.env.RAPIDAPI_KEY);

const [sec, btc, md, mail] = await Promise.all([
  api.secFinancials("NVDA"),
  api.cryptoArbitrage("BTC", "USD"),
  api.urlToMarkdown("https://example.com"),
  api.verifyEmail("hello@github.com"),
]);

console.log({ sec: sec.companyName, btc: btc.arbitrage, tokens: md.estimatedTokens, score: mail.deliverabilityScore });
```

## License

MIT License.
