import { NextRequest, NextResponse } from "next/server";

// =============================
// Config
// =============================

const locales = ["ar", "en"];
const defaultLocale = "ar";

// صفحات محمية
const protectedRoutes = [
  "/profile",
  "/cart",
  "/checkout",
  "/orders",
];

// =============================
// Helpers
// =============================

function getLocale(pathname: string) {
  const match = pathname.match(/^\/(ar|en)/);
  return match?.[1];
}

function isProtected(pathname: string) {
  const pathWithoutLocale = pathname.replace(/^\/(ar|en)/, "");

  return protectedRoutes.some(
    (route) =>
      pathWithoutLocale === route ||
      pathWithoutLocale.startsWith(route + "/")
  );
}

// =============================
// Middleware
// =============================

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // تجاهل ملفات النظام
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // =============================
  // 1. Redirect root → locale
  // =============================
  if (pathname === "/") {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}`, req.url)
    );
  }

  // =============================
  // 2. Ensure locale exists
  // =============================
  const locale = getLocale(pathname);

  if (!locale) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, req.url)
    );
  }

  // =============================
  // 3. Auth protection (simple)
  // =============================
  const token = req.cookies.get("access_token")?.value;

  if (!token && isProtected(pathname)) {
    return NextResponse.redirect(
      new URL(`/${locale}?auth=required`, req.url)
    );
  }

  // =============================
  // 4. Continue request
  // =============================
  const res = NextResponse.next();

  res.headers.set("x-locale", locale);

  return res;
}

// =============================
// Matcher
// =============================

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};