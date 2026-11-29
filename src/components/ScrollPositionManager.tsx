import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const scrollPositions = new Map<string, number>();

function ScrollPositionManager() {
  const { pathname } = useLocation();
  const activePath = useRef(pathname);

  useLayoutEffect(() => {
    activePath.current = pathname;
    const position = scrollPositions.get(pathname) ?? 0;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: position, left: 0, behavior: "auto" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const savePosition = () => {
      scrollPositions.set(activePath.current, window.scrollY);
    };

    window.addEventListener("scroll", savePosition, { passive: true });
    window.addEventListener("beforeunload", savePosition);

    return () => {
      savePosition();
      window.removeEventListener("scroll", savePosition);
      window.removeEventListener("beforeunload", savePosition);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return null;
}

export default ScrollPositionManager;
