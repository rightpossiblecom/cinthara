"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";

export function MenuBehavior() {
  return (
    <Suspense fallback={null}>
      <MenuBehaviorInner />
    </Suspense>
  );
}

function MenuBehaviorInner() {
  const pathname = usePathname();

  useEffect(() => {
    const toggles = Array.from(document.querySelectorAll<HTMLElement>(".elementor-menu-toggle"));
    const cleanups: Array<() => void> = [];

    toggles.forEach((toggle) => {
      const onClick = () => {
        const open = toggle.classList.toggle("elementor-active");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        const nav = toggle.nextElementSibling;
        if (nav) nav.setAttribute("aria-hidden", open ? "false" : "true");
      };
      toggle.addEventListener("click", onClick);
      cleanups.push(() => toggle.removeEventListener("click", onClick));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
