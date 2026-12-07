import test from "node:test";
import assert from "node:assert/strict";
import { ApiResponse } from "../src/utils/ApiResponse.js";

test("ApiResponse marks 2xx responses as success", () => {
  const response = new ApiResponse(200, { ok: true });
  assert.equal(response.success, true);
  assert.equal(response.statusCode, 200);
});

test("ApiResponse marks error responses as unsuccessful", () => {
  const response = new ApiResponse(400, null, "Bad request");
  assert.equal(response.success, false);
  assert.equal(response.message, "Bad request");
});
