import { useState } from "react";
import authService from "~/http/auth-api/auth.service";
import type { resetDTO } from "~/http/auth-api/types";
import {type  ResetPasswordDto } from "./schema";

export function useResetPassword() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const resetPassword = async (dto: ResetPasswordDto) => {
    setLoading(true);
    setError(null);

    try {
      const { confirmPassword, ...payload } = dto;

    const res = await authService.ResetPassword(payload);


      if (!res.data?.data.data) {
        setError(res.data?.data.message || "Failed to reset password");
        return;
      }

      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return { resetPassword, loading, error, success };
}
