import { z } from "zod";

export const individualSchema = z
  .object({
    fullName: z.string().min(1, "Full Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"], // show error under confirmPassword
  });

export const businessSchema = z
  .object({
    businessName: z.string().min(1, "Company Name is required"),
    businessWebsite: z.string().min(1, "Business Website is required"),
    businessEmail: z.string().email("Invalid business email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });
