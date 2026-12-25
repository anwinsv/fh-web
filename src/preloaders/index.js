// src/preloaders/index.js – the one place you change to swap preloaders.
import Preloader from '../components/Preloader';             // existing preloader (spreading firelight) – keep untouched
import PreloaderSplit from '../components/PreloaderSplit';   // Preloader C (split reveal) – keep untouched
import PreloaderRise from '../components/PreloaderRise';     // Preloader (vertical rise) – keep untouched
import PreloaderLoad from '../components/PreloaderLoad';     // new Preloader (progress bar split to Header & Hero)

export const PRELOADERS = {
  flame: Preloader,
  split: PreloaderSplit,
  rise: PreloaderRise,
  load: PreloaderLoad,
};

// Swap by changing this string, or by setting VITE_PRELOADER=flame|split|rise|load in .env,
// or at runtime with ?preloader=flame|split|rise|load in the URL (handy for comparing).
const fromUrl =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('preloader')
    : null;
const fromEnv = import.meta.env.VITE_PRELOADER;

export const ACTIVE_PRELOADER =
  (fromUrl && PRELOADERS[fromUrl] && fromUrl) ||
  (fromEnv && PRELOADERS[fromEnv] && fromEnv) ||
  'load';

export const ActivePreloader = PRELOADERS[ACTIVE_PRELOADER] || PreloaderLoad;
