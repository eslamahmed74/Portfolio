import { motion, useReducedMotion } from 'framer-motion'
import { metrics, profile } from '../data/content'
import { Brackets, Cloud, Stack } from './Icons'
import { reveal } from './motion'

const icons = [Brackets, Cloud, Stack]

export function About() {
  const reduce = useReducedMotion()

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-paper py-24 text-ink sm:py-32"
      aria-labelledby="about-heading"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[70px] border-electric/15"
        aria-hidden
      />
      <div className="shell relative z-10">
        <motion.div
          className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={reveal}>
            <p className="inline-flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#5964d8] before:h-px before:w-7 before:bg-current">
              About me
            </p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-black/45">
              I like hard product problems, clear communication, and software
              that feels simpler than the machinery behind it.
            </p>
          </motion.div>

          <motion.div variants={reveal} custom={0.1}>
            <h2
              id="about-heading"
              className="font-display text-[clamp(2.8rem,6vw,5.7rem)] font-medium leading-[0.98] tracking-[-0.065em]"
            >
              {profile.intro}
            </h2>
            <div className="mt-10 grid gap-6 text-sm leading-7 text-black/55 sm:grid-cols-2 sm:text-base">
              {profile.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 38)}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.ul
          className="mt-20 grid border-y border-black/10 md:grid-cols-3"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {metrics.map((metric, index) => {
            const Icon = icons[index]
            return (
              <motion.li
                key={metric.label}
                className="group relative px-0 py-8 md:px-8 md:first:pl-0 md:not-first:border-l md:not-first:border-black/10"
                variants={reveal}
                custom={index * 0.08}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display text-4xl font-medium tracking-[-0.06em] sm:text-5xl">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm font-bold">{metric.label}</p>
                    <p className="mt-1 text-xs text-black/38">{metric.note}</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-[#5964d8] transition group-hover:border-[#5964d8] group-hover:bg-[#5964d8] group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
