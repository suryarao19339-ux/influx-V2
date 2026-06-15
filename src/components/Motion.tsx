import { motion, useScroll, useTransform } from "framer-motion";
import type { PropsWithChildren } from "react";

export function Reveal({ children, delay = 0 }: PropsWithChildren<{ delay?: number }>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  href,
  primary,
}: PropsWithChildren<{ href: string; primary?: boolean }>) {
  return (
    <motion.a
      href={href}
      className={`button ${primary ? "button-primary" : ""}`}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
    >
      {children}
    </motion.a>
  );
}

export function ParallaxGlow() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -240]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ y }}
      className="pointer-events-none fixed left-1/2 top-32 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-electric/20 blur-3xl"
    />
  );
}
