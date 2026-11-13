import { motion, useReducedMotion } from 'framer-motion'
import type { ExperienceItem } from '../data/content'
import { experience } from '../data/content'
import { ArrowUpRight } from './Icons'
import { reveal } from './motion'

function Role({ job, index }: { job: ExperienceItem; index: number }) {
  return (
    <motion.article
      className="relative grid gap-6 border-t border-white/10 py-10 md:grid-cols-[15rem_1fr] md:gap-12 md:py-14"
      variants={reveal}
      custom={index * 0.08}
    >
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-electric">
          {job.period}
        </p>
        <p className="mt-3 text-xs text-white/35">{job.location}</p>
      </div>

      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h3 className="font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
              {job.role}
            </h3>
            <p className="mt-2 text-sm font-bold text-acid">{job.company}</p>
          </div>
          <span className="hidden font-display text-sm text-white/20 md:block">
            0{index + 1}
          </span>
        </div>

        <p className="mt-7 max-w-2xl text-base leading-7 text-white/55">
          {job.summary}
        </p>
        <ul className="mt-8 grid gap-4 text-sm leading-6 text-white/48 lg:grid-cols-3">
          {job.highlights.map((highlight) => (
            <li key={highlight.slice(0, 44)} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {job.projects && (
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {job.projects.map((project, projectIndex) => (
              <div
                key={project.name}
                className="group rounded-2xl border border-white/8 bg-white/[0.025] p-5 transition duration-300 hover:border-electric/30 hover:bg-electric/[0.055]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="max-w-[16rem] text-sm font-bold leading-5 text-paper">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring inline-flex items-center gap-1.5 transition hover:text-acid"
                      >
                        {project.name}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      project.name
                    )}
                  </h4>
                  <span className="font-display text-[10px] text-white/20">
                    0{projectIndex + 1}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-5 text-white/40">
                  {project.description}
                </p>
                {project.stack && (
                  <p className="mt-4 border-t border-white/8 pt-3 text-[9px] font-bold uppercase leading-5 tracking-[0.1em] text-electric/65">
                    {project.stack}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export function Experience() {
  const reduce = useReducedMotion()

  return (
    <section
      id="experience"
      className="py-24 sm:py-32"
      aria-labelledby="experience-heading"
    >
      <div className="shell">
        <motion.div
          className="mb-16 grid gap-8 md:grid-cols-[15rem_1fr] md:gap-12"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-kicker self-start" variants={reveal}>
            Experience
          </motion.p>
          <motion.div variants={reveal} custom={0.08}>
            <h2
              id="experience-heading"
              className="max-w-3xl font-display text-5xl font-medium leading-[0.95] tracking-[-0.065em] sm:text-7xl"
            >
              Systems with real stakes.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
              Enterprise integrations, distributed operations, and products
              designed to keep moving when usage and complexity grow.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {experience.map((job, index) => (
            <Role key={`${job.company}-${job.role}`} job={job} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
