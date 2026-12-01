import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TextReveal } from './TextReveal';

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Veuillez renseigner votre nom, votre adresse e-mail et votre message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#D4AF37] mb-3">
              07. Contact
            </p>
            <TextReveal
              as="h2"
              text="Échangeons autour de vos projets Data et IA"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
            />

            <p className="mt-5 text-base text-[#B8B1A5] leading-relaxed">
              Disponible pour des missions freelance de Business Analysis Data &amp; IA, des projets
              Vibe Coding ou des opportunités en alternance / stage de fin d’études Master 2 à
              Casablanca et à distance.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#D4AF37] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#9C9487]">Adresse</p>
                  <p className="text-sm font-medium text-[#F5F2EC] mt-0.5">{PROFILE.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-[#D4AF37] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#9C9487]">E-mail direct</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[#E8C872] hover:underline underline-offset-4 break-all"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 text-xs text-[#D6D0C4] hover:border-[#D4AF37]/60 hover:text-[#F5F2EC] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                          <span>Copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copier</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0B0B0B]/85 p-6 sm:p-8"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E8C872]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F2EC]">
                  Message préparé avec succès
                </h3>
                <p className="text-sm text-[#B8B1A5] max-w-md mx-auto leading-relaxed">
                  Merci {name}. Vous pouvez envoyer directement votre demande via votre client mail
                  ou réinitialiser le formulaire.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      subject || `Contact Portfolio — ${name}`
                    )}&body=${encodeURIComponent(
                      `Nom: ${name}\nEmail: ${email}\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#E8C872] transition-colors"
                  >
                    <span>Ouvrir dans votre messagerie</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-[#D6D0C4] hover:text-[#F5F2EC] transition-colors cursor-pointer"
                  >
                    Nouveau message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#D6D0C4] mb-2"
                    >
                      Nom complet
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      required
                      className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EC] placeholder:text-[#70695E] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#D6D0C4] mb-2"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@entreprise.com"
                      required
                      className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EC] placeholder:text-[#70695E] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#D6D0C4] mb-2"
                  >
                    Objet de la demande
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Mission Business Analyste Data & IA, Projet Vibe Coding..."
                    className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EC] placeholder:text-[#70695E] focus:border-[#D4AF37] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D6D0C4] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez votre besoin, vos objectifs data ou votre projet web/IA..."
                    required
                    className="w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EC] placeholder:text-[#70695E] focus:border-[#D4AF37] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#F59E0B]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#E8C872] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EB]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Envoyer le message</span>
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-xs text-[#9C9487] hover:text-[#E8C872] transition-colors"
                  >
                    Ou écrire directement par e-mail
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
