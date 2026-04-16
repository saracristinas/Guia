const STORAGE_KEY = 'direcionamento_progress';

export function getProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch { return {}; }
}

export function setModuleProgress(moduleId, data) {
  const progress = getProgress();
  progress[moduleId] = { ...progress[moduleId], ...data };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent('progress-updated'));
}

export function toggleChecklist(moduleId, itemId) {
  const progress = getProgress();
  if (!progress[moduleId]) progress[moduleId] = {};
  if (!progress[moduleId].checklist) progress[moduleId].checklist = {};
  progress[moduleId].checklist[itemId] = !progress[moduleId].checklist[itemId];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new CustomEvent('progress-updated'));
  return progress[moduleId].checklist[itemId];
}

export function getModuleChecklist(moduleId) {
  return getProgress()[moduleId]?.checklist || {};
}

export function markModuleVisited(moduleId) {
  setModuleProgress(moduleId, { visited: true, lastVisit: Date.now() });
}

export function getOverallProgress(totalModules = 14) {
  const progress = getProgress();
  const concluded = Object.values(progress).filter(m => m.concluido).length;
  return Math.round((concluded / totalModules) * 100);
}

export function getChecklistProgress(moduleId, totalItems) {
  const checklist = getModuleChecklist(moduleId);
  const done = Object.values(checklist).filter(Boolean).length;
  return totalItems > 0 ? Math.round((done / totalItems) * 100) : 0;
}
