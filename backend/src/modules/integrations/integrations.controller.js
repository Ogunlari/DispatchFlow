import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import * as integrationsService from "./integrations.service.js";

export const importOrder = asyncHandler(async (req, res) => {
  const result = await integrationsService.importExternalOrder(req.body);
  res
    .status(result.created ? 201 : 200)
    .json(
      new ApiResponse(
        result.created ? 201 : 200,
        result.order,
        result.created ? "External order imported" : "External order already imported"
      )
    );
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await integrationsService.findExternalOrder(req.params.externalReference);
  res.json(new ApiResponse(200, order));
});
