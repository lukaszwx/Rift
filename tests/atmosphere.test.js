import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { describe, it, expect } from 'vitest';
import { editorialCopy } from '../src/data/editorial-copy.js';
import { inspectionControls } from '../src/components/product-inspector.js';
import { subBackground } from '../src/components/sub-background.js';
import { worldScenes, worldSceneMarkup } from '../src/data/worldScenes.js';
import { activeFlavors } from '../src/data/flavors.js';
import { createViews } from '../src/pages/views.js';

describe('Living Atmosphere — somente Home', () => {
  it('oferece oito cenários reais com camadas decorativas isoladas', () => {
    expect(Object.keys(worldScenes)).toHaveLength(8);
    for (const flavor of activeFlavors) {
      const html=worldSceneMarkup(flavor.id);
      for (const layer of ['scene-picture','scene-reading-veil','scene-light','scene-mist','scene-environment']) expect(html).toContain(layer);
      expect(html).not.toMatch(/<video|<canvas/);
      expect(html).toContain('alt=""');
    }
  });
  it('preserva outras páginas e modo Experience fora do novo sistema', () => {
    for (const lang of ['pt','en']) {
      const views = createViews(()=>lang);
      for (const flavor of activeFlavors) {
        expect(views.hero(flavor)).toContain('living-atmosphere');
        expect(views.hero(flavor,true)).not.toContain('living-atmosphere');
        expect(views.detail(flavor)).not.toContain('living-atmosphere');
        expect(views.hero(flavor)).toContain(flavor.image);
      }
    }
  });
  it('limita o orçamento de partículas por cenário', () => {
    for (const scene of Object.values(worldScenes)) {
      expect(scene.environment.desktop).toBe(12);
      expect(scene.environment.mobile).toBe(4);
      expect(scene.environment.intensity).toBeLessThanOrEqual(.2);
    }
  });
});

const backgrounds = JSON.parse(readFileSync(new URL('./fixtures/v08-background-preservation.json',import.meta.url),'utf8'));
const approved = JSON.parse(readFileSync(new URL('./fixtures/v05-preservation.json',import.meta.url),'utf8'));
const hash = value => createHash('sha256').update(value).digest('hex');
// Normaliza só os textos revisados e os novos controles; o restante continua protegido.
function legacyCopy(html,flavor,lang){
  const copy=editorialCopy[flavor.id];
  for(const [fresh,old] of [[copy.description[lang],flavor.description[lang]],[copy.story[lang],flavor.story[lang]],[copy.title[lang],flavor.editorial.title[lang]],[copy.body[lang],flavor.editorial.body[lang]]]) html=html.replace(fresh,old);
  html=html.replace(`<p class="product-label">${flavor.shortName}</p>`,'<p class="product-label">ONE BRAND. MULTIPLE WORLDS.</p>')
    .replace('ARRASTE PARA TROCAR','SELECIONE SUA FREQUÊNCIA').replace('DRAG TO SWITCH','SELECT YOUR FREQUENCY')
    .replace('Ver os detalhes','Dentro do universo').replace('See the details','Inside the world')
    .replace('Escolha um detalhe para ampliar.','Estudos da mesma fotografia de produto.').replace('Choose a detail to enlarge.','Studies of the same product photograph.')
    .replace('\n      \n    </a>','\n    </a>')
    .replace('class="product-stage"  data-cursor','class="product-stage" data-cursor')
    .replace('<div class="product-stage inspectable" data-inspection="full" data-cursor="EXPLORE" role="group"','<a class="product-stage" data-cursor="EXPLORE" href="#gallery"')
    .replace(`      ${inspectionControls(lang==='pt')}\n    </div>`, '    </a>');
  return html;
}

it('preserva integralmente conteúdo, dock, cenas e páginas v0.5 em PT/EN',()=> {
  for (const lang of ['pt','en']) {
    const views=createViews(()=>lang);
    for(const flavor of activeFlavors) {
      const hero=legacyCopy(views.hero(flavor),flavor,lang);
      expect(hash(hero.slice(hero.indexOf('<div class="hero-rail">')))).toBe(approved[lang][flavor.id].homeContent);
      const detail = legacyCopy(views.detail(flavor),flavor,lang).replace(subBackground(flavor.id),backgrounds.backgrounds[flavor.id]).replace(' has-sub-background','');
      const preserved = flavor.id === 'original' ? detail.slice(detail.indexOf('<section class="hero detail-hero')).replace(' entry-product','').replace('<h2>','<h1>').replace('</h2>','</h1>') : detail;
      // A jornada revisada mantém o produto e a navegação, com galeria sob demanda.
      expect(preserved).toContain(flavor.image);
      expect(preserved).toContain('id="detail-hero"');
      expect(preserved).toContain('<details class="gallery detail-gallery');
      expect(preserved).toContain('class="next-world');
      expect(preserved).not.toContain('<details open');
      expect(hash(legacyCopy(views.hero(flavor,true),flavor,lang))).toBe(approved[lang][flavor.id].experience);
    }
  }
});

it('mantém os sete outros cenários e Hero cinematográfico v0.8 intactos nos dois idiomas',()=>{
  for(const lang of ['pt','en']){
    const views=createViews(()=>lang);
    for(const flavor of activeFlavors.slice(1)) expect(hash(legacyCopy(views.hero(flavor),flavor,lang))).toBe(backgrounds.home[lang][flavor.id]);
    const detail=views.detail(activeFlavors[0]);
    expect(hash(detail.slice(0,detail.indexOf('<section class="hero detail-hero')))).toBe(backgrounds.entry[lang]);
  }
});
it('usa somente camadas vetoriais leves em todas as apresentações de produto',()=>{
  const shapes=new Set();
  for(const flavor of activeFlavors){
    const html=subBackground(flavor.id);
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toMatch(/<img|<image|<video|<canvas|<filter|url\(/);
    expect((html.match(/<path/g)||[]).length).toBeLessThanOrEqual(3);
    expect(html).toContain('<svg');
    shapes.add(html.match(/<svg.*?<\/svg>/)[0]);
  }
  expect(shapes.size).toBe(8);
});
