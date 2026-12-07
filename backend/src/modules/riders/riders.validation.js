import { z } from "zod";

export const locationSchema = z.object({
  body: z.object({
    latitude: z.coerce.number().min(-90).max(90),
    longitude: z.coerce.number().min(-180).max(180),
    accuracy: z.coerce.number().nonnegative().optional().nullable(),
  }),
});
