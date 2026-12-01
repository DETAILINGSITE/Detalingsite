"use client";

import { useEffect } from "react";

/**
 * Opens the phone's own "Call …?" prompt as soon as /call loads, so a QR scan goes straight to dialling.
 * Only on touch devices (a desktop would launch FaceTime/Skype) and once per visit, so going Back to the
 * page doesn't prompt again. If the browser blocks it, the page's Call button is right there.
 */
export function AutoDial({ phone }: { phone: string }) {
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    try {
      if (sessionStorage.getItem("auto-dialled")) return;
      sessionStorage.setItem("auto-dialled", "1");
    } catch {
      // Storage blocked (private mode): still dial once on this load.
    }
    window.location.href = `tel:${phone}`;
  }, [phone]);
  return null;
}
