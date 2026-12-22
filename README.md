# FocusFish JavaScript / TypeScript SDK

Official zero-dependency JavaScript/TypeScript client for [FocusFish](https://focusfish.ai): classify, score, and research companies and people with sources.

- **Website:** https://focusfish.ai
- **Documentation:** https://docs.focusfish.ai
- **OpenAPI 3.1 Spec:** https://api.focusfish.ai/api/v1/docs/openapi.json?scope=public
- **Remote MCP Server:** `https://app.focusfish.ai/mcp`

## Installation

```bash
npm install @focusfish/sdk
```

## Quick Start

```js
import { FocusFishClient } from "@focusfish/sdk";

const client = new FocusFishClient({
  apiKey: process.env.FOCUSFISH_API_KEY,
});

const me = await client.whoami();
const profile = await client.companyProfile({ domain: "example.com" });
const bucket = await client.evaluateClassify({
  domain: "example.com",
  buckets: ["B2B SaaS", "Agency", "Ecommerce", "Other"],
});
```

## Supported Endpoints

Covers all 29 public REST endpoints across Account & Jobs, Evaluate, Company, Person, Briefs, and Contact Verification.

## License

MIT
