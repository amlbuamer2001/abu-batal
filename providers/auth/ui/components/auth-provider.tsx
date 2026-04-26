"use client";

import * as React from "react";

type Step = "phone" | "otp" | "register";

interface AuthState {
  isOpen: boolean;
  step: Step;
  phone: string | null;
  phoneCode: string | null;
}

interface AuthContextType extends AuthState {
  open: () => void;
  close: () => void;
  setStep: (step: Step) => void;
  setPhone: (phone: string, code: string) => void;
  reset: () => void;
}

const initialState: AuthState = {
  isOpen: false,
  step: "phone",
  phone: null,
  phoneCode: null,
};

const AuthContext = React.createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AuthState>(initialState);

  // =========================
  // Open Modal
  // =========================
  const open = React.useCallback(() => {
    setState((prev) => ({
      ...prev,
      isOpen: true,
      step: "phone",
    }));
  }, []);

  // =========================
  // Close Modal
  // =========================
  const close = React.useCallback(() => {
    setState((prev) => ({
      ...prev,
      isOpen: false,
      step: "phone",
    }));
  }, []);

  // =========================
  // Reset State
  // =========================
  const reset = React.useCallback(() => {
    setState(initialState);
  }, []);

  // =========================
  // Step Control
  // =========================
  const setStep = React.useCallback((step: Step) => {
    setState((prev) => ({
      ...prev,
      step,
    }));
  }, []);

  // =========================
  // Phone Data
  // =========================
  const setPhone = React.useCallback((phone: string, phoneCode: string) => {
    setState((prev) => ({
      ...prev,
      phone,
      phoneCode,
    }));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        open,
        close,
        setStep,
        setPhone,
        reset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}