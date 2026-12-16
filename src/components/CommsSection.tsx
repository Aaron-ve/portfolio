import { CheckCircle2, ExternalLink, MapPin, Radio, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SHIP_META, UI_COPY, type Locale } from '../data/portfolioData';

interface CommsSectionProps {
  locale: Locale;
}

export function CommsSection({ locale }: CommsSectionProps) {
  const copy = UI_COPY[locale].comms;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Full-Stack / Mobile Project');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  const channels = [
    {
      label: 'Official Portfolio',
      value: 'sadoukas.com/en',
      href: SHIP_META.links.website,
    },
    {
      label: 'Linktree Hub (@sadoukas)',
      value: 'linktr.ee/sadoukas',
      href: SHIP_META.links.linktree,
    },
    {
      label: 'Profile Links',
      value: 'linktr.ee/massinissasadekakli',
      href: SHIP_META.links.linktreeFull,
    },
  ];

  return (
    <section id="comms" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold tracking-widest accent-text">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="hull-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-start justify-center py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {copy.formSentTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{copy.formSentDesc}</p>
                <div className="mt-4 w-full rounded-xl border border-slate-800 bg-slate-950/70 p-4 font-mono text-xs text-slate-300">
                  <div>FROM: {name} &lt;{email}&gt;</div>
                  <div className="mt-1">TOPIC: {subject}</div>
                  <div className="mt-1 text-slate-400">PAYLOAD: {message}</div>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-sky-400/50"
                >
                  {copy.formReset}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-slate-300">
                      {copy.formName}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jean-Luc Picard"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-slate-300">
                      {copy.formEmail}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@company.com"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs text-slate-300">
                    {copy.formSubject}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  >
                    <option value="Full-Stack / Mobile Project">Full-Stack / Mobile Project</option>
                    <option value="Apprenticeship / Engineering Role">
                      Apprenticeship / Engineering Role
                    </option>
                    <option value="AI & Process Automation">AI & Process Automation</option>
                    <option value="UI/UX & Product Architecture">UI/UX & Product Architecture</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs text-slate-300">
                    {copy.formMessage}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      locale === 'en'
                        ? 'Describe your mission scope, timeline, or engineering opportunity...'
                        : 'Décrivez votre projet, vos délais ou votre opportunité...'
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-300"
                >
                  <Send className="h-4 w-4" />
                  <span>{copy.formSend}</span>
                </button>
              </form>
            )}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="hull-panel rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 accent-text" />
                <h3 className="font-display text-lg font-bold text-white">{copy.channelsTitle}</h3>
              </div>

              <div className="mt-4 space-y-3">
                {channels.map((ch) => (
                  <a
                    key={ch.href}
                    href={ch.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 transition hover:border-sky-400/50"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase text-slate-400">
                        {ch.label}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-medium text-slate-100 group-hover:text-sky-300">
                        {ch.value}
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-sky-300" />
                  </a>
                ))}
              </div>
            </div>

            <div className="hull-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>{SHIP_META.location[locale]}</span>
              </div>
              <p className="mt-2 font-mono text-xs text-slate-400">
                {locale === 'en'
                  ? 'Bilingual EN / FR • Available for Paris-based & remote engineering collaborations.'
                  : 'Bilingue FR / EN • Disponible en région parisienne et en télétravail.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
