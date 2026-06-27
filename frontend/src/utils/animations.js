export const navVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export const menuVariants = {
  closed: { opacity: 0, clipPath: "circle(0% at 100% 0%)" },
  open: { opacity: 1, clipPath: "circle(150% at 100% 0%)", transition: { duration: 0.6 } }
};

export const linkVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1 } })
};
