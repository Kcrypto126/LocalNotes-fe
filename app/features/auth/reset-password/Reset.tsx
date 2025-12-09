import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "~/Components/form/formInput/FormInput";
import { ResetPasswordSchema,type  ResetPasswordDto } from "./schema"
import { useResetPassword } from "./useReset";

export default function ResetPasswordPage() {
  const { resetPassword, loading, error, success } = useResetPassword();

  const {
    register,
    handleSubmit,
    setValue,
    formState,
  } = useForm<ResetPasswordDto>({
    resolver: zodResolver(ResetPasswordSchema)
  });

  // Extract UID + token
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const uid = params.get("uid") || "";
    const token = params.get("token") || "";

    setValue("uid", uid);
    setValue("token", token);
  }, []);

  const onSubmit = (data: ResetPasswordDto) => {
    resetPassword(data);
  };

  if (success) {
    return <div className="text-center p-8">Password reset successfully! Login now.</div>;
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-semibold">Reset Password</h1>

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
          {loading ? "Changing Password..." : "Change Password"}
        </button>
      </form>
    </div>
  );
}
