"use client";

import { useAuth } from "../components/auth-provider";
import { AuthModal } from "./auth-modal";


interface Props {
  locale: string;
  translations: any;
  countries: any[];
  countryCodes: any[];
  cities: any[];
  
}

export default function AuthContainer(props: Props) {
  const auth = useAuth();

  return (
    <AuthModal
      locale={props.locale}
      translations={props.translations}
      countries={props.countries}
      countryCodes={props.countryCodes}
      cities={props.cities}
      isOpen={auth.isOpen}
      step={auth.step}
      onClose={auth.close}
    />
  );
}