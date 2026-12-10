import { it,expect } from 'vitest';
import { transitionProfile } from '../src/animations/motion.js';
import { activeFlavors } from '../src/data/flavors.js';
import { worldScenes } from '../src/data/worldScenes.js';
import { motionLevel } from '../src/utils/preferences.js';

it('sincroniza a duração do produto e do cenário com deslocamento discreto',()=>{
  for(const flavor of activeFlavors){
    const full=transitionProfile(flavor.id,'full');
    expect(full.duration).toBe(worldScenes[flavor.id].animation.duration);
    expect(full.productX).toBeLessThanOrEqual(20);
    expect(full.pictureEnd).toBeLessThan(full.pictureStart);
    const balanced=transitionProfile(flavor.id,'balanced');
    expect(balanced.duration).toBe(.8);expect(balanced.pictureStart).toBe(1);
  }
});
it('mantém redução do sistema prioritária e transição mínima sem duração',()=>{
  expect(transitionProfile('original',motionLevel('full',true)).duration).toBe(0);
});
