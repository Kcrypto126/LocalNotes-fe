import React, { useState, useRef } from "react";
import { type OTPInputProps } from "./types";

const OTPInput = ({
  value,
  onChange,
  error,
  success,
  successComponent,
  onClick,
}: OTPInputProps) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = Array.from({ length: 6 }, () =>
    useRef<HTMLInputElement | null>(null)
  );

  const handleChange = (index: number, val: string) => {
    if (val.length > 1) val = val.slice(-1);

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (newOtp.every(digit => digit !== "")){
      onChange(newOtp.join(""));
    }

    if (val && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  return (
    <div className="flex gap-3 justify-center mb-4">
      {success ? (
        <div>{successComponent}</div>
      ) : (
        otp.map((digit, index) => (
          <input
            key={index}
            ref={inputRefs[index]}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) =>
              handleChange(index, e.target.value.replace(/\D/g, ""))
            }
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-16 h-16 text-center text-2xl font-semibold rounded-lg border-1 ${
              error
                ? "border-red-300 bg-red-50 text-red-600"
                : digit
                  ? "border-[#E76E04] text-gray-900"
                  : "border-gray-200 bg-white text-gray-900"
            } focus:outline-none focus:ring-2 ${
              error ? "focus:ring-red-500" : "focus:ring-[#E76E04]"
            } transition-colors`}
          />
        ))
      )}
    </div>
  );
};

export default OTPInput;
