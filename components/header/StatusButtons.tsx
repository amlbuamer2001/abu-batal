"use client";

import Link from "next/link";
import ProfileIcon from "@/assets/icons/profile-icon";
import CartIcon from "@/assets/icons/cart-icon";
import WishlistIcon from "@/assets/icons/wishlist-icon";
import { motion, Variants } from "framer-motion";

interface StatusButtonsProps {
  isLoggedIn?: boolean;

  profileText?: string;
  wishlistText?: string;
  cartText?: string;

  profileHref?: string;
  wishlistHref?: string;
  cartHref?: string;

  wishlistCount?: number;
  cartCount?: number;

  onRequireAuth?: () => void;
}

const StatusButtons = ({
  isLoggedIn = false,

  profileText = "My Account",
  wishlistText = "Wishlist",
  cartText = "Cart",

  profileHref = "/profile",
  wishlistHref = "/wishlist",
  cartHref = "/cart",

  wishlistCount = 0,
  cartCount = 0,

  onRequireAuth,
}: StatusButtonsProps) => {
  const itemVariants: Variants = {
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 },
    },
    tap: { scale: 0.95 },
  };

  const iconVariants: Variants = {
    hover: {
      y: -2,
      transition: { type: "spring", stiffness: 400, damping: 10 },
    },
  };

  return (
    <div className="flex items-center gap-[24px]">
      {/* Profile */}
      {isLoggedIn ? (
        <Link href={profileHref} className="flex flex-col items-center gap-1 group">
          <motion.div variants={itemVariants} whileHover="hover" whileTap="tap">
            <motion.div variants={iconVariants}>
              <ProfileIcon />
            </motion.div>
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              {profileText}
            </span>
          </motion.div>
        </Link>
      ) : (
        <button
          onClick={onRequireAuth}
          className="flex flex-col items-center gap-1 group"
        >
          <motion.div variants={itemVariants} whileHover="hover" whileTap="tap">
            <motion.div variants={iconVariants}>
              <ProfileIcon />
            </motion.div>
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              {profileText}
            </span>
          </motion.div>
        </button>
      )}

      {/* Wishlist */}
      <Link
        href={wishlistHref}
        className="flex flex-col items-center gap-1 relative group"
        onClick={(e) => {
          if (!isLoggedIn) {
            e.preventDefault();
            onRequireAuth?.();
          }
        }}
      >
        <motion.div variants={itemVariants} whileHover="hover" whileTap="tap">
          <div className="relative">
            <motion.div variants={iconVariants}>
              <WishlistIcon />
            </motion.div>

            {wishlistCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -end-2 w-5 h-5 rounded-full bg-destructive text-primary-foreground text-xs flex items-center justify-center font-bold shadow-sm"
              >
                {wishlistCount}
              </motion.span>
            )}
          </div>

          <span className="text-sm text-foreground group-hover:text-primary transition-colors">
            {wishlistText}
          </span>
        </motion.div>
      </Link>

      {/* Cart */}
      <button
        onClick={() => {
          if (!isLoggedIn) {
            onRequireAuth?.();
          } else {
            window.location.href = cartHref;
          }
        }}
        className="flex flex-col items-center gap-1 relative group"
      >
        <motion.div variants={itemVariants} whileHover="hover" whileTap="tap">
          <div className="relative">
            <motion.div variants={iconVariants}>
              <CartIcon />
            </motion.div>

            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -end-2 w-5 h-5 rounded-full bg-destructive text-primary-foreground text-xs flex items-center justify-center font-bold shadow-sm"
              >
                {cartCount}
              </motion.span>
            )}
          </div>

          <span className="text-sm text-foreground group-hover:text-primary transition-colors">
            {cartText}
          </span>
        </motion.div>
      </button>
    </div>
  );
};

export default StatusButtons;