"use client";

import Link from "next/link";
import AuthIcon from "@/assets/icons/auth-icon";
import { motion, Variants } from "framer-motion";
import { useAuth } from "@/providers/auth/ui/components/auth-provider";

interface AuthButtonProps {
  isLoggedIn?: boolean;
  userName?: string;
  loginText?: string;
  profileHref?: string;
}

export function AuthButton({
  isLoggedIn = false,
  userName = "User",
  loginText = "Login",
  profileHref = "/profile",
}: AuthButtonProps) {
  const { open } = useAuth(); // 👈 هنا التحكم في المودال

  const buttonVariants: Variants = {
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 },
    },
    tap: { scale: 0.95 },
  };

  const iconVariants: Variants = {
    hover: {
      rotate: [0, -10, 10, -10, 0],
      transition: { duration: 0.5 },
    },
  };

  // =============================
  // Logged In UI
  // =============================
  if (isLoggedIn) {
    return (
      <Link href={profileHref}>
        <motion.div
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          className="flex items-center gap-2 text-foreground whitespace-nowrap hover:text-primary transition-colors cursor-pointer group"
        >
          <motion.div variants={iconVariants}>
            <AuthIcon />
          </motion.div>

          <span className="text-sm font-medium leading-5">
            {userName}
          </span>
        </motion.div>
      </Link>
    );
  }

  // =============================
  // Guest UI (فتح المودال هنا)
  // =============================
  return (
    <motion.button
      variants={buttonVariants}
      whileHover="hover"
      whileTap="tap"
      onClick={open} // 👈 فتح المودال
      className="flex items-center gap-2 text-foreground whitespace-nowrap hover:text-primary transition-colors group"
    >
      <motion.div variants={iconVariants}>
        <AuthIcon />
      </motion.div>

      <span className="text-sm font-medium leading-5">
        {loginText}
      </span>
    </motion.button>
  );
}

export default AuthButton;