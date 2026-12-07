import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { validate } from "../../middleware/validate.js";
import { locationSchema } from "./riders.validation.js";
import * as ridersController from "./riders.controller.js";

const router = Router();

router.use(authenticate);

router.get("/me", authorize("RIDER"), ridersController.getMyProfile);
router.post(
  "/me/location",
  authorize("RIDER"),
  validate(locationSchema),
  ridersController.updateMyLocation
);
router.delete("/me/location", authorize("RIDER"), ridersController.clearMyLocation);
router.get("/", authorize("ADMIN", "DISPATCHER"), ridersController.listRiders);
router.post("/", authorize("ADMIN", "DISPATCHER"), ridersController.createRider);
router.get("/:id", authorize("ADMIN", "DISPATCHER"), ridersController.getRider);
router.patch("/:id", authorize("ADMIN", "DISPATCHER"), ridersController.updateRider);
router.patch(
  "/:id/availability",
  authorize("ADMIN", "DISPATCHER", "RIDER"),
  ridersController.setAvailability
);
router.delete("/:id", authorize("ADMIN"), ridersController.deleteRider);

export default router;
