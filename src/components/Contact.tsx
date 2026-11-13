import { motion, useReducedMotion } from 'framer-motion'
import { person } from '../data/content'
import { ArrowUpRight, Github, Linkedin, Mail, Whatsapp } from './Icons'
import { reveal } from './motion'
import { openMail } from './mail'

export function Contact() {
  const reduce = useReducedMotion()

  return (
    <footer
      id="contact"
      className="grain relative overflow-hidden border-t border-white/8 pb-7 pt-24 sm:pt-32"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(circle_at_50%_0%,rgba(155,168,255,.16),transparent_60%)]"
        aria-hidden
      />
      <div className="shell relative z-10">
        <motion.div
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-kicker" variants={reveal}>
            Have a project in mind?
          </motion.p>
          <motion.h2
            id="contact-heading"
            className="mt-7 max-w-5xl font-display text-[clamp(3.7rem,9vw,8.7rem)] font-medium leading-[0.86] tracking-[-0.075em]"
            variants={reveal}
            custom={0.08}
          >
            Let&apos;s make it
            <br />
            <span className="text-electric">work beautifully.</span>
          </motion.h2>
          <motion.div
            className="mt-12 flex flex-col justify-between gap-8 border-t border-white/12 pt-8 sm:flex-row sm:items-center"
            variants={reveal}
            custom={0.16}
          >
            <div>
              <p className="text-sm text-white/40">Reach me directly</p>
              <div className="mt-2 flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">
                <a
                  href={`mailto:${person.email}`}
                  onClick={openMail}
                  className="focus-ring inline-flex items-center gap-2 text-base font-bold transition hover:text-acid sm:text-lg"
                >
                  <Mail className="h-5 w-5" />
                  {person.email}
                </a>
                <span className="hidden h-1 w-1 rounded-full bg-white/25 lg:block" />
                <a
                  href={`tel:${person.phone.replace(/\s/g, '')}`}
                  className="focus-ring w-fit text-sm font-semibold text-white/48 transition hover:text-paper"
                >
                  {person.phone}
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={person.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="focus-ring group inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-5 py-4 text-sm font-bold text-paper transition hover:border-[#25d366]/60 hover:bg-[#25d366] hover:text-ink"
              >
                <Whatsapp className="h-5 w-5" />
                WhatsApp me
              </a>
              <a
                href={`mailto:${person.email}`}
                onClick={openMail}
                className="focus-ring group inline-flex w-fit items-center gap-4 rounded-full bg-acid px-6 py-4 text-sm font-extrabold text-ink transition hover:bg-paper"
              >
                Start a conversation
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-24 grid gap-8 border-t border-white/10 pt-6 text-xs text-white/38 sm:grid-cols-3 sm:items-center">
          <p>
            © {new Date().getFullYear()} Eslam Ahmed
          </p>
          <p className="sm:text-center">
            Full-stack software engineer · Egypt
          </p>
          <div className="flex gap-2 sm:justify-end">
            <a
              href={person.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-white/10 transition hover:border-white/30 hover:text-paper"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-white/10 transition hover:border-white/30 hover:text-paper"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={person.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="focus-ring grid h-9 w-9 place-items-center rounded-full border border-white/10 transition hover:border-white/30 hover:text-paper"
              aria-label="WhatsApp"
            >
              <Whatsapp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
