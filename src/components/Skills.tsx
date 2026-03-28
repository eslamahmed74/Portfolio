import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../data/content'
import { fadeUp, staggerContainer } from './motion'

export function Skills() {
  const reduce = useReducedMotion()
  const noop = reduce
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : fadeUp

  return (
    <section
      id="skills"
      className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={noop}
          custom={0}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400/90">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Technical toolkit
          </h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Languages, frameworks, data stores, and the practices I rely on
            day to day.
          </p>
        </motion.div>

        <motion.ul
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={reduce ? { hidden: {}, visible: {} } : staggerContainer}
        >
          {skillGroups.map((group, i) => (
            <motion.li
              key={group.title}
              variants={noop}
              custom={i + 1}
              className="rounded-2xl border border-white/10 bg-[var(--color-surface-800)]/50 p-6 backdrop-blur-sm"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="inline-flex rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
