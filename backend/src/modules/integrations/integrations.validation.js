import { z } from "zod";

const paymentMethodEnum = z.enum(["CASH", "CARD", "TRANSFER"]);

export const importOrderSchema = z.object({
  body: z.object({
    source: z.string().trim().min(2).max(40),
    externalReference: z.string().trim().min(2).max(120),
    customerName: z.string().trim().min(2, "Customer name is required"),
    customerPhone: z.string().trim().min(6, "Customer phone is required"),
    pickupAddress: z.string().trim().min(3, "Pickup address is required"),
    dropoffAddress: z.string().trim().min(3, "Dropoff address is required"),
    amount: z.coerce.number().nonnegative().default(0),
    paymentMethod: paymentMethodEnum.default("CASH"),
    notes: z.string().trim().optional().nullable(),
  }),
});
