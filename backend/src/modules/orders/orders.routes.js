import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { validate } from "../../middleware/validate.js";
import { createOrderSchema, updateOrderSchema } from "./orders.validation.js";
import * as ordersController from "./orders.controller.js";

const router = Router();

router.use(authenticate);

router.get("/", ordersController.listOrders);
router.get("/:id", ordersController.getOrder);
router.post(
  "/",
  authorize("ADMIN", "DISPATCHER"),
  validate(createOrderSchema),
  ordersController.createOrder
);
router.patch(
  "/:id",
  authorize("ADMIN", "DISPATCHER"),
  validate(updateOrderSchema),
  ordersController.updateOrder
);
router.delete("/:id", authorize("ADMIN", "DISPATCHER"), ordersController.deleteOrder);

export default router;
