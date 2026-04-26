"use client";

import * as React from "react";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";

interface CountrySelectProps {
  value: string;
  onValueChange: (code: string) => void;
  className?: string;
  disabled?: boolean;
  countries?: any[];
}

/**
 * SVG Placeholder for flags when loading or data is missing
 */
const FlagPlaceholder = () => (
  <svg
    width="32"
    height="20"
    viewBox="0 0 32 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="rounded-sm"
  >
    <rect width="32" height="20" fill="#F3F4F6" />
    <path
      d="M16 6V14M12 10H20"
      stroke="#9CA3AF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export function CountrySelect({
  value,
  onValueChange,
  className,
  disabled = false,
  countries: countriesProp,
}: CountrySelectProps) {
  const countries = countriesProp || [];

  // Find selected country for displaying flag
  const selectedCountry = countries?.find((c) => c.id.toString() === value);

  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      disabled={disabled || countries.length === 0}
    >
      <SelectTrigger
        className={cn(
          "h-[50px]! w-full! shrink-0",
          "border border-border rounded-[10px]",
          "bg-white hover:bg-muted/50",
          "focus:ring-0 focus:ring-offset-0 data-[state=open]:border-primary",
          "px-4 gap-2 shadow-none",
          className,
        )}
      >
        <div className="flex items-center gap-2">
          {/* Flag Image */}
          <div className="w-8 h-5 relative overflow-hidden rounded-sm shrink-0 border border-muted/20">
            {selectedCountry?.flag ? (
              <Image
                src={selectedCountry.flag}
                alt={selectedCountry.title || "country flag"}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <FlagPlaceholder />
            )}
          </div>

          {/* Country Code beside flag in trigger */}
          {selectedCountry && (
            <span className="text-sm font-bold text-[#430801]">
              {selectedCountry.code}
              <ChevronDownIcon className="size-5 text-foreground inline-block" />
            </span>
          )}
        </div>
      </SelectTrigger>

      <SelectContent
        position="popper"
        className="max-h-[300px] min-w-[220px]"
        align="start"
      >
        {countries.length === 0 ? (
          <div className="p-3 text-center text-sm text-muted-foreground">
            No countries available
          </div>
        ) : (
          countries?.map((country) => (
            <SelectItem
              key={country.id}
              value={country.id.toString()}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-3 w-full">
                <div className="w-6 h-4 relative overflow-hidden rounded-sm shrink-0 border border-muted/20">
                  <Image
                    src={country.flag}
                    alt={country.title || "country flag"}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <span className="text-sm font-medium">{country.title}</span>
                <span
                  className="text-sm text-muted-foreground ms-auto font-bold"
                  dir="ltr"
                >
                  {country.code}
                </span>
              </div>
            </SelectItem>
          ))
        )}
      </SelectContent>
    </Select>
  );
}
