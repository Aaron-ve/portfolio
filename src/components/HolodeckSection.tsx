import { ArrowRight, Cpu, GitBranch, Play, ShieldCheck, Terminal as TerminalIcon } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  LOG_ENTRIES,
  MISSIONS,
  SHIP_META,
  SKILL_DOMAINS,
  TOPOLOGY_FLOWS,
  UI_COPY,
  type Locale,
  type ShipMode,
} from '../data/portfolioData';

export type HolodeckTab = 'matrix' | 'terminal' | 'topology';

interface HolodeckSectionProps {
  locale: Locale;
  activeTab: HolodeckTab;
  onChangeTab: (tab: HolodeckTab) => void;
  onChangeLocale: (locale: Locale) => void;
  onChangeMode: (mode: ShipMode) => void;
}

interface TerminalLine {
  id: number;
  kind: 'input' | 'output';
  text: string;
}

export function HolodeckSection({
  locale,
  activeTab,
  onChangeTab,
  onChangeLocale,
  onChangeMode,
}: HolodeckSectionProps) {
  const copy = UI_COPY[locale].holodeck;
  const [selectedDomainId, setSelectedDomainId] = useState(SKILL_DOMAINS[0].id);
  const [selectedFlowId, setSelectedFlowId] = useState(TOPOLOGY_FLOWS[0].id);
  const [activeNodeStep, setActiveNodeStep] = useState(0);

  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { id: 1, kind: 'output', text: copy.terminalWelcome },
  ]);

  const selectedDomain = SKILL_DOMAINS.find((d) => d.id === selectedDomainId) ?? SKILL_DOMAINS[0];
  const selectedFlow = TOPOLOGY_FLOWS.find((f) => f.id === selectedFlowId) ?? TOPOLOGY_FLOWS[0];

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    if (cmd === 'clear') {
      setHistory([{ id: Date.now(), kind: 'output', text: copy.terminalWelcome }]);
      setCmdInput('');
      return;
    }

    let response = '';
    if (cmd === 'help') {
      response =
        'Available commands: whoami | missions | stack | log | security | status | lang en | lang fr | mode warp | mode tactical | mode standard | clear';
    } else if (cmd === 'whoami') {
      response = `${SHIP_META.captain} (@${SHIP_META.handle}) — Full Stack Web & Mobile Engineer • ${SHIP_META.location[locale]}`;
    } else if (cmd === 'missions') {
      response = MISSIONS.map((m) => `• ${m.name} (${m.platformLabel}) — ${m.tagline[locale]}`).join('\n');
    } else if (cmd === 'stack') {
      response = SKILL_DOMAINS.map(
        (d) => `• ${d.title[locale]}: ${d.items.map((i) => i.name).join(', ')}`
      ).join('\n');
    } else if (cmd === 'log') {
      response = LOG_ENTRIES.map(
        (l) => `• [${l.period[locale]}] ${l.role[locale]} — ${l.summary[locale]}`
      ).join('\n');
    } else if (cmd === 'security') {
      response =
        'SECURITY POSTURE: Row Level Security (RLS) enforced on multi-tenant Postgres tables, role-isolated JWT claims, OWASP hygiene & least-privilege API gateways.';
    } else if (cmd === 'status') {
      response = `${SHIP_META.vessel} (${SHIP_META.registry}) — All 5 decks online. Open to Full-Stack / Mobile / AI opportunities & apprenticeships.`;
    } else if (cmd === 'lang fr') {
      onChangeLocale('fr');
      response = 'Langue basculée vers FR (Français).';
    } else if (cmd === 'lang en') {
      onChangeLocale('en');
      response = 'Language switched to EN (English).';
    } else if (cmd === 'mode warp') {
      onChangeMode('warp');
      response = 'Warp Core engaged. Starfield velocity increased.';
    } else if (cmd === 'mode tactical') {
      onChangeMode('tactical');
      response = 'Tactical Alert mode active.';
    } else if (cmd === 'mode standard') {
      onChangeMode('standard');
      response = 'Standard Ops restored.';
    } else {
      response = `Unknown command "${trimmed}". Type "help" for available commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { id: Date.now(), kind: 'input', text: `sadoukas@uss-fullstack:~$ ${trimmed}` },
      { id: Date.now() + 1, kind: 'output', text: response },
    ]);
    setCmdInput('');
  };

  const handleTerminalSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(cmdInput);
  };

  const quickMacros = ['whoami', 'missions', 'stack', 'security', 'mode warp', 'clear'];

  return (
    <section id="holodeck" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            {(
              [
                { id: 'matrix', label: copy.domainsTab, icon: Cpu },
                { id: 'terminal', label: copy.terminalTab, icon: TerminalIcon },
                { id: 'topology', label: copy.topologyTab, icon: GitBranch },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'bg-sky-400 font-semibold text-slate-950'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Technical Matrix */}
        {activeTab === 'matrix' && (
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {SKILL_DOMAINS.map((domain) => {
                const active = domain.id === selectedDomain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setSelectedDomainId(domain.id)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      active
                        ? 'hull-panel accent-border bg-sky-400/10'
                        : 'border-slate-800/90 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-semibold text-white">
                        {domain.title[locale]}
                      </span>
                      <span className="font-mono text-xs accent-text">{domain.readiness}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300 transition-all duration-500"
                        style={{ width: `${domain.readiness}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="hull-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider accent-text">
                    {copy.readinessLabel}: {selectedDomain.readiness}%
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {selectedDomain.title[locale]}
                  </h3>
                </div>
                <ShieldCheck className="h-6 w-6 text-emerald-400" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedDomain.subtitle[locale]}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {selectedDomain.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-sky-400/40"
                  >
                    <div className="font-display text-sm font-semibold text-white">{item.name}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {item.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive Ship Terminal */}
        {activeTab === 'terminal' && (
          <div className="hull-panel mt-10 overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  holodeck@uss-fullstack:~
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickMacros.map((macro) => (
                  <button
                    key={macro}
                    type="button"
                    onClick={() => executeCommand(macro)}
                    className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                  >
                    {macro}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-80 space-y-2.5 overflow-y-auto bg-[#03050a] p-5 font-mono text-xs">
              {history.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words leading-relaxed ${
                    line.kind === 'input' ? 'text-sky-300' : 'text-slate-300'
                  }`}
                >
                  {line.text}
                </pre>
              ))}
            </div>

            <form
              onSubmit={handleTerminalSubmit}
              className="flex items-center gap-2 border-t border-slate-800 bg-slate-950/90 px-4 py-3"
            >
              <span className="font-mono text-xs text-emerald-400">$</span>
              <input
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder={copy.terminalPlaceholder}
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-sky-400 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                <Play className="h-3 w-3" />
                <span>{copy.runLabel}</span>
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Interactive Architecture Topology */}
        {activeTab === 'topology' && (
          <div className="hull-panel mt-10 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {copy.topologySelect}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {selectedFlow.name[locale]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {TOPOLOGY_FLOWS.map((flow) => (
                  <button
                    key={flow.id}
                    type="button"
                    onClick={() => {
                      setSelectedFlowId(flow.id);
                      setActiveNodeStep(0);
                    }}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      flow.id === selectedFlow.id
                        ? 'accent-border accent-bg-soft accent-text'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {flow.id}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-300">{selectedFlow.description[locale]}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {selectedFlow.nodes.map((node, index) => {
                const active = activeNodeStep === index;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeStep(index)}
                    className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                      active
                        ? 'border-sky-400 bg-sky-400/10 shadow-lg shadow-sky-500/10'
                        : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-slate-400">NODE 0{index + 1}</span>
                      {index < selectedFlow.nodes.length - 1 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 text-slate-600 lg:block" />
                      )}
                    </div>
                    <div className="mt-3 font-display text-sm font-semibold text-white">
                      {node.label}
                    </div>
                    <div className="mt-1 font-mono text-[11px] accent-text">{node.sub[locale]}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
