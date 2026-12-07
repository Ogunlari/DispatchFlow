import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { AppError } from "../../utils/AppError.js";
import * as usersService from "./users.service.js";

export const listUsers = asyncHandler(async (req, res) => {
  const result = await usersService.listUsers(req.query);
  res.json(new ApiResponse(200, result));
});

export const getUser = asyncHandler(async (req, res) => {
  const isSelf = req.user.id === req.params.id;
  const isManager = ["ADMIN", "DISPATCHER"].includes(req.user.role);
  if (!isSelf && !isManager) {
    throw new AppError("You can only view your own profile", 403);
  }
  const user = await usersService.getUser(req.params.id);
  res.json(new ApiResponse(200, user));
});

export const updateUser = asyncHandler(async (req, res) => {
  const isSelf = req.user.id === req.params.id;
  const isAdmin = req.user.role === "ADMIN";
  if (!isSelf && !isAdmin) {
    throw new AppError("You can only update your own profile", 403);
  }

  const data = { ...req.body };
  if (!isAdmin) {
    delete data.role;
    delete data.isActive;
  }

  const user = await usersService.updateUser(req.params.id, data);
  res.json(new ApiResponse(200, user, "Profile updated"));
});

export const deleteUser = asyncHandler(async (req, res) => {
  await usersService.deleteUser(req.params.id);
  res.json(new ApiResponse(200, null, "User deleted"));
});
