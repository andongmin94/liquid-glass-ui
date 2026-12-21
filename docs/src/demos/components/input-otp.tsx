"use client";

import * as React from "react";
import * as InputOTP from "@liquid-glass/registry/components/input-otp";

export default function InputOTPDemo() {
  const [digits, setDigits] = React.useState("");
  return (
    <div className="grid gap-2">
      <InputOTP.InputOTP
        aria-label="Verification code"
        maxLength={6}
        value={digits}
        onChange={setDigits}
        inputMode="numeric"
        pattern="^[0-9]*$"
      >
        <InputOTP.InputOTPGroup>
          {[0, 1, 2].map((index) => (
            <InputOTP.InputOTPSlot key={index} index={index} />
          ))}
        </InputOTP.InputOTPGroup>
        <InputOTP.InputOTPSeparator />
        <InputOTP.InputOTPGroup>
          {[3, 4, 5].map((index) => (
            <InputOTP.InputOTPSlot key={index} index={index} />
          ))}
        </InputOTP.InputOTPGroup>
      </InputOTP.InputOTP>
      <output className="text-sm">
        {digits.length === 6 ? "Code ready" : "Enter your six-digit code"}
      </output>
    </div>
  );
}
