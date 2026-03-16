"use client";
import { useState, useEffect, useCallback, useRef, lazy, Suspense } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import AmbientBg from "./AmbientBg";
import SlideNavigation from "./SlideNavigation";
import { TOTAL_SLIDES } from "@/lib/slides";

const slides = [
  lazy(() => import("./slides/Slide01Cover")),
  lazy(() => import("./slides/Slide02Painpoint1")),
  lazy(() => import("./slides/Slide03Painpoint2")),
  lazy(() => import("./slides/Slide04Impact")),
  lazy(() => import("./slides/Slide05About")),
  lazy(() => import("./slides/Slide06Awards")),
  lazy(() => import("./slides/Slide07SuccessCase")),
  lazy(() => import("./slides/Slide08ProductHome")),
  lazy(() => import("./slides/Slide09ProductFeedback")),
  lazy(() => import("./slides/Slide10ProductHistory")),
  lazy(() => import("./slides/Slide11Dashboards")),
  lazy(() => import("./slides/Slide12Results")),
  lazy(() => import("./slides/Slide13Customize")),
  lazy(() => import("./slides/Slide14HowWeWork")),
];

const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: EASE },
  },
  exit: (dir: number) => ({
    x: dir < 0 ? "100%" : "-100%",
    opacity: 0,
    transition: { duration: 0.45, ease: EASE },
  }),
};

export default function SlideContainer() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const lockRef = useRef(false);

  const go = useCallback((idx: number) => {
    if (lockRef.current) return;
    if (idx < 0 || idx >= TOTAL_SLIDES) return;
    lockRef.current = true;
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
    setTimeout(() => { lockRef.current = false; }, 550);
  }, [current]);

  const next = useCallback(() => go(current + 1), [current, go]);
  const prev = useCallback(() => go(current - 1), [current, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); prev(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  useEffect(() => {
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const delta = startX - e.changedTouches[0].clientX;
      if (delta > 50) next();
      if (delta < -50) prev();
    };
    window.addEventListener("touchstart", onStart);
    window.addEventListener("touchend", onEnd);
    return () => { window.removeEventListener("touchstart", onStart); window.removeEventListener("touchend", onEnd); };
  }, [next, prev]);

  const SlideComponent = slides[current];

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: "var(--color-bg)" }}>
      <AmbientBg />
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 z-10"
        >
          <Suspense fallback={<div className="w-full h-full" />}>
            <SlideComponent />
          </Suspense>
        </motion.div>
      </AnimatePresence>
      <SlideNavigation current={current} total={TOTAL_SLIDES} onPrev={prev} onNext={next} />
    </div>
  );
}
