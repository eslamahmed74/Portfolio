import { motion, useReducedMotion } from 'framer-motion'
import { person } from '../data/content'
import { fadeUp } from './motion'

const iconClass = 'h-5 w-5 shrink-0 text-emerald-400'

export function Contact() {
  const reduce = useReducedMotion()
  const v = reduce
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : fadeUp

  return (
    <section
      id="contact"
      className="scroll-mt-28 px-4 pb-24 pt-12 sm:px-6 sm:pb-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="overflow-hidden rounded-3xl border border-white/10 bg-[var(--color-surface-900)] px-6 py-12 sm:px-12 sm:py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={v}
          custom={0}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-emerald-400/90">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Let&apos;s build something solid
            </h2>
            <p className="mt-4 text-slate-400">
              Reach out for roles, collaborations, or a conversation about
              backend architecture and product engineering.
            </p>
          </div>

          <ul className="mx-auto mt-10 flex max-w-lg flex-col gap-4 sm:mx-0 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
            <li className="flex-1 sm:min-w-[240px] sm:flex-none">
              <a
                href={`mailto:${person.email}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left transition hover:border-emerald-500/30 hover:bg-emerald-500/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <svg
                  className={iconClass}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Email
                  </p>
                  <p className="font-medium text-white">{person.email}</p>
                </div>
              </a>
            </li>
            <li className="flex-1 sm:min-w-[240px] sm:flex-none">
              <a
                href={`tel:${person.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left transition hover:border-emerald-500/30 hover:bg-emerald-500/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <svg
                  className={iconClass}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Phone
                  </p>
                  <p className="font-medium text-white">{person.phone}</p>
                </div>
              </a>
            </li>
          </ul>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              GitHub
            </a>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>

        <p className="mt-10 text-center text-sm text-slate-600">
          © {new Date().getFullYear()} {person.name}. Built with React,
          TypeScript, Vite & Tailwind CSS.
        </p>
      </div>
    </section>
  )
}
