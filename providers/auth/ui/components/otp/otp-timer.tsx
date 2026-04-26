"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface OtpTimerProps {
  initialSeconds?: number;
  onResend: () => void;
  isResending?: boolean;
  resendText?: string;
  className?: string;
}

export function OtpTimer({
  initialSeconds = 60,
  onResend,
  isResending = false,
  resendText = "اعادة ارسال الكود",
  className,
}: OtpTimerProps) {
  const [seconds, setSeconds] = React.useState(initialSeconds);
  const [canResend, setCanResend] = React.useState(false);

  React.useEffect(() => {
    if (seconds <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const handleResend = () => {
    if (!canResend || isResending) return;
    
    onResend();
    setSeconds(initialSeconds);
    setCanResend(false);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  return (
    <div className={cn("flex items-center justify-between gap-4", className)} dir="ltr">
      {/* Timer display - always LTR for numbers */}
      <span 
        className="text-sm text-muted-foreground tabular-nums"
      >
        {formatTime(seconds)}
      </span>

      {/* Resend button */}
      <button
        type="button"
        onClick={handleResend}
        disabled={!canResend || isResending}
        className={cn(
          "text-sm font-medium transition-colors",
          canResend && !isResending
            ? "text-primary hover:text-primary/80 cursor-pointer"
            : "text-muted-foreground cursor-not-allowed"
        )}
      >
        {isResending ? "..." : resendText}
      </button>
    </div>
  );
}
