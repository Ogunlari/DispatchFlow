import { z } from "zod";

const roleEnum = z.enum(["ADMIN", "DISPATCHER", "RIDER", "CUSTOMER"]);

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().trim().email("A valid email is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    phone: z.string().trim().optional(),
    role: roleEnum.optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email("A valid email is required"),
    password: z.string().min(1, "Password is required"),
  }),
});
