import { useNavigate } from 'react-router';
import { useState } from "react";
import signUpService from "~/http/auth-api/auth.service";
import { type signUpDTO } from "~/http/auth-api/types";
import { enqueueSnackbar } from "notistack";
import { useUserStore } from "~/stores/UserStore";
import SessionManager, {SessionManagerKeys} from "~/utils/config/SessionManager";
import { PATHS } from '~/router/path';


export function useSignUp() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const {user, setUser} = useUserStore()
  const signUp = async (dto: signUpDTO) => {
    setLoading(true);
    const { data, error } = await signUpService.SignUp(dto);

    if (error) {
      setSuccess(false);
      setLoading(false);
      enqueueSnackbar({
        variant: "error",
        message: error?.message,
      });
      return { error };
    }
        if (data) {

          setUser(data.data)
          console.log(user)
          enqueueSnackbar({
            variant:"success",
            message:data?.message
          })
          SessionManager.Store({key: SessionManagerKeys.ACCESS_TOKEN,
            value:data.data.token
          })
          if(data !== null && data.data.account_type !== "Business")
          navigate(PATHS.DASHBOARD.INDEX.url)
        }

    setSuccess(true);
    setLoading(false);
    return { data };
  };

  return { signUp, loading, success };
}
