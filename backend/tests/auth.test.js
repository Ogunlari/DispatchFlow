import test from "node:test";
import assert from "node:assert/strict";
import { registerSchema, loginSchema } from "../src/modules/auth/auth.validation.js";

test("register rejects an invalid email", () => {
  const result = registerSchema.safeParse({
    body: { name: "Test User", email: "not-an-email", password: "secret123" },
  });
  assert.equal(result.success, false);
});

test("register accepts a valid payload", () => {
  const result = registerSchema.safeParse({
    body: { name: "Test User", email: "test@example.com", password: "secret123" },
  });
  assert.equal(result.success, true);
});

test("login requires a password", () => {
  const result = loginSchema.safeParse({ body: { email: "test@example.com" } });
  assert.equal(result.success, false);
});
