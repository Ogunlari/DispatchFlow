import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import * as authService from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  res.status(201).json(new ApiResponse(201, result, "Account created"));
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  res.json(new ApiResponse(200, result, "Logged in"));
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getMe(req.user.id);
  res.json(new ApiResponse(200, user));
});
