import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import * as businessesController from "./businesses.controller.js";

const router = Router();

router.use(authenticate);

router.get("/", businessesController.listBusinesses);
router.get("/:id", businessesController.getBusiness);
router.post("/", authorize("ADMIN", "DISPATCHER"), businessesController.createBusiness);
router.patch("/:id", authorize("ADMIN", "DISPATCHER"), businessesController.updateBusiness);
router.delete("/:id", authorize("ADMIN"), businessesController.deleteBusiness);

export default router;
