"use client";

import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";
import { cn } from "@/lib/utils";
import { useIOSKeyboard, getIsIOS } from "@/hooks/useIOSKeyboard";

// =============================================================================
// iOS-Safe Drawer
// =============================================================================
//
// Drop-in replacement for the shadcn/ui drawer (vaul) that fixes critical iOS
// Safari issues:
//
//  1. Auto-zoom on input focus — iOS zooms when font-size < 16 px.
//     → Fixed via viewport meta (layout.tsx) + CSS (globals.css).
//
//  2. Drawer shoots up when keyboard opens — iOS shrinks the visual viewport
//     but keeps the layout viewport unchanged, so `position:fixed; bottom:0`
//     elements get pushed way above the visible area.
//     → Fixed by:
//       a) forcing `repositionInputs={false}` on iOS (vaul's repositioning
//          adds bottom-padding that amplifies the shift);
//       b) listening to `visualViewport` resize/scroll events;
//       c) re-positioning the drawer content inside the visual viewport
//          when the keyboard is open;
//       d) auto-scrolling the focused input into view inside the drawer.
//
// The component keeps the exact same API as the original shadcn drawer so
// every consumer works without changes.
// =============================================================================

// ─── Drawer Root ────────────────────────────────────────────────────────────

function Drawer({
  repositionInputs,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  const [isIOS, setIsIOS] = React.useState(false);

  React.useEffect(() => {
    setIsIOS(getIsIOS());
  }, []);

  return (
    <DrawerPrimitive.Root
      data-slot="drawer"
      // On iOS, ALWAYS disable vaul's built-in input repositioning —
      // it adds bottom-padding that makes the keyboard push even worse.
      // On Android / desktop, respect the caller's preference (default = true).
      repositionInputs={isIOS ? false : repositionInputs}
      {...props}
    />
  );
}

// ─── Primitives (thin wrappers, unchanged) ──────────────────────────────────

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className,
      )}
      {...props}
    />
  );
}

// ─── DrawerContent (iOS-keyboard-aware) ─────────────────────────────────────

function DrawerContent({
  className,
  children,
  style: externalStyle,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const { isIOS, isKeyboardOpen, viewportHeight, offsetTop } = useIOSKeyboard();

  // ── Auto-scroll focused input into view (iOS only) ──────────────────
  React.useEffect(() => {
    if (!isIOS) return;

    const el = contentRef.current;
    if (!el) return;

    const handleFocusIn = (e: FocusEvent) => {
      if (!isKeyboardOpen) return;

      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        // Wait for keyboard animation to finish, then scroll
        requestAnimationFrame(() => {
          setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 250);
        });
      }
    };

    el.addEventListener("focusin", handleFocusIn, { passive: true });
    return () => el.removeEventListener("focusin", handleFocusIn);
  }, [isIOS, isKeyboardOpen]);

  // ── iOS-safe inline styles ────────────────────────────────────────────
  //
  // When the keyboard is CLOSED → drawer renders normally (vaul handles it).
  // When the keyboard is OPEN  → we pin the drawer to the *visual* viewport
  //   so it doesn't fly above the visible area.
  const iosKeyboardStyle: React.CSSProperties | undefined =
    isIOS && isKeyboardOpen
      ? {
          position: "fixed",
          top: `${offsetTop}px`,
          bottom: "auto",
          height: `${viewportHeight}px`,
          maxHeight: `${viewportHeight}px`,
          transition: "top 0.12s ease-out, height 0.12s ease-out",
        }
      : undefined;

  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        ref={contentRef}
        data-slot="drawer-content"
        data-ios-keyboard={isIOS && isKeyboardOpen ? "open" : undefined}
        className={cn(
          "group/drawer-content bg-background fixed z-50 flex h-auto flex-col",
          // Bottom
          "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t",
          // Top
          "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b",
          // Right
          "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm",
          // Left
          "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm",
          className,
        )}
        style={{
          ...externalStyle,
          ...iosKeyboardStyle,
        }}
        {...props}
      >
        {/* Drag handle (bottom direction only) */}
        <div className="bg-muted mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  );
}

// ─── Header / Footer / Title / Description ──────────────────────────────────

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-start",
        className,
      )}
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  );
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
