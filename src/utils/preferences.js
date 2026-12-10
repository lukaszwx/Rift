import { detectLanguage } from '../i18n/index.js';
export const preferenceKey = 'rift-preferences';

export function normalizePreferences(stored = {}, language = 'en') {
  const preferences = { lang: detectLanguage(language), motion: 'full', audio: false, volume: 35, cursor: true, character: true };
  if (!stored || typeof stored !== 'object') return preferences;
  if (['pt', 'en'].includes(stored.lang)) preferences.lang = stored.lang;
  // Aceita preferências criadas pelas versões anteriores do protótipo.
  const legacyMotion = { system: 'balanced', reduced: 'balanced', off: 'minimal' };
  const motion = legacyMotion[stored.motion] ?? stored.motion;
  if (['full', 'balanced', 'minimal'].includes(motion)) preferences.motion = motion;
  for (const key of ['audio', 'cursor', 'character']) {
    if (typeof stored[key] === 'boolean') preferences[key] = stored[key];
  }
  if (Number.isFinite(stored.volume)) preferences.volume = Math.max(0, Math.min(100, stored.volume));
  return preferences;
}

export function loadPreferences(storage, language) {
  try { return normalizePreferences(JSON.parse(storage.getItem(preferenceKey)), language); }
  catch { return normalizePreferences({}, language); }
}

export function savePreferences(storage, preferences) {
  try { storage.setItem(preferenceKey, JSON.stringify(preferences)); } catch {}
}

export const motionLevel = (preference, systemReduced) => systemReduced ? 'minimal' : preference;
