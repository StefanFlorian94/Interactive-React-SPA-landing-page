import { useCallback, type JSX, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MouseParallaxProps = {
  children: ReactNode;
  strength?: number;
  invert?: boolean;
  resetOnLeave?: boolean;
  className?: string;
};

export default function MouseParallax({
  children,
  strength = 30,
  invert = true,
  resetOnLeave = true,
  className,
}: MouseParallaxProps): JSX.Element {
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);

  const x = useSpring(mvX, { stiffness: 200, damping: 20, mass: 0.6 });
  const y = useSpring(mvY, { stiffness: 200, damping: 20, mass: 0.6 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const dir = invert ? -1 : 1;
      mvX.set(dir * relX * strength);
      mvY.set(dir * relY * strength);
    },
    [invert, strength, mvX, mvY]
  );

  const onLeave = () => {
    if (resetOnLeave) {
      mvX.set(0);
      mvY.set(0);
    }
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
