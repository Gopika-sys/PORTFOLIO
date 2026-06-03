export const pageVariants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -30, scale: 0.98 },
};

export const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

export const hoverVariant = {
  hover: { scale: 1.06, boxShadow: '0 12px 30px rgba(255,255,255,0.18)' },
};

export const staggerCards = {
  animate: { transition: { staggerChildren: 0.13 } },
};

export const cardVariant = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  hover: { scale: 1.06, boxShadow: '0 12px 30px rgba(255,255,255,0.18)' },
};