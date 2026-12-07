import { z } from "zod";

const paymentMethodEnum = z.enum(["CASH", "CARD", "TRANSFER"]);
const orderStatusEnum = z.enum([
  "PENDING",
  "ASSIGNED",
  "PICKED_UP",
  "IN_TRANSIT",
  "DELIVERED",
  "CANCELLED",
]);

export const createOrderSchema = z.object({
  body: z.object({
    businessId: z.string().optional().nullable(),
    customerName: z.string().trim().min(2, "Customer name is required"),
    customerPhone: z.string().trim().min(6, "Customer phone is required"),
    pickupAddress: z.string().trim().min(3, "Pickup address is required"),
    dropoffAddress: z.string().trim().min(3, "Dropoff address is required"),
    amount: z.coerce.number().nonnegative().default(0),
    paymentMethod: paymentMethodEnum.default("CASH"),
    notes: z.string().trim().optional().nullable(),
  }),
});

export const updateOrderSchema = z.object({
  body: z
    .object({
      businessId: z.string().nullable().optional(),
      customerName: z.string().trim().min(2).optional(),
      customerPhone: z.string().trim().min(6).optional(),
      pickupAddress: z.string().trim().min(3).optional(),
      dropoffAddress: z.string().trim().min(3).optional(),
      amount: z.coerce.number().nonnegative().optional(),
      paymentMethod: paymentMethodEnum.optional(),
      status: orderStatusEnum.optional(),
      notes: z.string().trim().nullable().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, { message: "No fields to update" }),
});
