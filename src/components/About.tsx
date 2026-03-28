import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/content'
import { fadeUp } from './motion'

export function About() {
  const reduce = useReducedMotion()
  const v = reduce
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : fadeUp

  return (
    <section
      id="about"
      className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={v}
          custom={0}
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-emerald-400/90">
              About
            </p>
            <h2
              id="about-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Building systems that scale
            </h2>
            <p className="mt-4 text-slate-400">
              Backend-first engineer with a product mindset and strong frontend
              delivery.
            </p>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-slate-300">
            {profile.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
