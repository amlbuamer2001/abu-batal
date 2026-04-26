"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useParams } from "next/navigation";

function CartButton() {
  const { isAuthenticated } = useAuthStore();
  // Subscribe to the items array directly so the component re-renders when items change
  const items = useCartStore((state) => state.items);
  const fetchCart = useCartStore((state) => state.fetchCart);
  const hasFetched = useCartStore((state) => state.hasFetched);
  const params = useParams();
  const locale = (params?.locale as string) || "ar";

  // Derive total from items (recomputed on every items change)
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  // Fetching is now centralized in AuthProvider for better performance and consistency

  return (
    <Link href={`/${locale}/cart`} className="block relative group">
      {totalItems > 0 && (
        <span className="absolute -top-4 start-4 w-5 h-5 text-sm bg-destructive rounded-full text-white text-center flex items-center justify-center">
          {totalItems}
        </span>
      )}
      <ShoppingCartIcon className="text-accent group-hover:text-primary duration-200 transition-colors w-6 h-6" />
    </Link>
  );
}

export default CartButton;
