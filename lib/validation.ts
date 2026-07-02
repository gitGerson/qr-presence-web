import { z } from "zod";

export const registerUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(80, "Name must contain at most 80 characters."),
});

export const presenceScanSchema = z.object({
  uniqueCode: z
    .string()
    .trim()
    .regex(/^USR-[A-Za-z0-9_-]{8}$/, "QR code format is invalid."),
});
