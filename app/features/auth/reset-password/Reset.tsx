import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "~/Components/form/formInput/FormInput";
import { ResetPasswordSchema, type ResetPasswordDto } from "./schema";
import { useResetPassword } from "./useReset";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import Logo from "~/assets/Logo.png";
import { useUserStore } from "~/stores/UserStore";
import type { resetDTO } from "~/http/auth-api/types";

export default function Reset() {
  const { resetPassword, loading, error, success } = useResetPassword();
  const {code, email} =useUserStore()
  const { register, handleSubmit,  formState } =
    useForm<ResetPasswordDto>({
      resolver: zodResolver(ResetPasswordSchema),
    });


  const onSubmit = (data: ResetPasswordDto) => {
    console.log("Form submitted with data:", data);
    
    if (!email || !code) {
      console.error("Missing email or code");
      return;
    }

    const payload: resetDTO = {
      email: email,
      otp_code: code,
      new_password: data.new_password, 
    };
    
    console.log("Payload:", payload);
     resetPassword(payload);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="mb-8">
            <img src={Logo} alt="" />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="p-3 bg-green-100 rounded-full flex items-center justify-center">
              <Icon
                icon="icon-park-solid:check-one"
                width="32"
                height="32"
                style={{ color: "#31A168" }}
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Password reset
          </h2>

          <p className="text-gray-600 mb-8">
            Your password has been successfully reset, click below to login
          </p>

          <Link
            to={PATHS.SIGNIN.url}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-between h-10/12 p-10">
        
        <Link
          to={PATHS.HOME.url}
         
        >
          <img src={Logo} alt="" />
        </Link>
      <div className="max-w-md mx-auto p-6 bg-white shadow rounded-lg">
        <div className="mx-auto w-fit my-3 bg-light rounded-full p-3">
            <Icon icon="ph:key-fill" width="32" height="32"  style={{color: "#E76E04"}} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Change Password
        </h2>

        <p className="text-gray-600 mb-6">
          In order to{" "}
          <span className="font-semibold">protect your account</span>, make sure
          your password:
        </p>

        <ul className="text-sm text-gray-700 mb-6 space-y-2">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>If longer than 8 characters</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Does not match or significantly certain your username, e.g do not
              use "Username02"
            </span>
          </li>
        </ul>

        {error && <p className="text-red-500 mt-2">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <FormInput
            label="New Password"
            type="password"
            name="new_password"
            placeholder="Enter new password"
            register={register}
            formState={formState}
          />

          <FormInput
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            placeholder="Confirm new password"
            register={register}
            formState={formState}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white py-3 rounded-lg"
          >
            {loading ? (
              <div className="flex items-center gap-x-3">
                <Icon icon="eos-icons:loading" width="24" height="24" />
                Changing Password...
              </div >
            ) : (
              "Change Password"
            )}
          </button>
        </form>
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
  );
}
