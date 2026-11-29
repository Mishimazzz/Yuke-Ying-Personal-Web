import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

type ScrollPosition = {
  windowY: number;
  middleY: number;
};

const scrollPositions = new Map<string, ScrollPosition>();

function ScrollPositionManager() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const middleSection = document.querySelector<HTMLElement>(".middle-section");
    const position = scrollPositions.get(pathname) ?? {
      windowY: 0,
      middleY: 0,
    };

    const savePosition = () => {
      scrollPositions.set(pathname, {
        windowY: window.scrollY,
        middleY: middleSection?.scrollTop ?? 0,
      });
    };

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: position.windowY, left: 0, behavior: "auto" });
      if (middleSection) middleSection.scrollTop = position.middleY;
    });

    window.addEventListener("scroll", savePosition, { passive: true });
    middleSection?.addEventListener("scroll", savePosition, { passive: true });
    window.addEventListener("beforeunload", savePosition);

    return () => {
      window.cancelAnimationFrame(frame);
      savePosition();
      window.removeEventListener("scroll", savePosition);
      middleSection?.removeEventListener("scroll", savePosition);
      window.removeEventListener("beforeunload", savePosition);
    };
  }, [pathname]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return null;
}

export default ScrollPositionManager;
