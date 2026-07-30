import type { Variants } from 'framer-motion'

export const easeOut = [0.16, 1, 0.3, 1] as const

export const reveal: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.8,
      ease: easeOut,
    },
  }),
}

export const lineReveal: Variants = {
  hidden: { y: '110%' },
  visible: (delay = 0) => ({
    y: 0,
    transition: {
      delay,
      duration: 0.9,
      ease: easeOut,
    },
  }),
}

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}
