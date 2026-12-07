import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import * as ridersService from "./riders.service.js";

export const listRiders = asyncHandler(async (req, res) => {
  const riders = await ridersService.listRiders(req.query);
  res.json(new ApiResponse(200, riders));
});

export const getMyProfile = asyncHandler(async (req, res) => {
  const rider = await ridersService.getRiderByUserId(req.user.id);
  res.json(new ApiResponse(200, rider));
});

export const getRider = asyncHandler(async (req, res) => {
  const rider = await ridersService.getRider(req.params.id);
  res.json(new ApiResponse(200, rider));
});

export const createRider = asyncHandler(async (req, res) => {
  const rider = await ridersService.createRider(req.body);
  res.status(201).json(new ApiResponse(201, rider, "Rider created"));
});

export const updateRider = asyncHandler(async (req, res) => {
  const rider = await ridersService.updateRider(req.params.id, req.body);
  res.json(new ApiResponse(200, rider, "Rider updated"));
});

export const updateMyLocation = asyncHandler(async (req, res) => {
  const location = await ridersService.updateMyLocation(req.user.id, req.body);
  res.json(new ApiResponse(200, location, "Location updated"));
});

export const clearMyLocation = asyncHandler(async (req, res) => {
  await ridersService.clearMyLocation(req.user.id);
  res.json(new ApiResponse(200, null, "Location sharing stopped"));
});

export const setAvailability = asyncHandler(async (req, res) => {
  const rider = await ridersService.setAvailability(
    req.params.id,
    Boolean(req.body.isAvailable)
  );
  res.json(new ApiResponse(200, rider, "Availability updated"));
});

export const deleteRider = asyncHandler(async (req, res) => {
  await ridersService.deleteRider(req.params.id);
  res.json(new ApiResponse(200, null, "Rider deleted"));
});
