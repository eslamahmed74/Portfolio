import { motion, useReducedMotion } from 'framer-motion'
import type { CSSProperties } from 'react'
import type { Project } from '../data/content'
import { projects } from '../data/content'
import { ArrowUpRight } from './Icons'
import { reveal } from './motion'

function DawabackVisual() {
  return (
    <div className="relative h-full min-h-[19rem] overflow-hidden bg-[#d8ff79] p-6 text-[#0c241e] sm:p-8">
      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border-[45px] border-[#0d3228]/10" />
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.04em]">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#103d31] text-sm text-[#d8ff79]">
            D
          </span>
          dawaback
        </div>
        <span className="rounded-full border border-[#0c241e]/20 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider">
          Marketplace
        </span>
      </div>

      <div className="relative z-10 mt-12 max-w-[22rem]">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] opacity-60">
          Medicine, re-circulated.
        </p>
        <h3 className="mt-3 font-display text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-5xl">
          Less waste.
          <br />
          More access.
        </h3>
      </div>

      <div className="absolute bottom-6 right-6 w-[47%] rounded-2xl border border-[#15382f]/15 bg-[#f4ffd8]/80 p-3 shadow-[0_24px_60px_rgba(11,44,35,.18)] backdrop-blur sm:bottom-8 sm:right-8">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-12 rounded-full bg-[#143b30]/20" />
          <span className="h-5 w-5 rounded-full bg-[#15382f]" />
        </div>
        <div className="mt-3 space-y-2">
          {[75, 92, 62].map((width, index) => (
            <div
              key={width}
              className="flex items-center gap-2 rounded-lg bg-white/55 p-2"
            >
              <span
                className={`h-7 w-7 rounded-md ${
                  index === 1 ? 'bg-[#ff8f70]' : 'bg-[#b7de5a]'
                }`}
              />
              <span
                className="h-1.5 rounded-full bg-[#163b31]/20"
                style={{ width: `${width}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SystemVisual({ project }: { project: Project }) {
  const modules = project.modules ?? []

  return (
    <div
      className="relative flex h-full min-h-[19rem] flex-col justify-between overflow-hidden bg-[#0c0e13] p-6 sm:p-8"
      style={{ '--accent': project.accent } as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        aria-hidden
        style={{
          backgroundImage:
            'linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(circle at 85% 10%, black, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-25 blur-3xl"
        aria-hidden
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative flex items-center justify-between">
        <span
          className="grid h-9 w-9 place-items-center rounded-lg font-display text-sm font-bold text-ink"
          style={{ background: 'var(--accent)' }}
        >
          {project.name.charAt(0).toUpperCase()}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
          {project.category}
        </span>
      </div>

      {project.headline && (
        <p className="relative mt-10 max-w-[22rem] font-display text-3xl font-medium leading-[1.02] tracking-[-0.05em] text-paper sm:text-4xl">
          {project.headline}
        </p>
      )}

      <ul className="relative mt-10 grid grid-cols-2 gap-2">
        {modules.map((module, index) => (
          <li
            key={module}
            className={`flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3 text-xs font-bold text-white/75 backdrop-blur ${
              modules.length % 2 === 1 && index === modules.length - 1
                ? 'col-span-2'
                : ''
            }`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }}
            />
            {module}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'dawaback') return <DawabackVisual />
  if (project.visual === 'system') return <SystemVisual project={project} />

  return (
    <>
      <img
        src={project.image}
        alt={`${project.name} website preview`}
        className="h-full min-h-[19rem] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.035]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
    </>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const reduce = useReducedMotion()
  const flipped = index % 2 === 1
  const mediaClass = `relative min-h-[19rem] overflow-hidden ${
    flipped ? 'lg:order-2' : ''
  }`

  return (
    <motion.article
      className={`group grid overflow-hidden rounded-[1.65rem] border border-white/10 bg-panel ${
        flipped ? 'lg:grid-cols-[.92fr_1.08fr]' : 'lg:grid-cols-[1.08fr_.92fr]'
      }`}
      variants={reduce ? undefined : reveal}
      custom={Math.min(index, 3) * 0.08}
    >
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className={`focus-ring ${mediaClass}`}
          aria-label={`Visit ${project.name}`}
        >
          <ProjectVisual project={project} />
          <span className="absolute bottom-5 left-5 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </a>
      ) : (
        <div className={mediaClass}>
          <ProjectVisual project={project} />
        </div>
      )}

      <div
        className={`flex min-h-[19rem] flex-col justify-between p-6 sm:p-9 ${
          flipped ? 'lg:order-1' : ''
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <p
              className="text-[10px] font-extrabold uppercase tracking-[0.18em]"
              style={{ color: project.accent }}
            >
              {project.category}
            </p>
            <span className="font-display text-sm text-white/25">{project.number}</span>
          </div>
          <h3 className="mt-7 font-display text-4xl font-medium leading-[1] tracking-[-0.055em] sm:text-5xl">
            {project.name}
          </h3>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
            {project.description}
          </p>
        </div>

        <div className="mt-9">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-semibold text-white/50"
              >
                {tag}
              </li>
            ))}
          </ul>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-7 inline-flex items-center gap-2 text-xs font-bold text-paper transition hover:text-acid"
            >
              {project.displayUrl}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <p className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-white/40">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: project.accent }}
              />
              {project.status}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const reduce = useReducedMotion()

  return (
    <section
      id="work"
      className="border-t border-white/8 py-24 sm:py-32"
      aria-labelledby="work-heading"
    >
      <div className="shell">
        <motion.div
          className="grid gap-7 lg:grid-cols-[.8fr_1.2fr] lg:items-end"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={reveal}
        >
          <div>
            <p className="section-kicker">Selected work</p>
            <h2
              id="work-heading"
              className="mt-5 font-display text-5xl font-medium leading-[0.92] tracking-[-0.065em] sm:text-7xl"
            >
              Products in
              <br />
              the real world.
            </h2>
          </div>
          <div className="flex items-end justify-between gap-5 border-l border-white/12 pl-5 lg:pl-8">
            <p className="max-w-lg text-sm leading-7 text-white/48 sm:text-base">
              Enterprise systems, SaaS products, and public-facing platforms I
              helped bring from business requirements to production.
            </p>
            <span className="hidden font-display text-6xl font-medium tracking-[-0.07em] text-white/[0.07] sm:block">
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>
        </motion.div>

        <motion.div
          className="mt-14 space-y-6 sm:mt-20"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
