// =============================================================================
// Auth Module Types
// =============================================================================

// From /auth/countries-code API
export interface CountryCode {
  id: number;
  title: string;
  name?: string; // fallback
  code: string; // e.g., "+966"
  flag: string; // URL to flag image
}

export interface Country {
  id: number;
  title: string;
  name?: string; // fallback
  code?: string;
}

export interface City {
  id: number;
  title: string;
  name?: string; // fallback
  country_id: number;
}

export interface AuthFormData {
  phone: string;
  phoneCode: string;
  countryId?: number;
}

export type AuthStep = "phone" | "otp" | "register";

export interface AuthModalState {
  isOpen: boolean;
  step: AuthStep;
  phoneData: AuthFormData | null;
}
