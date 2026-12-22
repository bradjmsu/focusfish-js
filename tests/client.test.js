import assert from "node:assert/strict";
import http from "node:http";
import { after, before, describe, it } from "node:test";
import { FocusFishClient, FocusFishError } from "../src/index.js";

describe("FocusFishClient", () => {
  let server;
  let baseUrl;
  let lastRequest = null;

  before(async () => {
    server = http.createServer((req, res) => {
      let raw = "";
      req.on("data", (chunk) => { raw += chunk; });
      req.on("end", () => {
        lastRequest = {
          method: req.method,
          url: req.url,
          apiKey: req.headers["x-api-key"],
          body: raw ? JSON.parse(raw) : null,
        };
        if (req.url === "/api/v1/account/whoami") {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ status: "ok" }));
          return;
        }
        if (req.url === "/api/v1/evaluate/classify") {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ bucket: lastRequest.body.buckets[0] }));
          return;
        }
        res.writeHead(401, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ detail: "Invalid API key" }));
      });
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("requires an apiKey", () => {
    assert.throws(() => new FocusFishClient({ apiKey: "", baseUrl }), /apiKey is required/);
  });

  it("calls whoami with X-API-Key", async () => {
    const client = new FocusFishClient({ apiKey: "fai_example_key", baseUrl });
    const res = await client.whoami();
    assert.equal(res.status, "ok");
    assert.equal(lastRequest.apiKey, "fai_example_key");
  });

  it("strips null/undefined fields on POST", async () => {
    const client = new FocusFishClient({ apiKey: "fai_example_key", baseUrl });
    const res = await client.evaluateClassify({
      domain: "example.com",
      buckets: ["B2B SaaS", "Agency"],
      question: undefined,
      hints: null,
    });
    assert.equal(res.bucket, "B2B SaaS");
    assert.equal("question" in lastRequest.body, false);
    assert.equal("hints" in lastRequest.body, false);
  });

  it("throws FocusFishError on non-2xx responses", async () => {
    const client = new FocusFishClient({ apiKey: "fai_example_key", baseUrl });
    await assert.rejects(
      () => client.companyProfile({ domain: "example.com" }),
      (err) => err instanceof FocusFishError && err.statusCode === 401
    );
  });
});
