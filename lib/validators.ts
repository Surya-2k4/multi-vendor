import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["CUSTOMER", "TRIBAL_HEAD"]),
  locationId: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const productCreateSchema = z.object({
  name: z.string().min(3),
  description: z.string().min(10),
  story: z.string().min(20),
  price: z.number().positive(),
  locationId: z.string().min(1),
  images: z.array(z.string()).optional(),
});

export const productUpdateSchema = z.object({
  name: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  story: z.string().min(20).optional(),
  price: z.number().positive().optional(),
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
  images: z.array(z.string()).optional(),
});
