import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import * as usersController from "./users.controller.js";

const router = Router();

router.use(authenticate);

router.get("/", authorize("ADMIN", "DISPATCHER"), usersController.listUsers);
router.get("/:id", usersController.getUser);
router.patch("/:id", usersController.updateUser);
router.delete("/:id", authorize("ADMIN"), usersController.deleteUser);

export default router;
