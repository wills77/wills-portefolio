import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  const identityRows = [
    { label: 'Nom complet', value: `${PROFILE.firstName} ${PROFILE.lastName}` },
    { label: 'Fonction actuelle', value: 'Business Analyste Data & IA junior · Freelance' },
    { label: 'Diplôme & Cursus', value: 'Master Big Data & Intelligence Artificielle (Master 2)' },
    { label: 'Localisation', value: PROFILE.address },
    { label: 'Contact direct', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  ];

  return (
    <section id="apropos" className="py-20 lg:py-24 border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
              01. À propos
            </p>
            <TextReveal
              as="h2"
              text="Relier l’analyse business rigoureuse à l’exécution Data et IA"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
            />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 space-y-4 text-base text-[#C7C1B6] leading-relaxed"
            >
              <p>
                Basé à Casablanca, j’évolue à la croisée de l’analyse métier, de l’ingénierie Big
                Data et du développement produit assisté par Intelligence Artificielle. Mon parcours
                en informatique de gestion puis en développement web et mobile me permet de
                dialoguer autant avec les directions métier qu’avec les architectures techniques.
              </p>
              <p>
                En parallèle de mon Master 2 en Big Data et Intelligence Artificielle, j’accompagne
                des clients en freelance pour structurer leurs données, concevoir des tableaux de
                bord pertinents et déployer rapidement des applications web et IA opérationnelles.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0B0B0B]/85 p-6 sm:p-8"
          >
            <h3 className="font-display text-lg font-semibold text-[#F5F2EC] pb-4 border-b border-white/10">
              Fiche de profil &amp; coordonnées
            </h3>

            <dl className="divide-y divide-white/10">
              {identityRows.map((row) => (
                <div
                  key={row.label}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-6"
                >
                  <dt className="text-xs font-medium text-[#9C9487] shrink-0">{row.label}</dt>
                  <dd className="text-sm font-medium text-[#F5F2EC] sm:text-right break-words">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="text-[#E8C872] hover:underline underline-offset-4"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
