import { createIcons, ArrowUpRight, ArrowRight, ArrowLeft, SlidersHorizontal, Volume2, VolumeX, X, Menu, Play, Pause, Search } from 'lucide';
const icons = { ArrowUpRight, ArrowRight, ArrowLeft, SlidersHorizontal, Volume2, VolumeX, X, Menu, Play, Pause, Search };
export const icon = (name, size = 18) => `<i data-lucide="${name}" width="${size}" height="${size}" aria-hidden="true"></i>`;
export const mountIcons = () => createIcons({ icons, attrs: { 'stroke-width': 1.5, 'aria-hidden': 'true' } });
