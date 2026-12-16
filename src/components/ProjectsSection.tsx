import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROFILE, ProjectItem, VERCEL_PROJECTS } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

type CategoryFilter = 'Tous' | 'IA & Business' | 'E-Commerce & Web';

function HotelStrongArtwork() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#14110B] via-[#0B0B0B] to-[#1C160C] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 400 280"
        className="w-full h-full max-w-[340px] opacity-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hotelGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D2" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C89B3C" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <rect
          x="36"
          y="36"
          width="328"
          height="208"
          rx="8"
          fill="none"
          stroke="url(#hotelGold)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          d="M90 220 V95 C90 65 130 55 160 55 H240 C270 55 310 65 310 95 V220"
          fill="none"
          stroke="url(#hotelGold)"
          strokeWidth="1.4"
        />
        <line x1="65" y1="220" x2="335" y2="220" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.6" />
        <rect x="135" y="105" width="48" height="72" rx="24" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.65" />
        <rect x="217" y="105" width="48" height="72" rx="24" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="200" y1="55" x2="200" y2="220" stroke="#D4AF37" strokeWidth="0.75" strokeOpacity="0.35" />
        <text
          x="200"
          y="206"
          textAnchor="middle"
          fill="#E8C872"
          fontSize="11"
          letterSpacing="5"
          fontFamily="Outfit, sans-serif"
        >
          HOTEL STRONG
        </text>
      </svg>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!project.image || imgFailed) {
    if (project.id === 'hotel-strong') {
      return <HotelStrongArtwork />;
    }
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#15120C] via-[#0C0C0C] to-[#19150D] flex items-center justify-center p-6 text-center">
        <div>
          <span className="font-display text-xl font-semibold text-[#E8C872]">
            {project.name}
          </span>
          <p className="mt-1 text-xs text-[#9C9487]">{project.stack}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`Aperçu visuel du projet ${project.name}`}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<CategoryFilter>('Tous');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filters: CategoryFilter[] = ['Tous', 'IA & Business', 'E-Commerce & Web'];

  const visibleProjects =
    filter === 'Tous'
      ? VERCEL_PROJECTS
      : VERCEL_PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projets" className="py-20 lg:py-24 border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
              04. Réalisations · GitHub ({PROFILE.githubUsername})
            </p>
            <TextReveal
              as="h2"
              text="Réalisations en ligne issues de mes dépôts GitHub"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
            />
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#E8C872] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Voir tous les dépôts sur GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-white/10 bg-[#0B0B0B]/90 w-full sm:w-fit mb-10">
          {filters.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  active
                    ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                    : 'text-[#B8B1A5] hover:text-[#F5F2EC]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Bento Grid of Vercel-Deployed GitHub Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const isFeatured = project.featured && filter === 'Tous';
            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-2xl border border-white/10 bg-[#0B0B0B]/90 overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[#D4AF37]/50 ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                {/* Project Visual */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Ouvrir les détails du projet ${project.name}`}
                  className={`relative w-full overflow-hidden bg-[#0E0E0E] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <ProjectVisual project={project} />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80"
                    aria-hidden="true"
                  />
                </button>

                {/* Project Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9487]">
                      <span className="text-[#D4AF37] font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.stack}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold text-[#F5F2EC]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:text-[#E8C872] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                      >
                        {project.name}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#B8B1A5] leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  {/* Direct Action Links */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    {project.vercelUrl && (
                      <a
                        href={project.vercelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E8C872] hover:text-[#FFF8EB] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Voir le site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#B8B1A5] hover:text-[#F5F2EC] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-medium text-[#D6D0C4] hover:text-[#E8C872] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Détails
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal / Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0B0B] text-[#F5F2EC]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fermer la fenêtre du projet"
                className="absolute right-4 top-4 z-10 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#050505]/90 p-2 text-[#F5F2EC] hover:border-[#D4AF37] hover:text-[#E8C872] transition-colors min-h-[40px] min-w-[40px] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E0E0E] border-b border-white/10">
                <ProjectVisual project={selectedProject} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9487]">
                  <span className="text-[#D4AF37] font-medium">{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.stack}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EC]"
                >
                  {selectedProject.name}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#C7C1B6] leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-[#111111] p-5">
                  <p className="text-xs font-medium text-[#D4AF37]">Approche Business &amp; Data</p>
                  <p className="mt-1.5 text-sm text-[#E5DFD3] leading-relaxed">
                    {selectedProject.analysisImpact}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {selectedProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#D6D0C4]">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {selectedProject.vercelUrl && (
                    <a
                      href={selectedProject.vercelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#E8C872] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Visiter le site en ligne</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F5F2EC] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Voir sur GitHub</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
