import React, { useState } from "react";
import FormInput from "~/Components/form/formInput/FormInput";
import { useForm } from "react-hook-form";
import Create from "~/assets/images/Create.jpg";
import { Icon } from "@iconify/react";
import { individualSchema, businessSchema } from "./schema";
import { type z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignUp } from "./useSignUp";
import { type signUpDTO } from "~/http/auth-api/types";
import { Link, useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import { enqueueSnackbar } from "notistack";
import Logo from "~/assets/Logo.png";
import OTPInput from "~/Components/form/otp-input/OTPInput";
import authService from "~/http/auth-api/auth.service";
import { useUserStore } from "~/stores/UserStore";
import SessionManager, {
  SessionManagerKeys,
} from "~/utils/config/SessionManager";

function SignUp() {
  const h = useSignUp();
  const navigate = useNavigate();
  const { setUser } = useUserStore();
  const [formType, setFormType] = useState("individual");
  const [step, setStep] = useState<"selection" | "form" | "otp">("selection");
  const [userEmail, setUserEmail] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const [resetLoading, setResendLoading] = useState(false);

  const isIndividual = formType === "individual";
  const schema = isIndividual ? individualSchema : businessSchema;

  type FormData = z.infer<typeof schema>;

  const { register, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    const email = isIndividual ? data.email : data.businessEmail;
    setUserEmail(email);

    const dto: signUpDTO = {
      name: isIndividual ? data.fullName : data.businessName,
      email: email,
      password: data.confirmPassword,
      is_business_account: !isIndividual,
      website: isIndividual ? undefined : data.businessWebsite,
    };

    const result = await h.signUp(dto);

    // If signup successful, move to OTP step
    if (result && !result.error) {
      setStep("otp");
    }
  };

  const handleSelect = (type: React.SetStateAction<string>) => {
    setFormType(type);
    setStep("form");
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      const result = await authService.resentOtp({ email: userEmail });
      if (!result.error) {
        enqueueSnackbar({
          variant: "success",
          message: result.data?.message || "OTP resent successfully",
        });
      }
    } catch (error) {
      console.error("Resend error:", error);
      enqueueSnackbar({
        variant: "error",
        message: "Failed to resend OTP",
      });
    } finally {
      setResendLoading(false);
    }
  };

  const handleVerification = async (code: string) => {
    setIsVerifying(true);
    setVerificationError("");

    try {
      const response = await authService.VerifyRegistrationEmail({
        email: userEmail,
        otp_code: code,
      });

      if (response?.data) {
        // Set user data from verification response
        setUser(response.data.data);

        // Store access token
        SessionManager.Store({
          key: SessionManagerKeys.ACCESS_TOKEN,
          value: response.data.data.token,
        });

        enqueueSnackbar({
          variant: "success",
          message: "Email verified successfully!",
        });

        // Navigate based on account type
        if (response.data.data.account_type !== "Business") {
          navigate(PATHS.DASHBOARD.INDEX.url);
        } else {
          // Navigate to business dashboard or appropriate page
          navigate(PATHS.DASHBOARD.INDEX.url);
        }
      } else {
        setVerificationError("Invalid code. Please try again");
      }
    } catch (error: any) {
      console.error("Verification error:", error);
      setVerificationError(
        error?.response?.data?.message || "Invalid code. Please try again"
      );
    } finally {
      setIsVerifying(false);
    }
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

      {/* Right Side */}
      <div className="flex flex-col items-center justify-center w-full lg:w-3/5 overflow-y-scroll no-scroll lg:overflow-hidden">
        <img src={Logo} alt="" className="block lg:hidden mx-auto pt-8" />

        {step !== "otp" && (
          <h1 className="mt-8 lg:hidden text-3xl madimi-one-regular text-center text-gray-800 mb-8">
            Create your account
          </h1>
        )}

        <div className="w-full max-w-[506px] flex flex-col justify-center px-4">
          {/* Selection Step */}
          {step === "selection" && (
            <>
              <div className="flex justify-around flex-col items-center mb-8 shadow-lg rounded-lg p-8 bg-white">
                <h1 className="hidden lg:block text-3xl madimi-one-regular text-center text-gray-800 mb-8">
                  Create your account
                </h1>
                <button
                  className="p-4 flex items-center gap-x-4 w-11/12 lg:w-[65%] mx-auto hover:bg-gray-200 border-b-1 border-gray-200 rounded-t-xl"
                  onClick={() => handleSelect("individual")}
                >
                  <Icon
                    icon="fluent:person-12-regular"
                    width="28"
                    height="28"
                  />
                  <span className="text-center font-medium">
                    As an Individual
                  </span>
                </button>
                <button
                  className="p-4 rounded-b-xl flex items-center gap-x-4 w-11/12 lg:w-[65%] mx-auto hover:bg-gray-200"
                  onClick={() => handleSelect("business")}
                >
                  <Icon
                    icon="famicons:business-outline"
                    width="28"
                    height="28"
                  />
                  <span className="text-center font-medium">As a Business</span>
                </button>
              </div>

              <div className="text-center mt-6 text-base">
                <span className="text-gray-600">Have an account!</span>
                <Link to={PATHS.SIGNIN.url} className="font-semibold ml-1">
                  Sign In here
                </Link>
              </div>
            </>
          )}

          {/* Form Step */}
          {step === "form" && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 shadow-md rounded-lg p-10 bg-white"
            >
              {isIndividual ? (
                <>
                  <span className="flex items-center gap-x-2 md:gap-x-12">
                    <Icon
                      onClick={() => setStep("selection")}
                      icon="material-symbols:arrow-back-rounded"
                      width="24"
                      height="24"
                      className="cursor-pointer"
                      style={{ color: "#000" }}
                    />
                    <p className="block md:hidden">Back to Selection</p>
                    <h1 className="hidden md:block text-3xl font-normal text-center madimi-one-regular text-gray-800">
                      Create your Account
                    </h1>
                  </span>
                  <FormInput
                    name="fullName"
                    label="Full Name"
                    type="text"
                    register={register}
                    placeholder="Enter your full name"
                    formState={formState}
                    rules={{ required: "Full Name is required" }}
                  />
                  <FormInput
                    name="email"
                    label="Email"
                    type="email"
                    register={register}
                    formState={formState}
                    rules={{ required: "Email is required" }}
                    placeholder="Enter your email address"
                  />
                  <FormInput
                    name="password"
                    label="Create Password"
                    type="password"
                    register={register}
                    formState={formState}
                    rules={{ required: "Password is required" }}
                    placeholder="Create a strong password"
                    bottomLabel="Must be at least 8 characters, with a mix of letters and numbers"
                  />
                  <FormInput
                    name="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    register={register}
                    formState={formState}
                    rules={{ required: "Password is required" }}
                    placeholder="Re-enter your password"
                  />
                </>
              ) : (
                <>
                  <span className="flex items-center gap-x-2 md:gap-x-12">
                    <Icon
                      onClick={() => setStep("selection")}
                      icon="material-symbols:arrow-back-rounded"
                      width="24"
                      height="24"
                      className="cursor-pointer"
                      style={{ color: "#000" }}
                    />
                    <p className="block md:hidden">Back to Selection</p>
                    <h1 className="hidden md:block text-3xl font-normal text-center madimi-one-regular text-gray-800">
                      Create Business Account
                    </h1>
                  </span>
                  <FormInput
                    name="businessName"
                    label="Business Name"
                    type="text"
                    register={register}
                    formState={formState}
                    rules={{ required: "Business Name is required" }}
                    placeholder="Enter your Business Name"
                  />
                  <FormInput
                    name="businessWebsite"
                    label="Business Website"
                    type="text"
                    register={register}
                    formState={formState}
                    rules={{ required: "Business Website is required" }}
                    placeholder="www.yourbusiness.com"
                  />
                  <FormInput
                    name="businessEmail"
                    label="Work Email"
                    type="email"
                    register={register}
                    formState={formState}
                    rules={{ required: "Email is required" }}
                    placeholder="you@yourbusiness.com"
                  />
                  <FormInput
                    name="password"
                    label="Create Password"
                    type="password"
                    register={register}
                    formState={formState}
                    rules={{ required: "Password is required" }}
                    placeholder="Create a Strong password"
                    bottomLabel="Must be at least 8 characters, with a mix of letters and numbers"
                  />
                  <FormInput
                    name="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    register={register}
                    formState={formState}
                    rules={{ required: "Password is required" }}
                    placeholder="Re-enter your password"
                  />
                </>
              )}

              <button
                type="submit"
                disabled={h.loading}
                className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-green-800 transition-colors mt-6 flex items-center gap-x-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                {h.loading && (
                  <Icon
                    icon="eos-icons:three-dots-loading"
                    width="48"
                    height="32"
                    style={{ color: "#fff" }}
                  />
                )}
              </button>
            </form>
          )}

          {/* OTP Verification Step */}
          {step === "otp" && (
            <div>
              <div className="shadow-lg rounded-lg p-10 bg-white">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                  <Icon
                    icon="mdi:email-outline"
                    width="48"
                    height="48"
                    className="text-primary"
                  />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-gray-800 mb-4 madimi-one-regular">
                    Enter OTP Code
                  </h1>
                  <p className="text-gray-500 mb-8">
                    We've sent a 6-digit code to your email{" "}
                    <span className="font-bold">{userEmail}</span>.
                  </p>

                  <OTPInput
                    value=""
                    onChange={handleVerification}
                    error={!!verificationError}
                  />

                  {verificationError && (
                    <p className="text-sm text-red-600 text-center mt-4 mb-4">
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

                  <p className="text-gray-600 text-sm mt-6">
                    Didn't receive code?{" "}
                    <button
                      onClick={handleResend}
                      disabled={resetLoading}
                      className="text-primary font-medium hover:underline disabled:opacity-50"
                    >
                      {resetLoading ? (
                        <Icon
                          icon="svg-spinners:ring-resize"
                          className="inline w-5 h-5 text-orange-300"
                        />
                      ) : (
                        "Resend"
                      )}
                    </button>
                  </p>
                </div>
                <div className="text-center mt-8">
                  <span className="text-gray-600">Back to </span>
                  <button
                    onClick={() => setStep("form")}
                    className="font-bold text-gray-800 hover:text-primary"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SignUp;
