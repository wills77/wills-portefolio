import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <section id="accueil" className="relative pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium text-[#D4AF37] tracking-wide mb-5 flex items-center gap-2"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{PROFILE.city}</span>
                <span aria-hidden="true">·</span>
                <span>Business Analyste Data & IA · Freelance</span>
              </motion.p>

              <TextReveal
                as="h1"
                text={`${PROFILE.firstName} ${PROFILE.lastName}`}
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08]"
              />

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-lg sm:text-xl font-medium text-[#EFEAE1] leading-snug max-w-2xl"
              >
                {PROFILE.title} &amp; étudiant en Master 2 Big Data et Intelligence Artificielle.
              </motion.p>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-base text-[#B8B1A5] leading-relaxed max-w-xl"
              >
                Je transforme les problématiques métier complexes en indicateurs décisionnels fiables
                et en produits numériques propulsés par l’Intelligence Artificielle et le Vibe
                Coding.
              </motion.p>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#E8C872] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EB]"
              >
                <span>Découvrir mes projets</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#F5F2EC] hover:border-[#D4AF37]/60 hover:text-[#E8C872] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>GitHub ({PROFILE.githubUsername})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={`Portrait professionnel de ${PROFILE.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-[50%_72%] lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14120E] via-[#0B0B0B] to-[#1A150B] p-8 text-center">
                  <span className="font-display text-3xl font-semibold text-[#D4AF37]">
                    {PROFILE.firstName.charAt(0)}
                    {PROFILE.lastName.charAt(0)}
                  </span>
                  <p className="mt-3 text-sm text-[#B8B1A5]">{PROFILE.fullName}</p>
                </div>
              )}

              {/* Measured scrim for caption legibility */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505]/90 via-[#050505]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#F5F2EC]">{PROFILE.fullName}</p>
                  <p className="text-xs text-[#D6D0C4] mt-0.5">{PROFILE.diploma}</p>
                </div>
                <span className="font-mono text-xs text-[#D4AF37] tabular-nums">2026</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip below Hero split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-white/10 py-7">
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <span className="font-mono text-2xl sm:text-3xl font-medium text-[#E8C872] tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1.5 text-xs sm:text-sm text-[#B8B1A5] leading-snug">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        className="mt-12 overflow-hidden border-b border-white/10 py-3 bg-[#080808]/60"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-medium tracking-widest text-[#9C9487]">
          <span className="mx-6">
            Business Intelligence · Big Data · Intelligence Artificielle · Vibe Coding ·
            Casablanca, Maroc ·
          </span>
          <span className="mx-6">
            Business Intelligence · Big Data · Intelligence Artificielle · Vibe Coding ·
            Casablanca, Maroc ·
          </span>
        </div>
      </div>
    </section>
  );
}
