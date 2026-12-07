import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { AppError } from "../../utils/AppError.js";
import * as trackingService from "./tracking.service.js";

export const trackByReference = asyncHandler(async (req, res) => {
  const order = await trackingService.trackByReference(req.params.reference);
  res.json(new ApiResponse(200, order));
});

export const getOrderEvents = asyncHandler(async (req, res) => {
  const order = await trackingService.getOrderEvents(req.params.orderId);
  res.json(new ApiResponse(200, order));
});

export const addEvent = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  if (!status) throw new AppError("status is required", 400);

  if (req.user.role === "RIDER") {
    await trackingService.getAssignedOrderForRider(req.params.orderId, req.user.id);
  }

  const event = await trackingService.addEvent(req.params.orderId, { status, note });
  res.status(201).json(new ApiResponse(201, event, "Tracking event added"));
});
