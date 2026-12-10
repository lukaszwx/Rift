import { getWorldScene } from '../data/worldScenes.js';

// Uma mesma cadência mantém cenário e produto sincronizados.
export function transitionProfile(id, motion) {
  const full = motion === 'full';
  return {
    duration: motion === 'minimal' ? 0 : full ? (getWorldScene(id)?.animation.duration ?? 1.15) : .8,
    ease: 'power2.inOut',
    productX: full ? 20 : 8,
    productY: full ? 8 : 0,
    productScale: full ? .985 : 1,
    pictureStart: full ? 1.055 : 1,
    pictureEnd: full ? 1.02 : 1,
  };
}
