// src/preloaders/index.js – the one place you change to swap preloaders.
import Preloader from '../components/Preloader';             // existing preloader (spreading firelight) – keep untouched
import PreloaderSplit from '../components/PreloaderSplit';   // new Preloader C (split reveal)

export const PRELOADERS = {
  flame: Preloader,
  split: PreloaderSplit,
};

// Swap by changing this string, or by setting VITE_PRELOADER=flame|split in .env,
// or at runtime with ?preloader=flame|split in the URL (handy for comparing).
const fromUrl =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('preloader')
    : null;
const fromEnv = import.meta.env.VITE_PRELOADER;

export const ACTIVE_PRELOADER =
  (fromUrl && PRELOADERS[fromUrl] && fromUrl) ||
  (fromEnv && PRELOADERS[fromEnv] && fromEnv) ||
  'split';

export const ActivePreloader = PRELOADERS[ACTIVE_PRELOADER] || PreloaderSplit;
