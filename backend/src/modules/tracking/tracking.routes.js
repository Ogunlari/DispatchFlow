import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import * as trackingController from "./tracking.controller.js";

const router = Router();

router.get("/:reference", trackingController.trackByReference);
router.get("/order/:orderId", authenticate, trackingController.getOrderEvents);
router.post(
  "/:orderId/events",
  authenticate,
  authorize("ADMIN", "DISPATCHER", "RIDER"),
  trackingController.addEvent
);

export default router;
