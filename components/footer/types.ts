import { Category } from "@/lib/api/types";
import { HeroSettings } from "@/modules/home/ui/components/hero/types";

export interface FooterProps {
  siteSettings: HeroSettings | null;
  categories: Category[];
  translations: any;
  locale: string;
}

export interface FooterLogoBlockProps {
  logo: string | null;
  description: string | null;
  translations: any;
}

export interface FooterCategoriesProps {
  categories: Category[];
  translations: any;
  locale: string;
}

export interface FooterContactProps {
  address: string | null;
  phone: string | null;
  email: string | null;
  translations: any;
}

export interface FooterSocialsProps {
  twitter: string | null;
  instagram: string | null;
  facebook: string | null;
}
