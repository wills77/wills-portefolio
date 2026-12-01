import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { VIBE_CODING_PILLARS } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

export function AiVibeCodingSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(VIBE_CODING_PILLARS[0].id);

  const activePillar =
    VIBE_CODING_PILLARS.find((pillar) => pillar.id === activeId) || VIBE_CODING_PILLARS[0];

  const iconMap: Record<string, typeof Cpu> = {
    'cadrage-ia': Cpu,
    'vibe-coding': Sparkles,
    'data-decision': Layers,
  };

  const ActiveIcon = iconMap[activePillar.id] || Cpu;

  return (
    <section id="ia-vibe-coding" className="py-20 lg:py-24 border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
              02. Spécialisation
            </p>
            <TextReveal
              as="h2"
              text="Intelligence Artificielle et Vibe Coding"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
            />
          </div>
          <p className="text-sm sm:text-base text-[#B8B1A5] max-w-md leading-relaxed">
            Une méthode hybride qui unit le cadrage Business Analyste à la vélocité d’exécution des
            modèles IA pour livrer des produits prêts pour la production.
          </p>
        </div>

        {/* Interactive Pillar Tabs */}
        <div
          role="tablist"
          aria-label="Piliers Intelligence Artificielle et Vibe Coding"
          className="flex flex-wrap gap-2 p-1.5 rounded-xl border border-white/10 bg-[#0B0B0B]/90 w-full sm:w-fit mb-8"
        >
          {VIBE_CODING_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(pillar.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                    : 'text-[#B8B1A5] hover:text-[#F5F2EC]'
                }`}
              >
                {pillar.index}. {pillar.title}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detail Panel */}
        <motion.div
          key={activePillar.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-white/10 bg-[#0B0B0B]/85 p-6 sm:p-10"
        >
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono text-[#D4AF37] mb-4">
                <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                <span>Axe {activePillar.index}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EC] leading-snug">
                {activePillar.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#E8C872]">{activePillar.subtitle}</p>
              <p className="mt-4 text-sm sm:text-base text-[#C7C1B6] leading-relaxed">
                {activePillar.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10">
              <p className="text-xs font-medium text-[#9C9487]">Livrable type</p>
              <p className="mt-1 text-sm text-[#F5F2EC] font-medium">{activePillar.deliverable}</p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-4">
              {activePillar.workflowSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111111]/90 p-5"
                >
                  <span className="font-mono text-sm font-medium text-[#D4AF37] tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#F5F2EC]">
                        {item.step}
                      </h4>
                      <ArrowRight className="h-4 w-4 text-[#9C9487] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 text-sm text-[#B8B1A5] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
