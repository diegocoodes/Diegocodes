"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Shared across links so a second click also cancels another link's animation.
let cancelActiveScroll: (() => void) | null = null;

type ScrollLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  ariaCurrent?: "page" | "step" | "location" | "date" | "time" | true;
  offset?: number;
  duration?: number;
  onClick?: () => void;
  style?: CSSProperties;
  tabIndex?: number;
};

function easeOutCubic(progress: number) {
  return 1 - Math.pow(1 - progress, 3);
}

export default function ScrollLink({
  href,
  children,
  className,
  ariaLabel,
  ariaCurrent,
  offset = 104,
  duration = 760,
  onClick,
  style,
  tabIndex,
}: ScrollLinkProps) {
  const pathname = usePathname();
  const cancelOwnedScroll = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => cancelOwnedScroll.current?.();
  }, [pathname]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.();

    if (
      !href.startsWith("#") ||
      event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) {
      return;
    }

    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
      return;
    }

    event.preventDefault();
    cancelActiveScroll?.();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const startY = window.scrollY;
    const targetY = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - offset,
    );

    if (prefersReducedMotion || duration <= 0) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      return;
    }

    const distance = targetY - startY;
    const startTime = performance.now();
    let animationFrame = 0;
    const cancel = () => {
      window.cancelAnimationFrame(animationFrame);
      if (cancelActiveScroll === cancel) cancelActiveScroll = null;
      if (cancelOwnedScroll.current === cancel) cancelOwnedScroll.current = null;
    };
    cancelActiveScroll = cancel;
    cancelOwnedScroll.current = cancel;

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      window.scrollTo({ top: startY + distance * eased, behavior: "instant" });

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(step);
      } else {
        cancel();
      }
    }

    animationFrame = window.requestAnimationFrame(step);
  }

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      className={className}
      style={style}
      tabIndex={tabIndex}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
