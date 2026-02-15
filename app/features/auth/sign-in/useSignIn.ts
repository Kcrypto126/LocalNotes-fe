
import { enqueueSnackbar } from "notistack";
import { useState } from "react";
import signUpService from "~/http/auth-api/auth.service";
import type{  signInDAO, signInDTO } from "~/http/auth-api/types";
import SessionManager, { SessionManagerKeys } from "~/utils/config/SessionManager";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";
import { googleLogout, useGoogleLogin, GoogleLogin } from '@react-oauth/google';

function useSignIn() {
  const {user, setUser} = useUserStore()
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
const [signInData, setSignInData] = useState<signInDAO | null>(null);
  const signIn = async (dto: signInDTO) => {
    setLoading(true);
    const { data, error } = await signUpService.SignIn(dto);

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
      setSignInData(data.data);
      console.log(signInData)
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
    return {data: data?.data ?? null };
  };

  return { signIn, loading, success, signInData };
}
function useSignInWithGoogle() {
  const {user, setUser} = useUserStore()
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
const [signInData, setSignInData] = useState<signInDAO | null>(null);
  const signInWithGoogle = async (dto: {id_token:string}) => {
    setLoading(true);
    const { data, error } = await signUpService.SignInWithGoogle(dto);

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
      setSignInData(data.data);
      console.log(signInData)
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
    return {data: data?.data ?? null };
  };
  const googleLogin = useGoogleLogin({
    onSuccess: async (TokenResponse)=>{
      console.log(TokenResponse)
      
      
      // signInWithGoogle({id_token:TokenResponse.access_token})
    }
  })

  return { googleLogin, loading, success, signInData };
}

export {useSignIn, useSignInWithGoogle}
