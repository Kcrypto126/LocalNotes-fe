import React, { useState } from "react";
import FormInput from "~/Components/form/formInput/FormInput";
import { useForm } from "react-hook-form";
import Create from "~/assets/images/Create.jpg";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import { useForgotPassword } from "./ùseForgotPassword";
import OTPInput from "~/Components/form/otp-input/OTPInput";
import { useUserStore } from "~/stores/UserStore";
import authService from "~/http/auth-api/auth.service";
import { enqueueSnackbar } from "notistack";
import { useNavigate } from "react-router";

function Forgot() {
  const [forgotPasswordStep, setForgotPasswordStep] = useState<"form" | "email-sent">("form");
  const { forgotPassword, loading } = useForgotPassword();
    const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const {setEmail, setCode} = useUserStore()
  const navigate = useNavigate()
  const [resetLoading, setReasendLoading] = useState(false)

  const { register, handleSubmit, formState, watch } = useForm({
    defaultValues: { email: "" }
  });
  const userEmail = watch("email")
  
  const handleForgotPasswordSubmit = async (data: any) => {
    try {
      const result = await forgotPassword({ email: data.email });
      setEmail(userEmail)
      if (!result.error) {
        setForgotPasswordStep("email-sent");
        
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };
    const handleResend = async () => {
      setReasendLoading(true)
    try {
      const result = await authService.resentOtp({ email: userEmail });
      setEmail(userEmail)
      if (!result.error) {
        enqueueSnackbar({
        variant: "success",
        message: result.data?.message,
      });
      setReasendLoading(false)
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
    setReasendLoading(false)
  };
    const handleVerification = async (code: string) => {
    setIsVerifying(true);
    setVerificationError("");
    const response = await authService.VerifyEmail({
      email:userEmail,
      otp_code:code
    })
    if (response?.data){
      setIsVerifying(false)
      setCode(code)
      navigate(PATHS.RESETPASSWORD.url)
    } else {
      setVerificationError("Invalid code. Please try again");
    }
    setIsVerifying(false);
  };
  return (
    <div className="min-h-screen flex justify-between bg-gray-100">
      {/* Left Side: Hero Image */}
      <div className="relative hidden lg:block w-full lg:w-[45%] max-w-[800px] p-10 text-white rounded-r-[60px] overflow-clip">
        <div className="absolute z-[1] top-0 left-0 w-full h-full bg-linear-to-b from-black/30 from-0% via-black/50 via-60% to-black to-90% rounded-r-[60px]"></div>
        <img src={Create} alt="" className="absolute inset-0 z-0 aspect-9/16" />
        <div className="relative z-10 flex flex-col justify-between h-full">
          <Link to={PATHS.HOME.url}>
            <div className="flex items-center space-x-2 text-white cursor-pointer">
              <span className="font-bold text-lg madimi-one-regular">
                LocalNotes
              </span>
            </div>
          </Link>
          <div className="mt-auto">
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Not just a list. A lifestyle.
            </h2>
            <p className="text-lg">
              Curate lists that reflect what you truly love.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center w-full lg:w-3/5 overflow-hidden">
        <div className="w-full max-w-[506px] flex flex-col justify-center px-4">

          {forgotPasswordStep === "form" && (
            <div className="shadow-lg rounded-lg p-10 bg-white">
              <h1 className="text-4xl font-bold text-gray-800 mb-2 madimi-one-regular">Forgot Password?</h1>
              <p className="text-gray-500 mb-14">No worries, we'll send you reset instructions.</p>

              <form onSubmit={handleSubmit(handleForgotPasswordSubmit)} className="space-y-12">
                <FormInput
                  name="email"
                  label="Email"
                  type="email"
                  register={register}
                  formState={formState}
                  placeholder="Enter your email address"
                  rules={{ required: "Email is required" }}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-green-800 transition-colors flex items-center gap-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Reset Password
                  {loading && (
                    <Icon
                      icon="eos-icons:three-dots-loading"
                      width="48"
                      height="32"
                      style={{ color: "#fff" }}
                    />
                  )}
                </button>
              </form>

              <div className="text-center mt-6">
                <span className="text-gray-600">Back to </span>
                <Link
                  to={PATHS.SIGNIN.url}
                  className="font-bold text-gray-800 hover:text-primary"
                >
                  Sign In
                </Link>
              </div>
            </div>
          )}

          {forgotPasswordStep === "email-sent" && (
            <div>
              <div className="shadow-lg rounded-lg p-10 bg-white">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                <Icon icon="mdi:email-outline" width="48" height="48" className="text-primary" />
              </div>
              <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Enter OTP COde</h1>
              <p className="text-gray-500 mb-8">
                We've sent a 6-digit code to your email <span className="font-bold">{userEmail}</span>.
              </p>
              <OTPInput
                value=""
                onChange={handleVerification}
                error={!!verificationError}
              />

              {verificationError && (
                <p className="text-sm text-red-600 text-center mb-4">
                  {verificationError}
                </p>
              )}

              <button
                disabled={isVerifying}
                className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4 flex items-center justify-center"
              >
                {isVerifying ? (
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Verify Email"
                )}
              </button>

              <p className="text-gray-600 text-sm">
                Didn't receive code?{" "}
                <button
                  onClick={handleResend}
                  className="text-primary font-medium"
                >
                  {resetLoading ? <Icon icon="svg-spinners:ring-resize" className="w-5 h-5 text-orange-300" /> : "Resend"}
                </button>
              </p>
            </div>
            </div>
              <div className="text-center">
                <span className="text-gray-600">Back to </span>
                <Link
                  to={PATHS.SIGNIN.url}
                  className="font-bold text-gray-800 hover:text-primary"
                >
                  Sign In
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Forgot;