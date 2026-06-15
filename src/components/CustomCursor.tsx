import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { damping: 24, stiffness: 260 });
  const smoothY = useSpring(y, { damping: 24, stiffness: 260 });

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-50 h-6 w-6 rounded-full border border-cyanGlow/70 bg-electric/15 mix-blend-screen"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}
