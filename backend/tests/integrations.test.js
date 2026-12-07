import test from "node:test";
import assert from "node:assert/strict";
import { importOrderSchema } from "../src/modules/integrations/integrations.validation.js";
import { locationSchema } from "../src/modules/riders/riders.validation.js";

const importPayload = {
  source: "GLOVO",
  externalReference: "DF-TX8PRNI7-69E",
  customerName: "Efua Owusu",
  customerPhone: "+233555000000",
  pickupAddress: "12 Market Street",
  dropoffAddress: "22 Airport Res. Area",
};

test("external order import applies defaults", () => {
  const result = importOrderSchema.safeParse({ body: importPayload });
  assert.equal(result.success, true);
  assert.equal(result.data.body.amount, 0);
  assert.equal(result.data.body.paymentMethod, "CASH");
});

test("external order import requires an external reference", () => {
  const result = importOrderSchema.safeParse({
    body: { ...importPayload, externalReference: "" },
  });
  assert.equal(result.success, false);
});

test("rider location accepts valid coordinates", () => {
  const result = locationSchema.safeParse({
    body: { latitude: 5.6037, longitude: -0.187, accuracy: 12 },
  });
  assert.equal(result.success, true);
});

test("rider location rejects out-of-range coordinates", () => {
  const result = locationSchema.safeParse({
    body: { latitude: 120, longitude: -0.187 },
  });
  assert.equal(result.success, false);
});
