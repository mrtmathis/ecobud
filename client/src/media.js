import { useEffect, useState } from 'react';

// Phones get portrait videos, wider screens the landscape ones
export const NARROW = '(max-width: 640px)';
export const REDUCED = '(prefers-reduced-motion: reduce)';

// True while the media query matches, updated when the screen or the setting changes
export function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatch(list.matches);
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return match;
}

// Current theme and language, used to pick the matching video files
export function videoVariant(i18n) {
  const skin = document.documentElement.dataset.skin || 'ticket';
  const lang = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr';
  return `${skin}-${lang}`;
}
