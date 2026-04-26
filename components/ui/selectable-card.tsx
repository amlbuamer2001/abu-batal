"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SelectableCardProps {
  isSelected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

/**
 * A reusable selectable card component with custom radio-style indicator
 */
export function SelectableCard({
  isSelected,
  onClick,
  children,
  className,
}: SelectableCardProps) {
  return (
    <div
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={cn(
        "relative rounded-2xl border p-4 cursor-pointer transition-all",
        isSelected
          ? "border-[#430801] bg-[#430801]/5"
          : "border-border bg-background hover:border-foreground/20",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Radio indicator component for use inside SelectableCard
 */
export function SelectableCardRadio({ isSelected }: { isSelected: boolean }) {
  return (
    <div
      className={cn(
        "mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
        isSelected
          ? "border-[#430801] text-[#430801]"
          : "border-muted-foreground/40",
      )}
    >
      {isSelected && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </div>
  );
}

export default SelectableCard;
