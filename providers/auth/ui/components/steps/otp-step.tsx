"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import { OtpInput } from "../otp/otp-input";
import { OtpTimer } from "../otp/otp-timer";
import { Pencil } from "lucide-react";

const otpSchema = z.object({
  code: z.string().length(5, { message: "OTP must be 5 digits" }),
});

type OtpFormValues = z.infer<typeof otpSchema>;

interface OtpStepProps {
  phone?: string;
  phoneCode?: string;

  onSubmit: (code: string) => void;
  onResend: () => void;
  onEditPhone: () => void;

  isLoading?: boolean;
  error?: string;

  translations: {
    title: string;
    subtitle: string;
    resendText: string;
    submitButton: string;
    editText: string;
  };
}

export function OtpStep({
  phone,
  phoneCode,
  onSubmit,
  onResend,
  onEditPhone,
  isLoading,
  error,
  translations,
}: OtpStepProps) {
  const form = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
  });

  const handleChange = (val: string) => {
    form.setValue("code", val);
    if (val.length === 5) {
      onSubmit(val);
    }
  };

  return (
    <div className="flex flex-col p-[32px_24px] h-full">
      <div className="text-start mb-[16px]">
        <h2 className="text-2xl font-bold">{translations.title}</h2>
        <p className="text-sm text-muted-foreground">
          {translations.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2 mb-[24px]">
        <span className="text-base font-bold">
          {phoneCode} {phone}
        </span>

        <button type="button" onClick={onEditPhone}>
          <Pencil className="size-4 text-gray-400" />
        </button>
      </div>

      <Form {...form}>
        <form className="space-y-[24px]">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <OtpInput
                    value={field.value}
                    onChange={handleChange}
                    disabled={isLoading}
                    length={5}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <OtpTimer
            onResend={onResend}
            isResending={isLoading}
            resendText={translations.resendText}
          />
        </form>
      </Form>
    </div>
  );
}