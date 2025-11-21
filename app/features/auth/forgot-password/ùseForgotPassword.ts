import { enqueueSnackbar } from "notistack";
import { useState } from "react";
import signUpService from "~/http/auth-api/auth.service";
import type{  resetDTO} from "~/http/auth-api/types";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";


export function useForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const forgotPassword = async (dto:{email:string}) => {
    setLoading(true);
    const { data, error } = await signUpService.ForgotPassword(dto);

    if (error) {
      console.log(error.message)
      setSuccess(false);
      setLoading(false);
      enqueueSnackbar({
        variant:"error",
        message:error?.message
      })
      return { error };
    }
    if (data) {

      enqueueSnackbar({
        variant:"success",
        message:data?.message
      })
      navigate(PATHS.RESETPASSWORD.url)
    }

    setSuccess(true);
    setLoading(false);
    return {data: data?.data ?? null };
  };

  return { forgotPassword, loading, success,};
}
