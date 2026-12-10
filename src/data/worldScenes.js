// Artes aprovadas. Enquadramento e overlays nunca modificam os arquivos-fonte.
const define = (id, source, focal, mobile, veil, overlay, light, effect, duration = 1.15, frame = '18%') => ({
  id, source, asset: `/images/scenes/${id}-1536.webp`,
  variants: [768,1280,1536].map(width=>({width,src:`/images/scenes/${id}-${width}.webp`})),
  original: `/images/scenes/originals/${id}.png`,
  focal: { desktop:focal, mobile }, frame, overlay: { color:veil, intensity:overlay },
  colors: { light, base:veil }, animation: { duration, scale:1.015, shift:0, ambient:22 },
  environment: { effect, desktop:12, mobile:4, intensity:.16 },
});
export const worldScenes = {
  // A abertura usa a arte de motocross já existente, sem duplicar os arquivos.
  original: {
    ...define('original','entry/original-source.png','50% 48%','35% 50%','#050805',.78,'#a3df36','fog',1.15,'0%'),
    asset:'/images/entry/original-1536.webp',
    variants:[768,1280,1536].map(width=>({width,src:`/images/entry/original-${width}.webp`})),
    original:'/images/entry/original-source.png',
  },
  'zero-ultra': define('zero-ultra','02-140338.png','25% 43%','65% 42%','#eff2f2',.96,'#d5edfa','snow',1.25),
  'mango-loco': define('mango-loco','03-140299.png','70% 43%','85% 42%','#063e49',.98,'#ffad37','petals'),
  'pipeline-punch': define('pipeline-punch','04-140302.png','40% 45%','65% 55%','#6d203c',.99,'#ffb0cf','foam',1.1),
  'ultra-paradise': define('ultra-paradise','08-140317.png','55% 45%','65% 53%','#e3efd0',.99,'#e0f9eb','spray',1.2),
  'ultra-fiesta-mango': define('ultra-fiesta-mango','05-140318.png','55% 42%','50% 47%','#07334d',.98,'#ffb249','rhythm',1.1),
  'pacific-punch': define('pacific-punch','06-140322.png','85% 42%','65% 45%','#1b1018',.98,'#eed6b4','rain',1.2,'0%'),
  'ultra-watermelon': define('ultra-watermelon','07-140323.png','0% 42%','76% 38%','#e14b5b',.99,'#ffb0ba','urban',1.05),
};
export const getWorldScene = id => worldScenes[id];
export const responsiveSceneSource = (scene, width) => scene.variants.find(item=>item.width>=width)?.src ?? scene.asset;
export const adjacentScenes = (id, scenes = worldScenes) => {
  const ids = Object.keys(scenes); const index=ids.indexOf(id);
  return index < 0 ? [] : [...new Set([ids[(index-1+ids.length)%ids.length],ids[(index+1)%ids.length]])].filter(next=>next!==id);
};

export function worldSceneMarkup(id) {
  const scene = getWorldScene(id);
  if (!scene) return '';
  const {overlay,colors,environment} = scene;
  const style=`--scene-frame:${scene.frame};--scene-focal:${scene.focal.desktop};--scene-mobile-focal:${scene.focal.mobile};--scene-veil:${overlay.color};--scene-overlay:${overlay.intensity};--scene-light:${colors.light};--scene-base:${colors.base};--scene-effect:${environment.intensity}`;
  return `<div class="world-scene" data-scene="${id}" data-effect="${environment.effect}" style="${style}"><picture class="scene-picture"><img src="${scene.asset}" srcset="${scene.variants.map(v=>`${v.src} ${v.width}w`).join(', ')}" sizes="100vw" width="1536" height="865" alt="" decoding="async" fetchpriority="high"></picture><div class="scene-reading-veil"></div><div class="scene-mist"></div><div class="scene-light"></div><div class="scene-environment">${Array.from({length:environment.desktop},(_,i)=>`<i style="--x:${51+(i*13%47)}%;--y:${8+(i*19%80)}%;--size:${i%3+1}px"></i>`).join('')}</div><div class="scene-bottom-veil"></div></div>`;
}
