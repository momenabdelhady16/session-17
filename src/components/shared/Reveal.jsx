import { motion } from "motion/react";

const getOffset = (direction, distance) => {
  switch (direction) {
    case "up":
      return { y: distance, x: 0 };
    case "down":
      return { y: -distance, x: 0 };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    default:
      return { x: 0, y: 0 };
  }
};

export default function Reveal({
  children,
  direction = "up",
  distance = 200,
  delay = 0,
  duration = 1,
  scale = 1,
  className = "",
  opacity = 0,
}) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity, scale, ...offset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
