import { motion, useReducedMotion } from 'motion/react';
import { EXPERIENCES, FORMATIONS } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

export function ExperienceFormationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="parcours" className="py-20 lg:py-24 border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Expérience Section */}
          <div id="experience" className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
              05. Expérience
            </p>
            <TextReveal
              as="h2"
              text="Expérience analytique et réalisation produit"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-8"
            />

            <div className="space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={exp.role}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-white/10 bg-[#0B0B0B]/85 p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-white/10">
                    <span className="font-mono text-xs text-[#D4AF37] tabular-nums">
                      {exp.period}
                    </span>
                    <span className="text-xs text-[#9C9487]">{exp.context}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F5F2EC]">
                    {exp.role}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#B8B1A5] leading-relaxed">{exp.summary}</p>

                  <ul className="mt-4 space-y-2">
                    {exp.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#DFD9CE]">
                        <span
                          className="mt-2 h-1 w-1 rounded-full bg-[#D4AF37] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Formation Section */}
          <div id="formation" className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
              06. Formation académique
            </p>
            <TextReveal
              as="h2"
              text="Parcours universitaire"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-8"
            />

            <div className="rounded-2xl border border-white/10 bg-[#0B0B0B]/85 divide-y divide-white/10">
              {FORMATIONS.map((edu, idx) => (
                <motion.article
                  key={edu.degree}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono font-medium text-[#D4AF37] tabular-nums">
                      {edu.period}
                    </span>
                    <span className="text-[#9C9487]">{edu.level}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg sm:text-xl font-semibold text-[#F5F2EC] leading-snug">
                    {edu.degree}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#B8B1A5] leading-relaxed">{edu.focus}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
