import { motion, useReducedMotion } from 'framer-motion'
import { education } from '../data/content'
import { reveal } from './motion'

export function Education() {
  const reduce = useReducedMotion()

  return (
    <section
      className="py-24 sm:py-32"
      aria-labelledby="education-heading"
    >
      <div className="shell">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] bg-electric p-7 text-ink sm:p-12 lg:p-16"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={reveal}
        >
          <div
            className="pointer-events-none absolute -bottom-52 -right-36 h-[32rem] w-[32rem] rounded-full border-[85px] border-white/15"
            aria-hidden
          />
          <div className="relative z-10 grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:items-end">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink/55">
                Education · {education.period}
              </p>
              <p className="mt-4 text-sm font-bold">{education.gpa}</p>
            </div>
            <div>
              <h2
                id="education-heading"
                className="font-display text-5xl font-medium leading-[0.92] tracking-[-0.065em] sm:text-7xl"
              >
                {education.degree}
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-ink/65 sm:text-base">
                {education.faculty}
                <br />
                <span className="font-bold text-ink">{education.school}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
