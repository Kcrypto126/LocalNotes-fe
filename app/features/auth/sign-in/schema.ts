import { z } from "zod";

export const individualSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
  })

export const businessSchema = z
  .object({
    businessEmail: z.string().email("Invalid business email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
  })

