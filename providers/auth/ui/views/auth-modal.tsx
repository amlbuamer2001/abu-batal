"use client";

import * as React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

import { PhoneStep } from "../components/steps/phone-step";
import { OtpStep } from "../components/steps/otp-step";
import { RegisterStep } from "../components/steps/register-step";

import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { toast } from "sonner";
import { useAuth } from "../components/auth-provider";


export function AuthModal({
  locale,
  translations,
  countries,
  countryCodes,
  cities,
}: any) {
  const isMobile = useIsMobile();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const { isOpen, close, step, setStep, setPhone, phone, phoneCode } = useAuth();

  useLockBodyScroll(isMobile && isOpen);

  // =========================
  // HANDLERS (from provider)
  // =========================

  const handlePhoneSubmit = (phoneVal: string, code: string) => {
    setPhone(phoneVal, code);
    setStep("otp");
  };

  const handleOtpSubmit = (code: string) => {
    // لو عندك verify API حطيه هنا
    setStep("register");
  };

  const handleRegisterSubmit = (data: any) => {
    console.log("FINAL DATA:", {
      phone,
      phoneCode,
      ...data,
    });

    toast.success("Account created successfully 🎉");
    close();
  };

  const handleResendOtp = () => {
    toast.info("OTP resent 📩");
  };

  const handleEditPhone = () => {
    setStep("phone");
  };

  // =========================
  // CONTENT
  // =========================

  const renderContent = () => (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        {step === "phone" && (
          <PhoneStep
            onSubmit={handlePhoneSubmit}
            isLoading={false}
            errorMessage={undefined}
            translations={translations.phone}
            countries={countryCodes}
          />
        )}

        {/* {step === "otp" && (
          <OtpStep
            phone={phone}
            phoneCode={phoneCode}
            onSubmit={handleOtpSubmit}
            onResend={handleResendOtp}
            onEditPhone={handleEditPhone}
            isLoading={false}
            isResending={false}
            error={undefined}
            translations={translations.otp}
          />
        )}

        {step === "register" && (
          <RegisterStep
            phone={phone}
            phoneCode={phoneCode}
            onSubmit={handleRegisterSubmit}
            onCancel={close}
            isLoading={false}
            translations={translations.register}
            countries={countries}
            cities={cities}
            locale={locale}
          />
        )} */}
      </motion.div>
    </AnimatePresence>
  );

  // =========================
  // MOBILE
  // =========================

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={(o) => !o && close()}>
        <DrawerContent dir={dir} className="max-h-[85dvh] p-0">
          <DrawerHeader className="sr-only">
            <DrawerTitle>auth</DrawerTitle>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto px-2 pt-6 pb-6">
            {renderContent()}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  // =========================
  // DESKTOP
  // =========================

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && close()}>
      <DialogContent
        className={cn("w-full max-w-[672px] p-0 overflow-hidden rounded-[20px]")}
        dir={dir}
      >
        <VisuallyHidden>
          <DialogHeader>
            <DialogTitle>auth</DialogTitle>
          </DialogHeader>
        </VisuallyHidden>

        <div className="h-[500px]">{renderContent()}</div>
      </DialogContent>
    </Dialog>
  );
}