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
import Logo from "~/assets/Logo.png"

function SignUp() {
  const h = useSignUp();
  const navigate = useNavigate();
  const [formType, setFormType] = useState("individual");
  const [step, setStep] = useState("selection"); // New state for the stepper

  const isIndividual = formType === "individual";
  const schema = isIndividual ? individualSchema : businessSchema;

  type FormData = z.infer<typeof schema>; // infer types from schema

  const { register, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    const dto: signUpDTO = {
      name: isIndividual ? data.fullName : data.businessName,
      email: isIndividual ? data.email : data.businessEmail,
      password: data.confirmPassword,
      is_business_account: !isIndividual,
      website: isIndividual ? undefined : data.businessWebsite,
    };

    const { data: result, error } = await h.signUp(dto);

    if (error) {
      console.error("Sign up failed:", error);
      // show snackbar, alert, etc.
    } else {
      enqueueSnackbar({
        variant: "success",
        message: result?.message,
      });
      navigate(`${PATHS.SIGNIN.url}`);
    }
  };
  const handleSelect = (type: React.SetStateAction<string>) => {
    setFormType(type);
    setStep("form");
  };

  return (
    <div className="min-h-screen flex justify-between bg-gray-100">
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
      <div className="flex flex-col items-center justify-center w-full lg:w-3/5 overflow-y-scroll no-scroll lg:overflow-hidden">
       <img src={Logo} alt="" className="block lg:hidden mx-auto pt-8"/>
         <h1 className="mt-8 lg:hidden text-3xl madimi-one-regular text-center text-gray-800 mb-8">
               Create your account
          </h1>
        <div className="w-full max-w-[506px] flex flex-col justify-center">
          {step === "selection" && (
            <div className="flex justify-around flex-col items-center mb-8 shadow-lg rounded-lg p-8">
              <h1 className="hidden lg:block text-3xl madimi-one-regular text-center text-gray-800 mb-8">
                Create your account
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
                className="space-y-4 shadow-md rounded-lg p-10"
              >
                {isIndividual ? (
                  <>
                    <span className="flex items-center gap-x-2 md:gap-x-12">
                      <Icon
                        onClick={() => setStep("selection")}
                        icon="material-symbols:arrow-back-rounded"
                        width="24"
                        height="24"
                        style={{ color: "#000" }}
                      />
                      <p className="block md:hidden">Back to Selection</p>
                      <h1 className=" hidden md:block text-3xl font-normal text-center madimi-one-regular text-gray-800">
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
                        style={{ color: "#000" }}
                      />
                      <p className="block md:hidden">Back to Selection</p>
                      <h1 className="hidden md:block  lg:hiddentext-3xl font-normal text-center madimi-one-regular text-gray-800">
                        Create Business Account
                      </h1>
                    </span>
                    <FormInput
                      name="businessName"
                      label=" Name"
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
                      rules={{ required: "Full Name is required" }}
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
                  className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-green-800 transition-colors mt-6 flex items-center gap-x-2 justify-center"
                >
                  Continue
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
              </form>

              {/* <div className="text-center mt-4">
                <button
                  
                  className="text-[#03614C] font-semibold text-sm"
                >
                  Back to selection
                </button>
              </div> */}
            </>
          )}

          {step === "selection" && (
            <div className="text-center mt-6 text-base">
              <span className="text-gray-600">Have an account!</span>
              <Link to={PATHS.SIGNIN.url} className="font-semibold ml-1">
                Sign In here
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SignUp;
