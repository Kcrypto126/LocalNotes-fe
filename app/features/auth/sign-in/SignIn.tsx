import React, { useState } from "react";
import FormInput from "~/Components/form/formInput/FormInput";
import { useForm } from "react-hook-form";
import Signin from "~/assets/images/sign-in.jpg";
import { Icon } from "@iconify/react";
import { individualSchema, businessSchema } from "./schema";
import { type z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignIn, useSignInWithGoogle } from "./useSignIn";
import { type signInDTO } from "~/http/auth-api/types";
import { Link, useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import Logo from "~/assets/Logo.png";
import { Environment } from "~/utils/config/environment.config";

/** Only mount when Google client ID is set so useGoogleLogin does not run without a provider. */
function GoogleSignInButton() {
  const { googleLogin } = useSignInWithGoogle();
  return (
    <div className="flex items-center gap-x-1 cursor-pointer" onClick={() => googleLogin()} role="button" tabIndex={0}>
      <Icon icon="flat-color-icons:google" width="24" height="24" />
      <p>Google</p>
    </div>
  );
}

function SignIn() {
  const navigate = useNavigate();
  const h = useSignIn();
  const hasGoogleClientId = Boolean(Environment.GOOGLE_CLIENT_ID?.trim());
  const [formType, setFormType] = useState("individual");
  const [step, setStep] = useState("selection"); // New state for the stepper

  const isIndividual = formType === "individual";
  const schema = isIndividual ? individualSchema : businessSchema;

  type FormData = z.infer<typeof schema>; // infer types from schema

  const { register, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    const dto: signInDTO = {
      email: isIndividual ? data.email : data.businessEmail,
      password: data.password,
    };
    h.signIn(dto);
  };
  const handleSelect = (type: React.SetStateAction<string>) => {
    setFormType(type);
    setStep("form");
  };
  return (
      <div className="min-h-screen flex justify-between bg-gray-100">
      <div className="relative hidden lg:block w-full lg:w-[45%] max-w-[800px] p-10 text-white rounded-r-[60px] overflow-clip">
        <div className="absolute z-[1] top-0 left-0 w-full h-full bg-linear-to-b from-black/20 from-0% via-[#E76E04]/20 via-60% to-[#E76E04]/80 to-80% rounded-r-[60px]"></div>
        <img
          src={Signin}
          alt=""
          className="absolute inset-0 z-0 w-full h-screen  object-fill aspect-[calc(4*2+4)/calc(14)]"
        />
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
      <div className="flex flex-col items-center justify-center w-full lg:w-3/5 overflow-hidden">
         <img src={Logo} alt="" className="block lg:hidden mx-auto"/>
         <h1 className="my-8 lg:hidden text-3xl madimi-one-regular text-center text-gray-800 mb-8">
                Sign In
          </h1>
        <div className="w-full  max-w-[506px] flex flex-col justify-center">
          {step === "selection" && (
            <div className="flex justify-around flex-col w-11/12 mx-auto items-center mb-8 shadow-sm md:shadow-lg rounded-lg p-8">
              <h1 className="hidden lg:block text-3xl madimi-one-regular text-center text-gray-800 mb-8">
                Sign In
              </h1>
              <button
                className={`p-4 flex items-center gap-x-4 w-11/12 lg:w-[65%] mx-auto transition-colors bg-gray-100 hover:bg-gray-200 border-b-1 border-gray-200`}
                onClick={() => handleSelect("individual")}
              >
                <Icon icon="fluent:person-12-regular" width="28" height="28" />
                <span className="text-center font-medium">
                  As an Individual
                </span>
              </button>
              <button
                className={`p-4 rounded-xl flex items-center gap-x-4 w-11/12 lg:w-[65%] mx-auto transition-colors bg-gray-100 hover:bg-gray-200`}
                onClick={() => handleSelect("business")}
              >
                <Icon icon="famicons:business-outline" width="28" height="28" />
                <span className="text-center font-medium">As a Business</span>
              </button>
            </div>
          )}

          {step === "form" && (
            <>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 shadow-sm lg:shadow-md rounded-lg p-10"
              >
                {isIndividual ? (
                  <>
                    <span className="flex items-center gap-x-4 lg:gap-x-32">
                      <Icon
                        onClick={() => setStep("selection")}
                        icon="material-symbols:arrow-back-rounded"
                        width="24"
                        height="24"
                        style={{ color: "#000" }}
                      />
                      <p className="block md:hidden">Back to Selection</p>
                      <h1 className="hidden md:block text-3xl font-normal text-center madimi-one-regular text-gray-800">
                        Sign In
                      </h1>
                    </span>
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
                      label="Password"
                      type="password"
                      register={register}
                      subLabel="Forgot Password"
                      formState={formState}
                      rules={{ required: "Password is required" }}
                      placeholder="Enter your password"
                    />
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-x-4 lg:gap-x-32">
                      <Icon
                        onClick={() => setStep("selection")}
                        icon="material-symbols:arrow-back-rounded"
                        width="24"
                        height="24"
                        style={{ color: "#000" }}
                      />
                      <p className="block md:hidden">Back to Selection</p>
                      <h1 className="hidden md:block text-3xl font-normal text-center madimi-one-regular text-gray-800">
                        Sign In
                      </h1>
                    </span>
                    <FormInput
                      name="businessEmail"
                      label="Work Email"
                      type="email"
                      register={register}
                      formState={formState}
                      rules={{ required: "Full Name is required" }}
                      placeholder="you@yourbusiness.com"
                    />
                      
                    <FormInput
                      name="password"
                      label="Password"
                      type="password"
                      register={register}
                      formState={formState}
                       subLabel="Forgot Password"
                      rules={{ required: "Password is required" }}
                      placeholder="Enter your password"
                    />
                  </>
                )}

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 flex items-center justify-center rounded-md font-semibold hover:bg-green-800 transition-colors mt-6"
                >
                  Sign In
                  {h.loading === true ? (
                    <Icon
                      icon="eos-icons:three-dots-loading"
                      width="48"
                      height="32"
                      style={{ color: "#fff" }}
                    />
                  ) : (
                    <></>
                  )}
                </button>
                <div className="flex items-center gap-x-2">
                  <div className="border border-gray-200 w-full"></div>
                  <span className="text-nowrap text-xs text-gray-400 font-medium">
                    OR LOGIN WITH
                  </span>
                  <div className="border border-gray-200 w-full"></div>
                </div>
                <div className="flex items-center gap-x-24 w-11/12 lg:w-3/5 mx-auto h-fit">
                  {hasGoogleClientId ? (
                    <GoogleSignInButton />
                  ) : (
                    <div className="flex items-center gap-x-1 text-gray-400" title="Configure VITE_GOOGLE_CLIENT_ID in .env">
                      <Icon icon="flat-color-icons:google" width="24" height="24" />
                      <p>Google (not configured)</p>
                    </div>
                  )}
                  <div className="flex items-center gap-x-1">
                    <Icon icon="logos:apple" width="24" height="24" />
                    <p>Apple</p>
                  </div>
                </div>
              </form>
            </>
          )}

          {step === "selection" && (
            <div className="flex flex-col gap-3">
              <div className="text-center mt-6 text-base">
                <span className="text-gray-600">Don't Have an account!</span>
                <Link to={PATHS.SIGNUP.url} className="font-semibold ml-1">
                  Create an Account
                </Link>
              </div>
              {/* <div className="text-center text-base">
                <Link to={PATHS.FORGOTPASSWORD.url} className="font-semibold ml-1">
                  Forgot Password?
                </Link>
              </div> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SignIn;
