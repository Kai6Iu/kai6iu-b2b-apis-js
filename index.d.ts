export declare const ENDPOINTS: Record<string, string>;

export declare class Kai6IuClient {
  apiKey: string;
  constructor(rapidApiKey?: string);
  request(service: keyof typeof ENDPOINTS | string, path: string, params?: Record<string, unknown>): Promise<any>;
  urlToMarkdown(url: string, maxChars?: number): Promise<any>;
  redactPii(text: string): Promise<any>;
  validatePhone(number: string, defaultCountry?: string): Promise<any>;
  calculateVat(country: string, amount?: number): Promise<any>;
  secFinancials(ticker: string): Promise<any>;
  secFilings(ticker: string, forms?: string, limit?: number): Promise<any>;
  cryptoArbitrage(symbol?: string, quote?: string): Promise<any>;
  ecbConvert(from: string, to: string, amount?: number): Promise<any>;
  validateIban(iban: string): Promise<any>;
  validateTaxId(id: string, type?: string): Promise<any>;
  verifyEmail(email: string): Promise<any>;
  domainRdapAudit(domain: string): Promise<any>;
  auditSeo(url: string): Promise<any>;
  extractMetaTechStack(url: string): Promise<any>;
  auditPackageCve(ecosystem: string, name: string, version?: string): Promise<any>;
  lookupIp(ip: string): Promise<any>;
  searchRemoteJobs(q?: string, limit?: number): Promise<any>;
  weatherAqi(city: string, days?: number): Promise<any>;
  earthquakes(minMagnitude?: number, limit?: number): Promise<any>;
  addBusinessDays(country: string, start: string, days: number): Promise<any>;
  lookupBarcode(code: string): Promise<any>;
  fdaRecalls(type?: "food" | "drug", q?: string, limit?: number): Promise<any>;
  lookupDoi(doi: string): Promise<any>;
  lookupIsbn(isbn: string): Promise<any>;
  parseRss(url: string, limit?: number): Promise<any>;
  lookupPostal(country: string, code: string): Promise<any>;
  landedCost(params: { hsCode: string; origin: string; destination: string; quantity: number; fobUnitUsd: number; retailUnitUsd: number }): Promise<any>;
  vendorStatus(vendors?: string): Promise<any>;
}
