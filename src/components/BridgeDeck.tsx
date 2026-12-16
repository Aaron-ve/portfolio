import { ExternalLink, MapPin } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import type { Locale } from '../data/starshipData';
import { ProjectIntakeForm } from './ProjectIntakeForm';

interface BridgeDeckProps {
  locale: Locale;
}

export function BridgeDeck({ locale }: BridgeDeckProps) {
  const fullRole =
    locale === 'en' ? 'Ethiopian Full Stack Developer' : 'Développeur Full Stack Éthiopien';
  const [typedLength, setTypedLength] = useState(0);
  const [showSocials, setShowSocials] = useState(false);
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    setTypedLength(0);
    const interval = setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= fullRole.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 52);
    return () => clearInterval(interval);
  }, [fullRole]);

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPortraitTilt({ rx: y * -8, ry: x * 8 });
  };

  const splitIndex =
    locale === 'en' ? 'Ethiopian Full Stack'.length : 'Développeur Full Stack'.length;
  const currentText = fullRole.slice(0, typedLength);
  const line1 = currentText.slice(0, splitIndex);
  const line2 = currentText.slice(splitIndex).trimStart();

  return (
    <div className="blueprint-grid relative min-h-screen pt-24 pb-24 lg:pt-20">
      <div className="blueprint-crosshairs pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 animate-deck-enter">
        <div className="text-center">
          <h1 className="font-editorial text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Contact
          </h1>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-950/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-sky-200">
            <span>✦</span>
            <span>{locale === 'en' ? 'BRIDGE' : 'PASSERELLE'}</span>
          </div>
        </div>

        <div className="mt-14 grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="min-h-[96px] font-editorial text-4xl font-semibold leading-[1.06] sm:min-h-[112px] sm:text-6xl">
              <div className="text-sky-400">{line1}</div>
              <div className="text-white">
                {line2}
                <span className="ml-0.5 inline-block h-8 w-0.5 animate-pulse bg-sky-400 align-middle sm:h-10" />
              </div>
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>@BASED IN PARIS</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {locale === 'en'
                ? "I build web products with real utility — from quick SaaS to internal tools that transform a team's daily workflow. I have a thing for clean code and interfaces that speak for themselves."
                : 'Je conçois des produits web utiles — du SaaS rapide aux outils internes qui transforment le quotidien d’une équipe. J’attache une grande importance au code propre et aux interfaces claires.'}
            </p>

            <blockquote className="mt-4 border-l-2 border-sky-400/50 pl-3 font-editorial text-base italic text-slate-300">
              {locale === 'en'
                ? '"We live in a formidable era for tech and programming — what will I build next?"'
                : '« Nous vivons une époque formidable pour la tech et la programmation — que vais-je construire ensuite ? »'}
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowSocials((prev) => !prev)}
                className="rounded-lg border border-slate-700 bg-slate-900/90 px-4 py-2.5 font-mono text-xs tracking-wider text-white transition hover:border-sky-400/60"
              >
                {locale === 'en' ? 'SOCIAL NETWORKS' : 'RÉSEAUX SOCIAUX'}
              </button>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {locale === 'en' ? 'Reply within 24h' : 'Réponse sous 24h'}
              </span>
            </div>

            {showSocials && (
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'sadoukas.com', href: 'https://www.sadoukas.com/en' },
                  { label: 'Linktree (@sadoukas)', href: 'https://linktr.ee/sadoukas' },
                  { label: 'Profile Links', href: 'https://linktr.ee/massinissasadekakli' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-950/50 px-3 py-1.5 font-mono text-xs text-sky-200 hover:border-sky-400"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-6">
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setPortraitTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(900px) rotateX(${portraitTilt.rx}deg) rotateY(${portraitTilt.ry}deg)`,
              }}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-2 shadow-[0_0_55px_rgba(56,189,248,0.14)] transition-transform duration-200 ease-out"
            >
              <img
                src="/images/captain-portrait.jpg"
                alt="AKLI Massinissa Sadek (Sadoukas)"
                className="aspect-[4/3] w-full rounded-xl object-cover object-top"
              />
            </div>
          </div>
        </div>

        <ProjectIntakeForm locale={locale} />
      </div>
    </div>
  );
}
