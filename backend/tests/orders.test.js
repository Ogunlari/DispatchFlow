import test from "node:test";
import assert from "node:assert/strict";
import { createOrderSchema, updateOrderSchema } from "../src/modules/orders/orders.validation.js";

const baseOrder = {
  customerName: "Jane Doe",
  customerPhone: "+233555000000",
  pickupAddress: "1 Pickup Road",
  dropoffAddress: "2 Dropoff Road",
};

test("create order applies defaults", () => {
  const result = createOrderSchema.safeParse({ body: baseOrder });
  assert.equal(result.success, true);
  assert.equal(result.data.body.amount, 0);
  assert.equal(result.data.body.paymentMethod, "CASH");
});

test("create order rejects short customer names", () => {
  const result = createOrderSchema.safeParse({ body: { ...baseOrder, customerName: "J" } });
  assert.equal(result.success, false);
});

test("update order accepts a valid status", () => {
  const result = updateOrderSchema.safeParse({ body: { status: "IN_TRANSIT" } });
  assert.equal(result.success, true);
});
