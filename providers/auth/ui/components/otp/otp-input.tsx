"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
}

export function OtpInput({
  length = 5,
  value,
  onChange,
  disabled = false,
  autoFocus = true,
}: OtpInputProps) {
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  // Split value into individual digits
  const digits = value.split("").concat(Array(length).fill("")).slice(0, length);

  const focusInput = (index: number) => {
    if (index >= 0 && index < length) {
      inputRefs.current[index]?.focus();
    }
  };

  const handleChange = (index: number, inputValue: string) => {
    // Only accept numbers
    const digit = inputValue.replace(/\D/g, "").slice(-1);
    
    const newDigits = [...digits];
    newDigits[index] = digit;
    
    const newValue = newDigits.join("").slice(0, length);
    onChange(newValue);

    // Auto-focus next input
    if (digit && index < length - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!digits[index] && index > 0) {
        // If current is empty, go to previous
        focusInput(index - 1);
      } else {
        // Clear current
        const newDigits = [...digits];
        newDigits[index] = "";
        onChange(newDigits.join(""));
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      focusInput(index - 1);
    } else if (e.key === "ArrowRight" && index < length - 1) {
      focusInput(index + 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pastedData);
    
    // Focus the input after pasted text
    const lastIndex = Math.min(pastedData.length, length - 1);
    focusInput(lastIndex);
  };

  return (
    <div 
      className="flex items-center justify-center gap-4"
      dir="ltr" // OTP is always LTR
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => { inputRefs.current[index] = el; }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(handleKeyDown && ((e) => handleKeyDown(index, e)))}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          disabled={disabled}
          autoFocus={autoFocus && index === 0}
          className={cn(
            "w-[60px] h-[60px] text-center text-2xl font-bold",
            "border-b-2 border-muted-foreground/30 bg-transparent",
            "focus:border-[#430801] focus:outline-none transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            digit && "border-[#430801] text-[#430801]"
          )}
          aria-label={`Digit ${index + 1}`}
        />
      ))}
    </div>
  );
}
