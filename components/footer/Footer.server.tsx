import { fetchSiteSettings } from "@/lib/api/server/site-settings";
import { getCategories } from "@/lib/api/server/categories";
import getTranslation from "@/lib/translation";
import { FooterLogoBlock } from "./FooterLogoBlock";
import { FooterCategories } from "./FooterCategories";
import { FooterContact } from "./FooterContact";
import { FooterSocials } from "./FooterSocials";
import { FooterPolicies } from "./FooterPolicies";

interface FooterProps {
  locale: string;
}

export default async function Footer({ locale }: FooterProps) {
  const [siteSettings, categories, translations] = await Promise.all([
    fetchSiteSettings(locale),
    getCategories(locale),
    getTranslation(locale),
  ]);

  const t = translations.footer;
  const isRTL = locale === "ar";

  return (
    <footer 
      className="bg-[#430801] text-white pt-16 pb-8" 
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="container mx-auto px-6 md:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col gap-6">
            <FooterLogoBlock 
              logo={siteSettings?.logo || null} 
              description={siteSettings?.description || null}
              translations={t}
            />
            <FooterSocials 
              twitter={siteSettings?.twitter_link || null}
              instagram={siteSettings?.instagram_link || null}
              facebook={siteSettings?.facebook_link || null}
            />
          </div>

          {/* Column 2: Categories */}
          <FooterCategories 
            categories={categories} 
            translations={t} 
            locale={locale} 
          />

          {/* Column 3: Policies */}
          <FooterPolicies 
            translations={translations.policies}
            locale={locale}
          />

          {/* Column 4: Contact Info */}
          <FooterContact 
            address={siteSettings?.address || null}
            phone={siteSettings?.phone || null}
            email={siteSettings?.email || null}
            translations={t}
          />

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-primary-foreground/60">
            {t.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
