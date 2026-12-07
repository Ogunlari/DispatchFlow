import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { AppError } from "../../utils/AppError.js";
import * as dispatchService from "./dispatch.service.js";

export const listAssignments = asyncHandler(async (req, res) => {
  const assignments = await dispatchService.listAssignments(req.query);
  res.json(new ApiResponse(200, assignments));
});

export const getAssignment = asyncHandler(async (req, res) => {
  const assignment = await dispatchService.getAssignment(req.params.id);
  res.json(new ApiResponse(200, assignment));
});

export const assignOrder = asyncHandler(async (req, res) => {
  const { orderId, riderId } = req.body;
  if (!orderId || !riderId) {
    throw new AppError("orderId and riderId are required", 400);
  }
  const assignment = await dispatchService.assignOrder({ orderId, riderId });
  res.status(201).json(new ApiResponse(201, assignment, "Order assigned"));
});

export const unassignOrder = asyncHandler(async (req, res) => {
  const result = await dispatchService.unassignOrder(req.params.id);
  res.json(new ApiResponse(200, result, "Assignment removed"));
});

export const completeAssignment = asyncHandler(async (req, res) => {
  const assignment = await dispatchService.completeAssignment(req.params.id);
  res.json(new ApiResponse(200, assignment, "Delivery completed"));
});
