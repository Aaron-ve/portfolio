import { useCallback, useEffect, useState } from 'react';
import type { EngineeringProject, TechCategoryKey, TechStackItem } from '../data/starshipData';

export interface ProjectStackOverride {
  selectedIds: Partial<Record<TechCategoryKey, string[]>>;
  liveDemoUrl?: string;
  githubUrl?: string;
}

const STORAGE_KEY = 'aron_portfolio_stack_overrides_v1';
const SYNC_EVENT = 'aron-stack-overrides-updated';

export function loadStackOverrides(): Record<string, ProjectStackOverride> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ProjectStackOverride>;
  } catch {
    return {};
  }
}

export function saveProjectStackOverride(projectId: string, next: ProjectStackOverride): void {
  const all = loadStackOverrides();
  all[projectId] = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore quota errors cleanly
  }
  window.dispatchEvent(new CustomEvent(SYNC_EVENT));
}

export function resolveProjectTechGroups(
  project: EngineeringProject,
  override?: ProjectStackOverride
): {
  groups: Record<TechCategoryKey, TechStackItem[]>;
  isConfirmed: boolean;
  liveDemoUrl: string;
  githubUrl: string;
} {
  if (project.stackVerification === 'verified') {
    return {
      groups: project.techGroups,
      isConfirmed: true,
      liveDemoUrl: project.liveDemoUrl ?? '',
      githubUrl: project.githubUrl ?? '',
    };
  }

  const candidateGroups = project.candidateOptions;
  const sel = override?.selectedIds ?? {};
  const resolved: Record<TechCategoryKey, TechStackItem[]> = {
    languages: project.techGroups.languages,
    frontend: project.techGroups.frontend,
    backend: project.techGroups.backend,
    database: project.techGroups.database,
    integrations: project.techGroups.integrations,
    tools: project.techGroups.tools,
  };

  let customizedAny = false;
  (Object.keys(resolved) as TechCategoryKey[]).forEach((cat) => {
    const chosen = sel[cat];
    const pool = candidateGroups?.[cat];
    if (chosen && chosen.length > 0 && pool) {
      const matched = pool
        .filter((item) => chosen.includes(item.id))
        .map((item) => ({ ...item, confirmed: true }));
      if (matched.length > 0) {
        resolved[cat] = matched;
        customizedAny = true;
      }
    }
  });

  return {
    groups: resolved,
    isConfirmed: customizedAny,
    liveDemoUrl: override?.liveDemoUrl ?? project.liveDemoUrl ?? '',
    githubUrl: override?.githubUrl ?? project.githubUrl ?? '',
  };
}

export function useProjectOverrides() {
  const [overrides, setOverrides] = useState<Record<string, ProjectStackOverride>>(() =>
    loadStackOverrides()
  );

  useEffect(() => {
    const refresh = () => setOverrides(loadStackOverrides());
    window.addEventListener(SYNC_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(SYNC_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const updateOverride = useCallback((projectId: string, next: ProjectStackOverride) => {
    saveProjectStackOverride(projectId, next);
  }, []);

  return { overrides, updateOverride };
}
