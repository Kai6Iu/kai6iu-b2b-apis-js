import test from "node:test";
import assert from "node:assert/strict";
import { Kai6IuClient, ENDPOINTS } from "./index.mjs";

test("registers all 20 RapidAPI hosts", () => {
  assert.equal(Object.keys(ENDPOINTS).length, 20);
  for (const host of Object.values(ENDPOINTS)) assert.ok(host.endsWith(".p.rapidapi.com"));
});

test("throws clear subscribe URL when RAPIDAPI_KEY is missing", async () => {
  const client = new Kai6IuClient("");
  await assert.rejects(() => client.secFinancials("AAPL"), /kai6iu-api-directory\.pages\.dev/);
});
