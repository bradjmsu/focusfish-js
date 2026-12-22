export const DEFAULT_BASE_URL = "https://api.focusfish.ai";

export class FocusFishError extends Error {
  constructor(statusCode, message, payload = null) {
    super(`FocusFish API error ${statusCode}: ${message}`);
    this.name = "FocusFishError";
    this.statusCode = statusCode;
    this.payload = payload;
  }
}

export class FocusFishClient {
  constructor(options = {}) {
    const apiKey = options.apiKey ?? (typeof process !== "undefined" ? process.env?.FOCUSFISH_API_KEY : undefined);
    if (!apiKey) {
      throw new Error("apiKey is required (or set FOCUSFISH_API_KEY)");
    }
    this.apiKey = apiKey;
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.fetchImpl = options.fetch ?? globalThis.fetch;
  }

  async request(method, path, body) {
    const headers = {
      "X-API-Key": this.apiKey,
      Accept: "application/json",
      "User-Agent": "focusfish-js/0.1.0",
    };
    const init = { method: method.toUpperCase(), headers };
    if (body !== undefined) {
      const cleaned = Object.fromEntries(
        Object.entries(body).filter(([, value]) => value !== undefined && value !== null)
      );
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(cleaned);
    }

    const res = await this.fetchImpl(`${this.baseUrl}${path}`, init);
    const text = await res.text();
    let payload = null;
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = text;
      }
    }
    if (!res.ok) {
      const detail =
        (payload && typeof payload === "object" && (payload.detail || payload.message)) ||
        text ||
        res.statusText;
      throw new FocusFishError(res.status, String(detail), payload);
    }
    return payload ?? {};
  }

  // Account & Jobs
  whoami() { return this.request("GET", "/api/v1/account/whoami"); }
  getJob(jobId) { return this.request("GET", `/api/v1/jobs/${encodeURIComponent(jobId)}`); }

  // Company
  companyProfile(params) { return this.request("POST", "/api/v1/company/profile", params); }
  companyResolve(params) { return this.request("POST", "/api/v1/company/resolve", params); }
  companyStack(params) { return this.request("POST", "/api/v1/company/stack", params); }
  companyHiring(params) { return this.request("POST", "/api/v1/company/hiring", params); }
  companyNews(params) { return this.request("POST", "/api/v1/company/news", params); }
  companyFootprint(params) { return this.request("POST", "/api/v1/company/footprint", params); }

  // Evaluate
  evaluateClassify(params) { return this.request("POST", "/api/v1/evaluate/classify", params); }
  evaluateScore(params) { return this.request("POST", "/api/v1/evaluate/score", params); }
  evaluateCheck(params) { return this.request("POST", "/api/v1/evaluate/check", params); }
  evaluateExtract(params) { return this.request("POST", "/api/v1/evaluate/extract", params); }
  evaluateDeepCheck(params) { return this.request("POST", "/api/v1/evaluate/deep-check", params); }
  evaluateDeepExtract(params) { return this.request("POST", "/api/v1/evaluate/deep-extract", params); }
  evaluateCompany(params) { return this.request("POST", "/api/v1/evaluate/company", params); }
  evaluatePerson(params) { return this.request("POST", "/api/v1/evaluate/person", params); }

  // Briefs
  briefCompany(params) { return this.request("POST", "/api/v1/brief/company", params); }
  briefCompanySummary(params) { return this.request("POST", "/api/v1/brief/company-summary", params); }
  briefPerson(params) { return this.request("POST", "/api/v1/brief/person", params); }
  briefPersonSummary(params) { return this.request("POST", "/api/v1/brief/person-summary", params); }

  // Person
  personProfile(params) { return this.request("POST", "/api/v1/person/profile", params); }
  personMovement(params) { return this.request("POST", "/api/v1/person/movement", params); }
  personMentions(params) { return this.request("POST", "/api/v1/person/mentions", params); }
  personPlaybook(params) { return this.request("POST", "/api/v1/person/playbook", params); }

  // Contact Verification
  emailFind(params) { return this.request("POST", "/api/v1/email/find", params); }
  emailFromLinkedin(params) { return this.request("POST", "/api/v1/email/from-linkedin", params); }
  emailUnmask(params) { return this.request("POST", "/api/v1/email/unmask", params); }
  emailVerify(params) { return this.request("POST", "/api/v1/email/verify", params); }
  phoneFind(params) { return this.request("POST", "/api/v1/phone/find", params); }
}
