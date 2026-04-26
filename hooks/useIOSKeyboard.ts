"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// ─── iOS Detection ──────────────────────────────────────────────────────────
export function getIsIOS(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined")
    return false;
  return (
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    // iPad on iOS 13+ reports as MacIntel but has touch
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

// ─── Visual-Viewport State ──────────────────────────────────────────────────
export interface IOSKeyboardState {
  /** true when the virtual keyboard is likely visible */
  isKeyboardOpen: boolean;
  /** approximate keyboard height in CSS px */
  keyboardHeight: number;
  /** current visual-viewport height (shrinks when keyboard is up) */
  viewportHeight: number;
  /** how far iOS has scrolled the layout viewport (visualViewport.offsetTop) */
  offsetTop: number;
  /** whether the current device is iOS */
  isIOS: boolean;
}

/**
 * Tracks the iOS virtual-keyboard state via the Visual Viewport API.
 *
 * On non-iOS devices it returns stable defaults so you can call it
 * unconditionally and branch only on `isIOS` / `isKeyboardOpen`.
 */
export function useIOSKeyboard(): IOSKeyboardState {
  const [isIOS, setIsIOS] = useState(false);
  const initialHeightRef = useRef(0);

  const [state, setState] = useState<IOSKeyboardState>({
    isKeyboardOpen: false,
    keyboardHeight: 0,
    viewportHeight: typeof window !== "undefined" ? window.innerHeight : 0,
    offsetTop: 0,
    isIOS: false,
  });

  // Detect iOS on mount (client-only)
  useEffect(() => {
    const ios = getIsIOS();
    setIsIOS(ios);
    initialHeightRef.current = window.innerHeight;
    setState((s) => ({ ...s, isIOS: ios, viewportHeight: window.innerHeight }));
  }, []);

  // Subscribe to visualViewport events on iOS
  useEffect(() => {
    if (!isIOS) return;

    const vv = window.visualViewport;
    if (!vv) return;

    const KEYBOARD_THRESHOLD = 100; // px – avoids false positives from toolbar

    const update = () => {
      const fullHeight = initialHeightRef.current || window.innerHeight;
      const diff = fullHeight - vv.height;
      const open = diff > KEYBOARD_THRESHOLD;

      setState({
        isKeyboardOpen: open,
        keyboardHeight: open ? diff : 0,
        viewportHeight: vv.height,
        offsetTop: vv.offsetTop,
        isIOS: true,
      });
    };

    // Debounce rapid resize sequences (keyboard open/close animation)
    let rafId: number;
    const onEvent = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    vv.addEventListener("resize", onEvent);
    vv.addEventListener("scroll", onEvent);

    // Initial sync
    update();

    return () => {
      cancelAnimationFrame(rafId);
      vv.removeEventListener("resize", onEvent);
      vv.removeEventListener("scroll", onEvent);
    };
  }, [isIOS]);

  return state;
}
