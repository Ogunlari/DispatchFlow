import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import * as notificationsService from "./notifications.service.js";

export const listNotifications = asyncHandler(async (req, res) => {
  const result = await notificationsService.listNotifications(req.user.id);
  res.json(new ApiResponse(200, result));
});

export const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationsService.markAsRead(req.params.id, req.user.id);
  res.json(new ApiResponse(200, notification, "Notification marked as read"));
});

export const markAllAsRead = asyncHandler(async (req, res) => {
  await notificationsService.markAllAsRead(req.user.id);
  res.json(new ApiResponse(200, null, "All notifications marked as read"));
});
