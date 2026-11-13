import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../data/content'
import { Brackets, Cloud, Database, Stack } from './Icons'
import { reveal } from './motion'

const skillIcons = [Brackets, Stack, Database, Cloud]

const marqueeItems = [
  'TypeScript',
  'NestJS',
  'React',
  '.NET',
  'AWS',
  'PostgreSQL',
  'System Design',
  'Docker',
  'Next.js',
  'Kubernetes',
  'Kafka',
]

export function Skills() {
  const reduce = useReducedMotion()

  return (
    <section
      id="skills"
      className="overflow-hidden border-y border-white/8 bg-[#0d0f13] py-24 sm:py-32"
      aria-labelledby="skills-heading"
    >
      <div className="shell">
        <motion.div
          className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={reveal}>
            <p className="section-kicker">Technical stack</p>
            <h2
              id="skills-heading"
              className="mt-5 font-display text-5xl font-medium leading-[0.94] tracking-[-0.065em] sm:text-7xl"
            >
              Tools are choices.
              <br />
              Outcomes are the point.
            </h2>
          </motion.div>
          <motion.p
            className="max-w-sm text-sm leading-7 text-white/42"
            variants={reveal}
            custom={0.1}
          >
            A flexible toolkit for taking products from early architecture to
            production operation.
          </motion.p>
        </motion.div>

        <motion.ul
          className="mt-16 grid gap-px overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/10 sm:grid-cols-2"
          initial={reduce ? undefined : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[index]
            return (
              <motion.li
                key={group.title}
                className="group relative bg-[#0d0f13] p-6 transition duration-500 hover:bg-[#13161d] sm:p-8"
                variants={reveal}
                custom={index * 0.06}
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-electric transition group-hover:border-electric/35 group-hover:bg-electric group-hover:text-ink">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-xs text-white/20">{group.marker}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-medium tracking-[-0.04em]">
                  {group.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/35">
                  {group.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-semibold text-white/58 before:mr-2 before:text-acid before:content-['·']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>

      <div
        className="mt-24 -rotate-2 border-y border-acid/30 bg-acid py-4 text-ink"
        aria-hidden
      >
        <div className={`marquee-track flex ${reduce ? '' : ''}`}>
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center font-display text-xl font-bold tracking-[-0.03em] sm:text-2xl"
            >
              {item}
              <span className="mx-7 text-sm">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
