import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import * as dispatchController from "./dispatch.controller.js";

const router = Router();

router.use(authenticate);

router.get("/", authorize("ADMIN", "DISPATCHER"), dispatchController.listAssignments);
router.post("/assign", authorize("ADMIN", "DISPATCHER"), dispatchController.assignOrder);
router.get("/:id", authorize("ADMIN", "DISPATCHER"), dispatchController.getAssignment);
router.post("/:id/unassign", authorize("ADMIN", "DISPATCHER"), dispatchController.unassignOrder);
router.post("/:id/complete", authorize("ADMIN", "DISPATCHER"), dispatchController.completeAssignment);

export default router;
