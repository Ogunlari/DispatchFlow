import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import * as businessesService from "./businesses.service.js";

export const listBusinesses = asyncHandler(async (req, res) => {
  const businesses = await businessesService.listBusinesses(req.query);
  res.json(new ApiResponse(200, businesses));
});

export const getBusiness = asyncHandler(async (req, res) => {
  const business = await businessesService.getBusiness(req.params.id);
  res.json(new ApiResponse(200, business));
});

export const createBusiness = asyncHandler(async (req, res) => {
  const business = await businessesService.createBusiness(req.body);
  res.status(201).json(new ApiResponse(201, business, "Business created"));
});

export const updateBusiness = asyncHandler(async (req, res) => {
  const business = await businessesService.updateBusiness(req.params.id, req.body);
  res.json(new ApiResponse(200, business, "Business updated"));
});

export const deleteBusiness = asyncHandler(async (req, res) => {
  await businessesService.deleteBusiness(req.params.id);
  res.json(new ApiResponse(200, null, "Business deleted"));
});
