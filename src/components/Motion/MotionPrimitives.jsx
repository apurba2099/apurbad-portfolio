import { motion } from "motion/react";
import { EASE_OUT_EXPO, VIEWPORT_ONCE, pageVariants } from "./motionVariants";

export function PageTransition({ children, className = "" }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollReveal({
  children,
  className = "",
  as = "section",
  delay = 0,
  ...rest
}) {
  const Component = motion[as] || motion.section;
  return (
    <Component
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.36, delay, ease: EASE_OUT_EXPO }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
