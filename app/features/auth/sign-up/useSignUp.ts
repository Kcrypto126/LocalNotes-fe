import { useState } from "react";
import signUpService from "~/http/auth-api/auth.service";
import { type signUpDTO } from "~/http/auth-api/types";

export function useSignUp() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const signUp = async (dto: signUpDTO) => {
    setLoading(true);
    const { data, error } = await signUpService.SignUp(dto);

    if (error) {
      setSuccess(false);
      setLoading(false);
      return { error };
    }

    setSuccess(true);
    setLoading(false);
    return { data };
  };

  return { signUp, loading, success };
}
