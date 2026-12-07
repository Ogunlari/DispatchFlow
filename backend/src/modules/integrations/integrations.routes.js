import { Router } from "express";
import { requireExternalApiKey } from "../../middleware/apiKey.js";
import { validate } from "../../middleware/validate.js";
import { importOrderSchema } from "./integrations.validation.js";
import * as integrationsController from "./integrations.controller.js";

const router = Router();

router.use(requireExternalApiKey);

router.post("/orders", validate(importOrderSchema), integrationsController.importOrder);
router.get("/orders/:externalReference", integrationsController.getOrder);

export default router;
