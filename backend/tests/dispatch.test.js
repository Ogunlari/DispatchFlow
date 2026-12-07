import test from "node:test";
import assert from "node:assert/strict";
import { asyncHandler } from "../src/utils/asyncHandler.js";
import { AppError } from "../src/utils/AppError.js";

test("asyncHandler forwards errors to next", async () => {
  const error = new AppError("boom", 418);
  const handler = asyncHandler(async () => {
    throw error;
  });

  let received = null;
  await handler({}, {}, (err) => {
    received = err;
  });

  assert.equal(received, error);
});

test("AppError carries a status code", () => {
  const error = new AppError("forbidden", 403);
  assert.equal(error.statusCode, 403);
  assert.equal(error.isOperational, true);
});
