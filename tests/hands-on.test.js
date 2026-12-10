import { it,expect } from 'vitest';
import { swipeDirection,inspectionViews } from '../src/components/product-inspector.js';
import { activeFlavors } from '../src/data/flavors.js';
import { editorialCopy } from '../src/data/editorial-copy.js';
import { createViews } from '../src/pages/views.js';

it('troca de sabor só em gestos horizontais intencionais',()=>{
  expect(swipeDirection(-65,5,390)).toBe(1);
  expect(swipeDirection(65,5,390)).toBe(-1);
  expect(swipeDirection(20,3,390)).toBe(0);
  expect(swipeDirection(-65,120,390)).toBe(0);
  expect(swipeDirection(110,8,1440)).toBe(-1);
});
it('oferece três aproximações por botões acessíveis em cada página de detalhe',()=>{
  for(const lang of ['pt','en'])for(const flavor of activeFlavors){
    const html=createViews(()=>lang).detail(flavor);
    expect((html.match(/data-inspect="/g)||[])).toHaveLength(3);
    expect(html).toContain('data-inspection="full"');
    expect(html).not.toContain('<a class="product-stage');
    expect(html).toContain(flavor.image);
    expect(html).toContain(lang==='pt'?'Rótulo':'Label');
    expect(editorialCopy[flavor.id].story[lang].length).toBeLessThan(110);
  }
  expect(inspectionViews.full).toEqual({scale:1,y:0});
});
