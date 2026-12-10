export const inspectionViews={full:{scale:1,y:0},claw:{scale:1.8,y:15},label:{scale:1.8,y:-32}};
export function inspectionControls(pt=true){
  const labels=pt?['Lata','Garra','Rótulo']:['Can','Claw','Label'];
  return `<div class="inspection-controls" role="group" aria-label="${pt?'Aproximar a lata':'Inspect the can'}">${Object.keys(inspectionViews).map((view,i)=>`<button type="button" data-inspect="${view}" aria-pressed="${i===0}">${labels[i]}</button>`).join('')}</div>`;
}
// Só um gesto predominantemente horizontal troca de sabor. A rolagem vertical continua nativa.
export function swipeDirection(x,y,width){return Math.abs(x)>=Math.max(44,Math.min(100,width*.12)) && Math.abs(x)>Math.abs(y)*1.4 ? (x<0?1:-1):0;}
