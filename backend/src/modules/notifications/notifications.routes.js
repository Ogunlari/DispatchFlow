import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import * as notificationsController from "./notifications.controller.js";

const router = Router();

router.use(authenticate);

router.get("/", notificationsController.listNotifications);
router.patch("/read-all", notificationsController.markAllAsRead);
router.patch("/:id/read", notificationsController.markAsRead);

export default router;
