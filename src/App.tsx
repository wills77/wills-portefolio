/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AiVibeCodingSection } from './components/AiVibeCodingSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceFormationSection } from './components/ExperienceFormationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [bgError, setBgError] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-[#F5F2EC] overflow-x-clip">
        {/* 8-second golden circle preloader */}
        {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

        {/* Fixed Atmospheric Background Image with Contrast Scrim */}
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
          {!bgError && (
            <img
              src={PROFILE.backgroundImage}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgError(true)}
              className="h-full w-full object-cover opacity-30"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/85 via-[#050505]/80 to-[#050505]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_55%)]" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <HeroSection />
            <AboutSection />
            <AiVibeCodingSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceFormationSection />
            <ContactSection />
          </main>

          <footer className="border-t border-white/10 bg-[#050505]/90 py-8">
            <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 text-xs text-[#9C9487]">
              <p>
                © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.city}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a href="#accueil" className="hover:text-[#F5F2EC] transition-colors">
                  Haut de page
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8C872] transition-colors"
                >
                  GitHub ({PROFILE.githubUsername})
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#E8C872] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}
