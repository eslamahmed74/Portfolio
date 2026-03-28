import { motion, useReducedMotion } from 'framer-motion'
import { education } from '../data/content'
import { fadeUp } from './motion'

export function Education() {
  const reduce = useReducedMotion()
  const v = reduce
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : fadeUp

  return (
    <section
      id="education"
      className="scroll-mt-28 border-t border-white/5 px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={v}
          custom={0}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400/90">
            Education
          </p>
          <h2
            id="education-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Academic background
          </h2>
        </motion.div>

        <motion.div
          className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-[var(--color-surface-900)] to-[var(--color-surface-900)] p-8 sm:p-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={v}
          custom={1}
        >
          <h3 className="text-xl font-semibold text-white">
            {education.degree}
          </h3>
          <p className="mt-2 text-emerald-300/90">{education.school}</p>
          <dl className="mt-6 flex flex-wrap gap-6 text-sm">
            <div>
              <dt className="text-slate-500">Period</dt>
              <dd className="mt-1 font-medium text-slate-200">
                {education.period}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">GPA</dt>
              <dd className="mt-1 font-medium text-slate-200">
                {education.gpa}
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
