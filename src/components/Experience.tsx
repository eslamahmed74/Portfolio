import { motion, useReducedMotion } from 'framer-motion'
import type { ExperienceItem } from '../data/content'
import { experience } from '../data/content'
import { staggerContainer, fadeUp } from './motion'

function JobCard({ job, index }: { job: ExperienceItem; index: number }) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      className="group relative rounded-2xl border border-white/10 bg-[var(--color-surface-900)]/80 p-6 shadow-lg shadow-black/20 transition hover:border-emerald-500/25 hover:shadow-emerald-500/5 sm:p-8"
      variants={reduce ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : fadeUp}
      custom={index}
      whileHover={
        reduce
          ? undefined
          : { y: -2, transition: { duration: 0.2 } }
      }
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">{job.role}</h3>
          <p className="mt-1 text-emerald-400/90">{job.company}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span className="rounded-lg bg-white/5 px-2 py-0.5 text-slate-400">
            {job.location}
          </span>
          <time className="text-slate-500">{job.period}</time>
        </div>
      </div>
      <ul className="mt-6 space-y-3 text-slate-300">
        {job.highlights.map((h) => (
          <li key={h.slice(0, 48)} className="flex gap-3">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/80"
              aria-hidden
            />
            <span className="leading-relaxed">{h}</span>
          </li>
        ))}
      </ul>
      {job.projects && job.projects.length > 0 && (
        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Highlighted work
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {job.projects.map((p) => (
              <li
                key={p.name}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition group-hover:border-white/10"
              >
                <p className="font-medium text-white">{p.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {p.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  )
}

export function Experience() {
  const reduce = useReducedMotion()

  return (
    <section
      id="experience"
      className="scroll-mt-28 border-t border-white/5 bg-[var(--color-surface-900)]/40 px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={
            reduce
              ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
              : fadeUp
          }
          custom={0}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400/90">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Where I ship
          </h2>
          <p className="mt-4 text-slate-400">
            Enterprise integrations, high-traffic APIs, and full-stack product
            work.
          </p>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-col gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={
            reduce
              ? { hidden: {}, visible: {} }
              : staggerContainer
          }
        >
          {experience.map((job, i) => (
            <JobCard key={`${job.company}-${job.role}`} job={job} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
