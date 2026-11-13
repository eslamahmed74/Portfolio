import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { MouseEvent } from 'react'
import { person } from '../data/content'
import { ArrowDown, ArrowUpRight, Download } from './Icons'
import { easeOut } from './motion'
import { openMail } from './mail'

function SystemVisual() {
  const reduce = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 })
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 })
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7])

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const reset = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[31rem] [perspective:1000px]"
      initial={reduce ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 1, ease: easeOut }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div className="absolute inset-[8%] rounded-full border border-electric/20" />
      <motion.div
        className="absolute inset-[17%] rounded-full border border-dashed border-white/15"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      />
      <div className="pulse-soft absolute inset-[28%] rounded-full bg-electric/15 blur-3xl" />

      <motion.div
        className="grain absolute inset-[14%] overflow-hidden rounded-[2rem] border border-white/15 bg-[#101218]/92 p-3 shadow-[0_50px_100px_rgba(0,0,0,.5)] backdrop-blur-xl"
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        <div className="flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/8 bg-[#0b0c10]">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff786a]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffc857]" />
              <span className="h-1.5 w-1.5 rounded-full bg-acid" />
            </div>
            <span className="font-mono text-[9px] tracking-[0.18em] text-white/35">
              SYSTEM / LIVE
            </span>
          </div>

          <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-electric">
                  Request flow
                </p>
                <span className="flex items-center gap-1.5 text-[9px] font-semibold text-acid">
                  <span className="h-1.5 w-1.5 rounded-full bg-acid shadow-[0_0_12px_#c9ff5c]" />
                  HEALTHY
                </span>
              </div>
              <p className="mt-2 font-display text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
                Built for the load.
              </p>
            </div>

            <div className="relative my-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <span className="text-[9px] uppercase tracking-widest text-white/35">
                  Client
                </span>
                <p className="mt-1 text-xs font-bold">React app</p>
              </div>
              <div className="relative h-px w-5 bg-electric/50">
                <motion.span
                  className="absolute -top-0.5 h-1 w-1 rounded-full bg-electric"
                  animate={reduce ? undefined : { x: [0, 20, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <div className="rounded-xl border border-electric/25 bg-electric/8 p-3">
                <span className="text-[9px] uppercase tracking-widest text-electric/70">
                  API
                </span>
                <p className="mt-1 text-xs font-bold">NestJS</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                ['100K+', 'nodes'],
                ['24/7', 'uptime'],
                ['∞', 'scale'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/8 bg-white/[0.025] px-2 py-3 text-center"
                >
                  <p className="font-display text-sm font-semibold text-paper">{value}</p>
                  <p className="mt-0.5 text-[8px] uppercase tracking-wider text-white/30">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute left-0 top-[22%] rounded-full border border-white/15 bg-[#151820]/90 px-3 py-2 text-[10px] font-bold text-white/75 shadow-xl backdrop-blur"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        AWS · CLOUD
      </motion.div>
      <motion.div
        className="absolute bottom-[18%] right-0 rounded-full bg-acid px-3 py-2 text-[10px] font-extrabold text-ink shadow-[0_12px_35px_rgba(201,255,92,.2)]"
        animate={reduce ? undefined : { y: [0, 9, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        FULL-STACK
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="top"
      className="grain relative flex min-h-[min(980px,100svh)] items-center overflow-hidden px-0 pb-16 pt-28 sm:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -right-52 top-0 h-[42rem] w-[42rem] rounded-full bg-electric/[0.09] blur-[140px]" />
        <div className="absolute -left-48 bottom-0 h-[32rem] w-[32rem] rounded-full bg-acid/[0.035] blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'linear-gradient(to bottom, black, transparent 88%)',
          }}
        />
      </div>

      <div className="shell grid items-center gap-12 lg:grid-cols-[1.12fr_.88fr] lg:gap-5">
        <div className="relative z-10">
          <motion.p
            className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/55"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-acid opacity-30" />
              <span className="relative h-2 w-2 rounded-full bg-acid" />
            </span>
            Available for ambitious work
          </motion.p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(3.35rem,7vw,7.2rem)] font-medium leading-[0.87] tracking-[-0.075em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.08, duration: 0.9, ease: easeOut }}
              >
                I engineer
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block text-electric"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.16, duration: 0.9, ease: easeOut }}
              >
                digital products
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.24, duration: 0.9, ease: easeOut }}
              >
                built to last.
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="mt-8 flex max-w-2xl flex-col gap-7 border-l border-white/15 pl-5 sm:flex-row sm:items-end sm:justify-between sm:pl-7"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.8, ease: easeOut }}
          >
            <div>
              <p className="max-w-lg text-sm leading-7 text-white/55 sm:text-base">
                {person.tagline}
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-paper/80">
                TypeScript · React · .NET · Cloud
              </p>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.75, ease: easeOut }}
          >
            <a
              href="#work"
              className="focus-ring group inline-flex items-center gap-3 rounded-full bg-paper px-5 py-3.5 text-sm font-extrabold text-ink transition hover:bg-acid"
            >
              Explore my work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </a>
            <a
              href={person.cv}
              download
              className="focus-ring group inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3.5 text-sm font-bold text-white/70 transition hover:border-white/35 hover:text-paper"
            >
              Download CV
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <SystemVisual />
      </div>

      <motion.a
        href="#work"
        className="focus-ring absolute bottom-7 right-6 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35 transition hover:text-white md:flex lg:right-10"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        Scroll to explore
        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10">
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </motion.a>

      <a
        href={`mailto:${person.email}`}
        onClick={openMail}
        className="focus-ring absolute bottom-7 left-6 hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35 transition hover:text-acid md:flex lg:left-10"
      >
        Let&apos;s work together
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </section>
  )
}
