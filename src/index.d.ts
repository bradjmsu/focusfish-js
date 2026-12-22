export declare const DEFAULT_BASE_URL: string;

export interface FocusFishClientOptions {
  apiKey?: string;
  baseUrl?: string;
  fetch?: typeof fetch;
}

export type JsonRecord = Record<string, unknown>;

export declare class FocusFishError extends Error {
  statusCode: number;
  payload: unknown;
  constructor(statusCode: number, message: string, payload?: unknown);
}

export declare class FocusFishClient {
  apiKey: string;
  baseUrl: string;
  constructor(options?: FocusFishClientOptions);
  request(method: string, path: string, body?: JsonRecord): Promise<JsonRecord>;
  whoami(): Promise<JsonRecord>;
  getJob(jobId: string): Promise<JsonRecord>;
  companyProfile(params: JsonRecord): Promise<JsonRecord>;
  companyResolve(params: JsonRecord): Promise<JsonRecord>;
  companyStack(params: JsonRecord): Promise<JsonRecord>;
  companyHiring(params: JsonRecord): Promise<JsonRecord>;
  companyNews(params: JsonRecord): Promise<JsonRecord>;
  companyFootprint(params: JsonRecord): Promise<JsonRecord>;
  evaluateClassify(params: JsonRecord): Promise<JsonRecord>;
  evaluateScore(params: JsonRecord): Promise<JsonRecord>;
  evaluateCheck(params: JsonRecord): Promise<JsonRecord>;
  evaluateExtract(params: JsonRecord): Promise<JsonRecord>;
  evaluateDeepCheck(params: JsonRecord): Promise<JsonRecord>;
  evaluateDeepExtract(params: JsonRecord): Promise<JsonRecord>;
  evaluateCompany(params: JsonRecord): Promise<JsonRecord>;
  evaluatePerson(params: JsonRecord): Promise<JsonRecord>;
  briefCompany(params: JsonRecord): Promise<JsonRecord>;
  briefCompanySummary(params: JsonRecord): Promise<JsonRecord>;
  briefPerson(params: JsonRecord): Promise<JsonRecord>;
  briefPersonSummary(params: JsonRecord): Promise<JsonRecord>;
  personProfile(params: JsonRecord): Promise<JsonRecord>;
  personMovement(params: JsonRecord): Promise<JsonRecord>;
  personMentions(params: JsonRecord): Promise<JsonRecord>;
  personPlaybook(params: JsonRecord): Promise<JsonRecord>;
  emailFind(params: JsonRecord): Promise<JsonRecord>;
  emailFromLinkedin(params: JsonRecord): Promise<JsonRecord>;
  emailUnmask(params: JsonRecord): Promise<JsonRecord>;
  emailVerify(params: JsonRecord): Promise<JsonRecord>;
  phoneFind(params: JsonRecord): Promise<JsonRecord>;
}
