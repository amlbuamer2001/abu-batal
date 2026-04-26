import { Phone, Mail, MapPin } from "lucide-react";
import VisaIcon from "@/assets/icons/visa-icon";
import MastercardIcon from "@/assets/icons/mastercard-icon";

interface FooterContactProps {
  address: string | null;
  phone: string | null;
  email: string | null;
  translations: any;
}

export function FooterContact({ address, phone, email, translations }: FooterContactProps) {
  if (!address && !phone && !email) return null;

  return (
    <div className="space-y-4">
      <h4 className="font-bold text-lg text-primary-foreground">
        {translations.contactTitle}
      </h4>
      <ul className="space-y-4">
        {phone && (
          <li className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm text-primary-foreground/80 font-medium" dir="ltr">
              {phone}
            </span>
          </li>
        )}
        
        {email && (
          <li className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm text-primary-foreground/80 font-medium break-all">
              {email}
            </span>
          </li>
        )}

        {address && (
          <li className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm text-primary-foreground/80 font-medium leading-relaxed">
              {address}
            </span>
          </li>
        )}
      </ul>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <VisaIcon />
          <MastercardIcon  />
        </div>
      </div>
    </div>
  );
}
