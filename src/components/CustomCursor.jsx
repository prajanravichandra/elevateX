import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Glowing dual-ring cursor. Grows over interactive elements. Desktop only.
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const interactive = e.target.closest(
        'a, button, input, [data-cursor="hover"]'
      );
      setHovering(Boolean(interactive));
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* outer ring (lags) */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: hovering ? 64 : 34,
            height: hovering ? 64 : 34,
            opacity: hovering ? 1 : 0.6,
            borderColor: hovering
              ? "rgba(224,83,30,0.9)"
              : "rgba(245,241,234,0.5)",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="rounded-full border"
        />
      </motion.div>

      {/* inner dot (instant) + glow */}
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ scale: hovering ? 0 : 1 }}
          className="h-2 w-2 rounded-full bg-ember shadow-[0_0_16px_4px_rgba(224,83,30,0.7)]"
        />
      </motion.div>
    </>
  );
}
