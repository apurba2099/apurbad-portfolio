export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export const SPRING_PILL = {
  type: "spring",
  stiffness: 460,
  damping: 34,
  mass: 0.75,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
};

export const HOVER_LIFT = {
  y: -2,
  transition: { duration: 0.16, ease: EASE_OUT_EXPO },
};

export const TAP_PRESS = {
  scale: 0.985,
  transition: { duration: 0.08, ease: "easeOut" },
};

export const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.12, ease: "easeOut" },
  },
};

export const staggerContainerVariants = (stagger = 0.035, delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_OUT_EXPO },
  },
};
