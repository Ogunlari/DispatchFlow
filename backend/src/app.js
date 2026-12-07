import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
import { corsOptions } from "./config/cors.js";
import { env } from "./config/env.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";

import authRoutes from "./modules/auth/auth.routes.js";
import usersRoutes from "./modules/users/users.routes.js";
import businessesRoutes from "./modules/businesses/businesses.routes.js";
import ordersRoutes from "./modules/orders/orders.routes.js";
import ridersRoutes from "./modules/riders/riders.routes.js";
import dispatchRoutes from "./modules/dispatch/dispatch.routes.js";
import trackingRoutes from "./modules/tracking/tracking.routes.js";
import reconciliationRoutes from "./modules/reconciliation/reconciliation.routes.js";
import notificationsRoutes from "./modules/notifications/notifications.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import integrationsRoutes from "./modules/integrations/integrations.routes.js";

const app = express();

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan(env.isProduction ? "combined" : "dev"));
app.use("/api", rateLimiter);

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "DispatchFlow API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/businesses", businessesRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/riders", ridersRoutes);
app.use("/api/dispatch", dispatchRoutes);
app.use("/api/tracking", trackingRoutes);
app.use("/api/reconciliation", reconciliationRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/integrations", integrationsRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
