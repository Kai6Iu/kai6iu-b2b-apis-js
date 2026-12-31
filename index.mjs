export const ENDPOINTS = {
  markdown: "url-to-clean-markdown-ai-article-extractor-api.p.rapidapi.com",
  pii: "llm-pii-redactor-secret-scanner-nlp-readability-api.p.rapidapi.com",
  sec: "us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com",
  crypto: "real-time-crypto-ticker-arbitrage-spread-ohlc.p.rapidapi.com",
  fincheck: "live-ecb-currency-converter-iban-tax-id-validator.p.rapidapi.com",
  jobs: "global-remote-tech-jobs-aggregator-search-api.p.rapidapi.com",
  weather: "global-weather-forecast-air-quality-aqi-uv-index.p.rapidapi.com",
  email: "email-validator-disposable-live-mx-spf-dmarc.p.rapidapi.com",
  domain: "domain-whois-rdap-live-dns-email-security-audit.p.rapidapi.com",
  secpkg: "open-source-package-cve-vulnerability-license-eol.p.rapidapi.com",
  seo: "on-page-seo-audit-sitemap-xml-parser-ai-bot-checker.p.rapidapi.com",
  meta: "website-metadata-opengraph-tech-stack-llms-txt.p.rapidapi.com",
  ipua: "live-ip-geolocation-asn-abuse-ai-bot-user-agent.p.rapidapi.com",
  geo: "global-postal-zip-code-city-geocoding-distance-api.p.rapidapi.com",
  holidays: "global-public-holidays-business-days-calculator.p.rapidapi.com",
  barcode: "global-barcode-upc-ean-product-nutrition-lookup-api.p.rapidapi.com",
  scholar: "academic-papers-doi-citations-arxiv-search-api.p.rapidapi.com",
  rss: "universal-rss-atom-podcast-feed-to-clean-json-api.p.rapidapi.com",
  tariff: "global-landed-cost-hs-tariff-api.p.rapidapi.com",
  status: "ai-cloud-vendor-live-status-sla-pulse.p.rapidapi.com"
};

export class Kai6IuClient {
  constructor(rapidApiKey = process.env.RAPIDAPI_KEY || "") {
    this.apiKey = rapidApiKey;
  }

  async request(service, path, params = {}) {
    if (!this.apiKey) {
      throw new Error("Missing RAPIDAPI_KEY. Subscribe free or PRO ($2.99-$4.99/mo): https://kai6iu-api-directory.pages.dev/");
    }
    const host = ENDPOINTS[service];
    if (!host) throw new Error(`Unknown service: ${service}`);
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) qs.set(k, String(v));
    const url = `https://${host}${path}${qs.toString() ? "?" + qs.toString() : ""}`;
    const res = await fetch(url, { headers: { "x-rapidapi-host": host, "x-rapidapi-key": this.apiKey } });
    if (!res.ok) throw new Error(`RapidAPI HTTP ${res.status}: ${await res.text()}`);
    return res.json();
  }

  urlToMarkdown(url, maxChars = 20000) { return this.request("markdown", "/v1/extract", { url, maxChars }); }
  redactPii(text) { return this.request("pii", "/v1/redact", { text }); }
  validatePhone(number, defaultCountry) { return this.request("pii", "/v1/phone", { number, defaultCountry }); }
  calculateVat(country, amount = 100) { return this.request("pii", "/v1/vat", { country, amount }); }
  secFinancials(ticker) { return this.request("sec", "/v1/financials", { ticker }); }
  secFilings(ticker, forms = "10-K,10-Q,8-K", limit = 10) { return this.request("sec", "/v1/company", { ticker, forms, limit }); }
  cryptoArbitrage(symbol = "BTC", quote = "USD") { return this.request("crypto", "/v1/ticker", { symbol, quote }); }
  ecbConvert(from, to, amount = 100) { return this.request("fincheck", "/v1/convert", { from, to, amount }); }
  validateIban(iban) { return this.request("fincheck", "/v1/iban", { iban }); }
  validateTaxId(id, type) { return this.request("fincheck", "/v1/tax-id", { id, type }); }
  verifyEmail(email) { return this.request("email", "/v1/verify", { email }); }
  domainRdapAudit(domain) { return this.request("domain", "/v1/lookup", { domain }); }
  auditSeo(url) { return this.request("seo", "/v1/audit", { url }); }
  extractMetaTechStack(url) { return this.request("meta", "/v1/extract", { url }); }
  auditPackageCve(ecosystem, name, version) { return this.request("secpkg", "/v1/audit", { ecosystem, name, version }); }
  lookupIp(ip) { return this.request("ipua", "/v1/ip", { ip }); }
  searchRemoteJobs(q, limit = 20) { return this.request("jobs", "/v1/search", { q, limit }); }
  weatherAqi(city, days = 5) { return this.request("weather", "/v1/forecast", { city, days }); }
  earthquakes(minMagnitude = 4.5, limit = 15) { return this.request("weather", "/v1/earthquakes", { minMagnitude, limit }); }
  addBusinessDays(country, start, days) { return this.request("holidays", "/v1/add-business-days", { country, start, days }); }
  lookupBarcode(code) { return this.request("barcode", "/v1/lookup", { code }); }
  fdaRecalls(type = "food", q, limit = 10) { return this.request("barcode", "/v1/fda-recalls", { type, q, limit }); }
  lookupDoi(doi) { return this.request("scholar", "/v1/doi", { doi }); }
  lookupIsbn(isbn) { return this.request("scholar", "/v1/isbn", { isbn }); }
  parseRss(url, limit = 10) { return this.request("rss", "/v1/parse", { url, limit }); }
  lookupPostal(country, code) { return this.request("geo", "/v1/postal", { country, code }); }
  landedCost(params) { return this.request("tariff", "/v1/calculate", params); }
  vendorStatus(vendors = "openai,anthropic,github,cloudflare") { return this.request("status", "/v1/status", { vendors }); }
}
