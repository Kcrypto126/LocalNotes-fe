import React, { useState } from "react";
import FormInput from "~/Components/form/formInput/FormInput";
import { useForm } from "react-hook-form";
import Create from "~/assets/images/Create.jpg";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import { useForgotPassword } from "./ùseForgotPassword";

function Forgot() {
  const [forgotPasswordStep, setForgotPasswordStep] = useState<"form" | "email-sent">("form");
  const { forgotPassword, loading } = useForgotPassword();

  const { register, handleSubmit, formState } = useForm({
    defaultValues: { email: "" }
  });

  const handleForgotPasswordSubmit = async (data: any) => {
    try {
      const result = await forgotPassword({ email: data.email });
      
      if (!result.error) {
        setForgotPasswordStep("email-sent");
      }
    } catch (error) {
      console.error("Unexpected error:", error);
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

      {/* Right Side: Forgot Password Form */}
      <div className="flex items-center justify-center w-full lg:w-3/5 overflow-hidden">
        <div className="w-full max-w-[506px] flex flex-col justify-center px-4">
          
          {/* Forgot Password Form Step */}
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

          {/* Check Your Email Step */}
          {forgotPasswordStep === "email-sent" && (
            <div className="shadow-lg rounded-lg p-10 bg-white text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon icon="mdi:email-outline" width="48" height="48" className="text-primary" />
              </div>
              
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Check your email</h1>
              <p className="text-gray-500 mb-8">
                We've sent password reset instructions to your email address.
              </p>

              <Link
                to={PATHS.SIGNIN.url}
                className="w-full inline-block bg-primary text-white py-3 rounded-md font-semibold hover:bg-green-800 transition-colors mb-6"
              >
                Sign In
              </Link>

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