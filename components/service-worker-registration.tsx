"use client";

import { useEffect } from "react";

/**
 * Registers the install-only service worker.
 *
 * Without a registered fetch handler Android Chrome turns "Add to Home screen"
 * into a plain browser shortcut that keeps the address bar (the black bar with
 * the site title at the top). With it, the installed app opens standalone.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        /* Offline support is optional; a failed registration must not break the page. */
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);
  return null;
}
