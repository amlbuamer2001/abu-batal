"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { Languages } from "@/constants/enums";
import TranslateIcon from "@/assets/icons/translate-icon";

import { motion, Variants } from "framer-motion";

const LanguageSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();

  const switchLanguage = (newLocale: string) => {
    const path =
      pathname?.replace(`/${locale}`, `/${newLocale}`) ?? `/${newLocale}`;
    router.push(path);
  };

  const buttonVariants: Variants = {
    hover: { 
      scale: 1.05, 
      x: locale === Languages.ARABIC ? -2 : 2,
      transition: { type: "spring", stiffness: 400, damping: 10 } 
    },
    tap: { scale: 0.95 }
  };

  return (
    <div className="flex">
      {locale === Languages.ARABIC ? (
        <motion.button
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => switchLanguage(Languages.ENGLISH)}
          className="flex items-center gap-2 text-foreground whitespace-nowrap font-medium leading-5 hover:text-primary transition-colors"
        >
          <TranslateIcon />
          <span className="text-sm">English</span>
        </motion.button>
      ) : (
        <motion.button
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => switchLanguage(Languages.ARABIC)}
          className="flex items-center gap-2 text-foreground whitespace-nowrap hover:text-primary transition-colors"
        >
          <TranslateIcon />
          <span className="text-sm font-medium leading-5">العربية</span>
        </motion.button>
      )}
    </div>
  );
};

export default LanguageSwitcher;
