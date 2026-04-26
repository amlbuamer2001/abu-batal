"use client";

import { useState } from "react";
import { SearchIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";

interface SearchBarProps {
  placeholder?: string;
  variant?: "desktop" | "mobile";
}

const SearchBar = ({
  placeholder = "Search...",
  variant = "desktop",
}: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const isDesktop = variant === "desktop";

  const clearSearch = () => {
    setQuery("");
  };

  return (
    <div
      className={cn(
        "relative",
        isDesktop ? "flex-1 max-w-[600px]" : "flex-1"
      )}
    >
      <div className="relative w-full">
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full ps-10 pe-10 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0",
            isDesktop
              ? "py-3 bg-input border-muted rounded-full h-[51px]"
              : "h-11 bg-card border-border rounded-[10px] focus-visible:border-primary transition-colors"
          )}
        />

        {/* Search Icon */}
        <SearchIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />

        {/* X يظهر بس لما فيه كتابة */}
        {query.length > 0 && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute end-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;