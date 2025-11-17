import { z } from "zod";

export const registerSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  acceptTerms: z.boolean(),
  acceptPrivacy: z.boolean()
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const addKeySchema = z.object({
  key: z.string().min(8),
  plan: z.enum(["basic", "pro"]),
  duration: z.enum(["1d", "7d", "30d"])
});

export const orderSchema = z.object({
  plan: z.enum(["basic", "pro"]),
  duration: z.enum(["1d", "7d", "30d"])
});
