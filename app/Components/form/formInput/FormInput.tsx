import { useState } from "react";
import type { FormInputProps } from "./types";
import { Icon } from "@iconify/react";
import {type  FieldValues } from "react-hook-form";
import { Link, useLocation } from 'react-router';

function FormInput<TFieldValues extends FieldValues>({
  color,
  label,
  subLabel,
  bottomLabel,
  type,
  register,
  name,
  placeholder,
  defaultValue,
  formState,
  rules,
  disabled,
  small,
  onChange:customOnChange
}: FormInputProps<TFieldValues>) {
  const [showPassword, setShowPassword] = useState(false);

  const removeEmojis = (event: React.FormEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    input.value = input.value.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|[\u2011-\u26FF])/g,
      ""
    );
  };
  const location = useLocation();
  const {pathname} = location

  return (
    <div className="mt-3 w-full">
      <div className="flex items-center justify-between w-full">
        <label className="text-sm font-normal " htmlFor={String(name)}>
        {label}
      </label>
      {subLabel &&  <Link to={pathname === "/sign-in" ? "/forgot-password" : ""}> <p className="text-blue-500 text-sm">{subLabel}</p></Link> }
      </div>
      <div className="relative">
        {type === "textarea" ? (
          <textarea
            id={String(name)}
            {...register(name, rules)}
            placeholder={placeholder}
            defaultValue={defaultValue}
            rows={5}
            disabled={disabled}
            className={`w-full rounded-[4px] border-[1px] border-[#EFEFEF] outline-none py-1 mt-2 pr-[40px] pl-5 bg-gray-100`}
          />
        ) : (
          <div className="relative">
            <input
              className={`h-10 w-full rounded-[8px] border-[1px] border-[#E5E7E8] outline-none py-1 mt-2 pr-[40px] pl-5`}
              type={type === "password" && showPassword ? "text" : type}
              placeholder={placeholder}
              defaultValue={defaultValue}
              disabled={disabled}
              {...register(name, )}
              onInput={removeEmojis}
              onChange={(e) => {
                register(name).onChange(e); // Call react-hook-form's onChange
                customOnChange?.(e); // Call custom onChange
              }}
            />
            {type === "password" && (
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2/5 cursor-pointer"
              >
                <Icon
                  icon={showPassword ? "mdi-light:eye" : "mdi-light:eye-off"}
                  width="24"
                  height="24"
                  style={{ color: "#00000" }}
                />
              </div>
            )}
          </div>
        )}
      </div>
      {bottomLabel && <p className="text-[#B8B8B8] text-xs mt-2">{bottomLabel}</p>}
      {formState.errors[name] && (
        <p className="text-red-500 text-sm font-normal">
          {formState.errors[name]?.message?.toString()}
        </p>
      )}
    </div>
  );
};

export default FormInput;
