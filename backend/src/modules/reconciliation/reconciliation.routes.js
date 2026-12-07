import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import * as reconciliationController from "./reconciliation.controller.js";

const router = Router();

router.use(authenticate, authorize("ADMIN", "DISPATCHER"));

router.get("/", reconciliationController.listReconciliations);
router.get("/summary", reconciliationController.getSummary);
router.post("/", reconciliationController.upsertReconciliation);

export default router;
