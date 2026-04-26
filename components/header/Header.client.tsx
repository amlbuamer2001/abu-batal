"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";
import Link from "next/link";

import AuthIcon from "@/assets/icons/auth-icon";
import WishlistIcon from "@/assets/icons/wishlist-icon";
import ProfileIcon from "@/assets/icons/profile-icon";
import CartIcon from "@/assets/icons/cart-icon";
import LanguageSwitcher from "./LanguageSwitcher";

interface HeaderClientProps {
  locale: string;

  isLoggedIn?: boolean;

  userName?: string;

  wishlistCount?: number;
  cartCount?: number;
  variant: "mobile-icons" | "desktop-actions" | "mobile-menu";

  onOpenAuth?: () => void;
}

export function HeaderClient({
  locale,
  isLoggedIn = false,
  userName,
  variant,
  wishlistCount = 0,
  cartCount = 0,

  onOpenAuth,
}: HeaderClientProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="flex items-center gap-3">
      {/* Profile */}
      {isLoggedIn ? (
        <Link href={`/${locale}/profile`}>
          <ProfileIcon />
        </Link>
      ) : (
        <button onClick={onOpenAuth}>
          <ProfileIcon />
        </button>
      )}

      {/* Cart */}
      <Link href={`/${locale}/cart`} className="relative">
        <CartIcon />
        {cartCount > 0 && (
          <span className="absolute -top-2 -end-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Link>

      {/* Burger */}
      <button onClick={() => setMobileMenuOpen(true)}>
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: locale === "ar" ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: locale === "ar" ? 100 : -100 }}
            className="fixed inset-0 bg-background lg:hidden overflow-hidden h-screen w-screen z-60"
          >
            <div className="p-6 flex justify-end">
              <button onClick={closeMenu}>
                <X />
              </button>
            </div>

            <div className={`flex flex-col  gap-6 p-6`}>
              {/* Profile */}
              {isLoggedIn ? (
                <Link href={`/${locale}/profile`} onClick={closeMenu}>
                  {userName || "My Account"}
                </Link>
              ) : (
                <button
                  onClick={() => {
                    closeMenu();
                    onOpenAuth?.();
                  }}
                >
                  Login
                </button>
              )}

              {/* Wishlist */}
              <Link href={`/${locale}/wishlist`} onClick={closeMenu}>
                Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
              </Link>

              {/* Cart */}
              <Link href={`/${locale}/cart`} onClick={closeMenu}>
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>

              <LanguageSwitcher />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default HeaderClient;
