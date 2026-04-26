import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/header";
import { Directions, Languages } from "@/constants/enums";
import getTranslation from "@/lib/translation";
import { AuthProvider } from "./../../providers/auth/ui/components/auth-provider";
import AuthContainer from "@/providers/auth/ui/views/AuthContainer";

export async function generateStaticParams() {
  return [{ locale: Languages.ARABIC }, { locale: Languages.ENGLISH }];
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  interactiveWidget: "resizes-content",
};

// export const metadata: Metadata = {
//   title: {
//     default: "أبو بتال للذبائح | Abu Batal Livestock",
//     template: "%s | أبو بتال للذبائح",
//   },
//   description:
//     "أبو بتال للذبائح - أفضل خدمات الذبائح والأغنام واللحوم الطازجة بجودة عالية وثقة.",
//   keywords: [
//     "أبو بتال",
//     "Abu Batal",
//     "livestock",
//     "meat",
//     "slaughter",
//     "ذبائح",
//     "لحوم طازجة",
//   ],
//   authors: [{ name: "Abu Batal Livestock" }],
//   icons: {
//     icon: "/fav.svg",
//     shortcut: "/fav.svg",
//     apple: "/fav.svg",
//   },
//   openGraph: {
//     title: "أبو بتال للذبائح",
//     description:
//       "خدمات ذبائح ولحوم طازجة بجودة عالية من أبو بتال للذبائح",
//     url: "https://abubatal.com",
//     siteName: "أبو بتال للذبائح",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "أبو بتال للذبائح",
//     description:
//       "أفضل خدمات الذبائح واللحوم الطازجة",
//   },
// };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await params).locale;
  const translations = await getTranslation(locale);

  return {
title: {
  template: `%s | ${translations?.metadata?.title || "Default Title"}`,
  default: translations?.metadata?.title || "Default Title",
},
description: translations?.metadata?.description || "Default description",
    // description: translations.metadata.description,
    keywords: [
      "أبو بتال",
      "Abu Batal",
      "livestock",
      "meat",
      "slaughter",
      "ذبائح",
      "لحوم طازجة",
    ],
    authors: [{ name: "Abu Batal Livestock" }],
    icons: {
      icon: "/fav.svg",
      shortcut: "/fav.svg",
      apple: "/fav.svg",
    },
    openGraph: {
      title: translations.metadata.title,
      description: translations.metadata.description,
      url: `http://localhost:3000/${locale}`,
      siteName: translations.metadata.title,
      locale: locale === Languages.ARABIC ? "ar_SA" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: translations.metadata.title,
      description: translations.metadata.description,
    },
    alternates: {
      canonical: `http://localhost:3000/${locale}`,
      languages: {
        ar: "http://localhost:3000/ar",
        en: "http://localhost:3000/en",
      },
    },
  };
}
export default async function RootLayout({
  params,
  children,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const locale = (await params).locale;
  const isArabic = locale === Languages.ARABIC;
  const [translations] = await Promise.all([getTranslation(locale)]);
  const countryCodes = ["SA"];
  const countries = ["Saudi Arabia"];
  const cities = ["Riyadh"];

  return (
    <html
      lang={locale}
      dir={isArabic ? Directions.RTL : Directions.LTR}
      suppressHydrationWarning
      style={
        {
          "--font-family-main": '"IBM Plex Sans Arabic", sans-serif',
        } as React.CSSProperties
      }
    >
      <body className="antialiased min-h-screen flex flex-col">
        <AuthProvider>
          <Header
            locale={locale}
            translations={translations}
            countryCodes={countryCodes}
            countries={countries}
            cities={cities}
          />

          <main className="flex-1">{children}</main>
           <AuthContainer
    locale={locale}
    translations={translations}
    countryCodes={countryCodes}
    countries={countries}
    cities={cities}
  />
        </AuthProvider>
      </body>
    </html>
  );
}
