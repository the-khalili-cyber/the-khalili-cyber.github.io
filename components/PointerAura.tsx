"use client";

import { useEffect, useRef } from "react";

export function PointerAura() {
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) return;

    const orb = orbRef.current;
    let activeCard: HTMLElement | null = null;
    let activeRect: DOMRect | null = null;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let curX = targetX;
    let curY = targetY;
    let rafId = 0;

    function resetCard(card: HTMLElement | null) {
      if (!card) return;
      card.classList.remove("is-tilting");
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    }

    function animate() {
      curX += (targetX - curX) * 0.09;
      curY += (targetY - curY) * 0.09;
      if (orb) {
        orb.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate3d(-50%, -50%, 0)`;
      }
      if (Math.hypot(targetX - curX, targetY - curY) > 0.5) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    }

    function ensureLoop() {
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    }

    function onPointerOver(e: PointerEvent) {
      const card = (e.target as HTMLElement | null)?.closest?.(".glass-card") as HTMLElement | null;
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
        activeRect = card ? card.getBoundingClientRect() : null;
      }
    }

    function onPointerMove(e: PointerEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      orb?.classList.add("is-active");
      ensureLoop();

      if (activeCard && activeRect) {
        const px = e.clientX - activeRect.left;
        const py = e.clientY - activeRect.top;
        activeCard.style.setProperty("--mx", `${px}px`);
        activeCard.style.setProperty("--my", `${py}px`);

        if (activeCard.classList.contains("stack-card")) {
          const rx = ((py / Math.max(1, activeRect.height) - 0.5) * -5).toFixed(2);
          const ry = ((px / Math.max(1, activeRect.width) - 0.5) * 5).toFixed(2);
          activeCard.style.setProperty("--rx", `${rx}deg`);
          activeCard.style.setProperty("--ry", `${ry}deg`);
          activeCard.classList.add("is-tilting");
        }
      }
    }

    function onScroll() {
      if (activeCard) {
        activeRect = activeCard.getBoundingClientRect();
      }
    }

    function onPointerLeave() {
      orb?.classList.remove("is-active");
      resetCard(activeCard);
      activeCard = null;
      activeRect = null;
    }

    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resetCard(activeCard);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return <div ref={orbRef} className="aurora-aura-orb" aria-hidden="true" />;
}
