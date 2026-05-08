// Premium animation variants and utilities
export const animationVariants = {
  fadeInUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  },
  fadeInDown: {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  },
  fadeInRight: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: "easeOut" },
  },
  slideInFromTop: {
    initial: { opacity: 0, y: -60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" },
  },
  slideInFromBottom: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" },
  },
  float: {
    animate: { y: [0, -15, 0] },
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
  glow: {
    animate: { boxShadow: [
      "0 0 20px rgba(245,138,65,0.5)",
      "0 0 40px rgba(245,138,65,0.8)",
      "0 0 20px rgba(245,138,65,0.5)",
    ]},
    transition: { duration: 3, repeat: Infinity },
  },
  shimmer: {
    animate: { 
      backgroundPosition: ["0% 0%", "100% 0%"],
    },
    transition: { duration: 3, repeat: Infinity, ease: "linear" },
  },
  pulse: {
    animate: { opacity: [1, 0.6, 1] },
    transition: { duration: 2, repeat: Infinity },
  },
  bounce: {
    animate: { y: [0, -20, 0] },
    transition: { duration: 0.8, repeat: Infinity },
  },
  rotate360: {
    animate: { rotate: 360 },
    transition: { duration: 8, repeat: Infinity, ease: "linear" },
  },
  gradientShift: {
    animate: { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
};

export const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5 },
};

// Responsive animation delays based on device
export const getResponsiveDelay = (delayMs: number) => ({
  delay: delayMs,
});

// Premium timing functions
export const easeings = {
  smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
  spring: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  elastic: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
};
