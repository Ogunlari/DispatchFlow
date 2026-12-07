import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { AppError } from "../../utils/AppError.js";
import * as reconciliationService from "./reconciliation.service.js";

export const listReconciliations = asyncHandler(async (req, res) => {
  const reconciliations = await reconciliationService.listReconciliations();
  res.json(new ApiResponse(200, reconciliations));
});

export const getSummary = asyncHandler(async (req, res) => {
  const summary = await reconciliationService.getSummary();
  res.json(new ApiResponse(200, summary));
});

export const upsertReconciliation = asyncHandler(async (req, res) => {
  if (!req.body.assignmentId) throw new AppError("assignmentId is required", 400);
  const reconciliation = await reconciliationService.upsertReconciliation(req.body);
  res.status(201).json(new ApiResponse(201, reconciliation, "Reconciliation saved"));
});
