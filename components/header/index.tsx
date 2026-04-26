import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import SearchBar from "./SearchBar";
import AuthButton from "./AuthButton";
import StatusButtons from "./StatusButtons";
import MobileHeader from "./MobileHeader";

// =============================================================================
// Header — UI Only (Static Version)
// =============================================================================

const Header = ({
  locale,
  translations,
  countryCodes,
  countries,
  cities,
}: {
  locale: string;
  translations: any;
  countryCodes: string[];
  countries: string[];
  cities: string[];
}) => {
  const logoUrl = "/logo.png";

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur transition-colors">
        {/* Mobile Header */}
        <MobileHeader
          locale={locale}
          translations={translations}
          isLoggedIn={false}
          userName="Aml"
          searchPlaceholder="Search..."
                countryCodes={countryCodes}
                countries={countries}
                cities={cities}
        />

        {/* Desktop Header */}
        <div className="hidden lg:block mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14 xl:px-20">
          <div className="flex items-center h-[117px]">
            {/* Logo */}
            <div className="mr-14">
              <Link href="/">
                <Image
                  src={logoUrl}
                  alt="Logo"
                  width={110}
                  height={38}
                  className="object-contain"
                  priority
                />
              </Link>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex items-center ms-8 xl:ms-[56px] gap-6 xl:gap-[56px]">
              {/* Search */}
              <SearchBar variant="desktop" />

              {/* Actions */}
              <div className="flex items-center gap-8 xl:gap-[56px]">
                <div className="flex items-center gap-4 xl:gap-[24px]">
                  <LanguageSwitcher />
                  <AuthButton />
                </div>

                <StatusButtons
                  isLoggedIn
                  profileText="حسابي"
                  wishlistText="المفضلة"
                  cartText="السلة"
                  profileHref="/ar/profile"
                  wishlistHref="/ar/wishlist"
                  cartHref="/ar/cart"
                  wishlistCount={3}
                  cartCount={5}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Auth Modal (Prefilled with server data) */}
      {/* <AuthModal
        locale={locale}
        translations={translations.auth}
        countryCodes={countryCodes}
        countries={countries}
        cities={cities}
      /> */}
    </>
  );
};

export default Header;
