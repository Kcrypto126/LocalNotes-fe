import { z } from "zod";

export const ResetPasswordSchema = z
  .object({
    new_password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .refine((password) => !/username/i.test(password), {
        message: 'Password should not contain "username"',
      }),
    confirmPassword: z.string(),
    uid: z.string().min(1, "Invalid reset link"),
    token: z.string().min(1, "Invalid reset link"),
  })
  .refine((data) => data.new_password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetPasswordDto = z.infer<typeof ResetPasswordSchema>;
// export type ResetPasswordDto ={
//     new_password:string;
//     uid:string;
//     token:string;
// }
