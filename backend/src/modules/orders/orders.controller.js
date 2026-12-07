import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import * as ordersService from "./orders.service.js";

export const listOrders = asyncHandler(async (req, res) => {
  const result = await ordersService.listOrders(req.query);
  res.json(new ApiResponse(200, result));
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await ordersService.getOrder(req.params.id);
  res.json(new ApiResponse(200, order));
});

export const createOrder = asyncHandler(async (req, res) => {
  const order = await ordersService.createOrder(req.body);
  res.status(201).json(new ApiResponse(201, order, "Order created"));
});

export const updateOrder = asyncHandler(async (req, res) => {
  const order = await ordersService.updateOrder(req.params.id, req.body);
  res.json(new ApiResponse(200, order, "Order updated"));
});

export const deleteOrder = asyncHandler(async (req, res) => {
  await ordersService.deleteOrder(req.params.id);
  res.json(new ApiResponse(200, null, "Order deleted"));
});
