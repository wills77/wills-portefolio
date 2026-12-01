import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="competences" className="py-20 lg:py-24 border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
            03. Compétences
          </p>
          <TextReveal
            as="h2"
            text="Savoir-faire analytique, technique et décisionnel"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.article
              key={group.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-white/10 bg-[#0B0B0B]/85 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                  <h3 className="font-display text-xl font-semibold text-[#F5F2EC]">
                    {group.index}. {group.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#B8B1A5] leading-relaxed">{group.description}</p>

                <ul className="mt-6 divide-y divide-white/[0.07]">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 text-sm text-[#E5DFD3] flex items-center justify-between gap-3"
                    >
                      <span>{item}</span>
                      <span className="h-1 w-1 rounded-full bg-[#D4AF37]/70 shrink-0" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
