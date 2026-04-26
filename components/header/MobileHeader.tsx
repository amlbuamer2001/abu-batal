import Link from "next/link";
import Image from "next/image";
import SearchBar from "./SearchBar";
import { HeaderClient } from "./Header.client";

interface MobileHeaderProps {
  locale: string;

  logo?: string;

  searchPlaceholder?: string;
  countryCodes: string[];
  countries: string[];
  cities: string[];
  isLoggedIn?: boolean;
  userName?: string;
}

export default function MobileHeader({
  locale,
  logo = "/logo.png",
  searchPlaceholder,
  isLoggedIn,
  userName,
  translations,
  countryCodes,
  countries,
  cities
}: MobileHeaderProps & { translations: any }) {
  return (
    <div className="lg:hidden">
      {/* Mobile Header Top Bar */}
      <div className="px-4 py-3 bg-background">
        <div className="flex items-center gap-3">

          {/* Logo */}
          <Link href={`/${locale}`}>
            <Image
              src={logo}
              alt="Logo"
              width={60}
              height={40}
              className="object-contain"
              priority
            />
          </Link>

          {/* Search Bar (UI only) */}
          <SearchBar
            variant="mobile"
            placeholder={searchPlaceholder}
          />

          {/* Client interactions */}
          <HeaderClient
            variant="mobile-icons"
            isLoggedIn={isLoggedIn}
            userName={userName}
            locale={locale}
          />

        </div>
      </div>
    </div>
  );
}