import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import portrait from '../assets/portrait.jpg'
import { navLinks, person } from '../data/content'
import { ArrowUpRight } from './Icons'
import { openMail } from './mail'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['work', 'about', 'experience', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-25% 0px -60%', threshold: [0, 0.2, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/8 bg-ink/82 py-3 shadow-[0_12px_50px_rgba(0,0,0,.22)] backdrop-blur-2xl'
            : 'py-5'
        }`}
      >
        <nav className="shell flex items-center justify-between" aria-label="Primary">
          <a
            href="#top"
            className="focus-ring group flex items-center gap-3 rounded-full"
            aria-label="Eslam Ahmed — back to top"
          >
            <img
              src={portrait}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-white/15 object-cover transition-colors group-hover:border-acid"
            />
            <span className="hidden text-sm font-semibold tracking-tight text-paper sm:block">
              Eslam Ahmed
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`focus-ring relative block rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active === link.id
                      ? 'text-paper'
                      : 'text-white/50 hover:text-paper'
                  }`}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="active-navigation"
                      className="absolute inset-x-3.5 -bottom-0.5 h-px bg-acid"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${person.email}`}
              onClick={openMail}
              className="focus-ring group hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold transition hover:border-acid/40 hover:bg-acid hover:text-ink sm:inline-flex"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
            <button
              type="button"
              className="focus-ring relative grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              <span
                className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${
                  open ? 'rotate-45' : '-translate-y-1'
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-paper transition-transform duration-300 ${
                  open ? '-rotate-45' : 'translate-y-1'
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-[-1] flex flex-col bg-ink px-5 pb-8 pt-28 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="flex flex-1 flex-col justify-center">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  className="border-b border-white/10"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + index * 0.06 }}
                >
                  <a
                    href={`#${link.id}`}
                    className="flex items-center justify-between py-5 font-display text-4xl tracking-[-0.04em]"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                    <span className="font-sans text-xs text-white/35">0{index + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={`mailto:${person.email}`}
              className="flex items-center justify-between rounded-2xl bg-acid px-5 py-4 font-bold text-ink"
              onClick={(event) => {
                openMail(event)
                setOpen(false)
              }}
            >
              {person.email}
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
