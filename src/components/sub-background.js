// Camadas decorativas leves, independentes das fotografias e do conteúdo.
export const subBackgrounds = {
  original: { base:'#080c09', read:'#080c07', light:'#8ce12d', secondary:'#28462d', strength:.32, form:'electric', shape:'<path d="m450 40 140 30-85 245 140-65-240 350 85-245-110 50Z"/>' },
  'zero-ultra': { base:'#e5ebee', read:'#edf1f3', light:'#ffffff', secondary:'#a6bcc7', strength:.85, form:'ice', shape:'<path d="m500 0 100 0-190 700H300Z M720 0h40L570 700h-80Z"/>' },
  'mango-loco': { base:'#073b47', read:'#07323d', light:'#17cbd4', secondary:'#d47727', strength:.3, form:'ornament', shape:'<path d="M640 80c-95 65-105 130 0 185 105-55 95-120 0-185Zm0 270c-95 65-105 130 0 185 105-55 95-120 0-185ZM500 285c-90-110-160-95-190 15 85 85 150 80 190-15Zm280 0c90-110 160-95 190 15-85 85-150 80-190-15ZM605 260a35 35 0 1 0 70 0 35 35 0 1 0-70 0"/>' },
  'pipeline-punch': { base:'#170b13', read:'#190d15', light:'#f54b99', secondary:'#b85b52', strength:.38, form:'surf', shape:'<path d="M340 700C780 500 360 140 900 100v70C500 200 900 540 480 700Z"/>' },
  'ultra-paradise': { base:'#c8e77a', read:'#dcf0a2', light:'#ecffd2', secondary:'#325432', strength:.48, form:'organic', shape:'<path d="M580 680Q260 240 680 50q100 340-100 630Zm70-160Q640 180 900 210q-20 240-250 310Z"/>' },
  'ultra-fiesta-mango': { base:'#052937', read:'#052530', light:'#f8b044', secondary:'#12657c', strength:.36, form:'festival', shape:'<path d="M630 700 460 0h90l130 700Zm100 0L820 0h80L780 700Z"/>' },
  'pacific-punch': { base:'#2e1017', read:'#2b1015', light:'#e4bd82', secondary:'#831b29', strength:.25, form:'nautical', shape:'<path d="M610 100Q570 300 430 430h180Zm30 0v330h180Q685 270 640 100ZM280 530q130-90 260 0t260 0v14q-130 90-260 0t-260 0Zm0 65q130-90 260 0t260 0v8q-130 90-260 0t-260 0Z"/>' },
  'ultra-watermelon': { base:'#13090d', read:'#f16b77', light:'#ed324e', secondary:'#561020', strength:.45, form:'street', shape:'<path d="m670 20 75 25-210 640-75-25Zm150 80 40 15-180 550-40-15Z"/>' },
};

export function subBackground(id) {
  const style=subBackgrounds[id];
  if (!style) return '';
  return `<div class="product-sub-background" data-sub-background="${id}" data-form="${style.form}" aria-hidden="true" style="--sub-base:${style.base};--sub-read:${style.read};--sub-light:${style.light};--sub-secondary:${style.secondary};--sub-strength:${style.strength}"><div class="sub-surface"></div><div class="sub-drift"><div class="sub-light"></div></div><svg class="sub-shape" viewBox="0 0 900 700" focusable="false">${style.shape}</svg><div class="sub-floor"></div><div class="sub-reading"></div><div class="sub-seam"></div></div>`;
}
