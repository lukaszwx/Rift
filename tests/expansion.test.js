import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { flavors, activeFlavors, filterFlavors, nextFlavor } from '../src/data/flavors.js';
import { editorialCopy } from '../src/data/editorial-copy.js';
import { expansionWorlds } from '../src/data/expansion.js';
import { resolveRoute } from '../src/router/index.js';
import { createViews } from '../src/pages/views.js';
import { productArt } from '../src/components/product-art.js';

const baseline = JSON.parse(readFileSync(new URL('./fixtures/v04-worlds.json', import.meta.url),'utf8'));
const legacyStyle = readFileSync(new URL('./fixtures/v04-style.sha256', import.meta.url),'utf8');

describe('preservação da v0.4', () => {
  it('mantém todos os campos dos dois universos aprovados', () => {
    expect(flavors.slice(0,2)).toEqual(baseline);
  });
  it('mantém a folha visual aprovada, com a expansão isolada em outro módulo', () => {
    const stylesheet = readFileSync(new URL('../src/style.css', import.meta.url));
    expect(createHash('sha256').update(stylesheet).digest('hex')).toBe(legacyStyle);
  });
});

describe('seis universos reais', () => {
  for (const flavor of expansionWorlds) {
    it(`${flavor.shortName} possui rota, fotografia, PT/EN e recorte dentro da fonte`, () => {
      expect(resolveRoute(`/flavors/${flavor.slug}`).flavor.id).toBe(flavor.id);
      expect(existsSync(new URL(`../public${flavor.image}`, import.meta.url))).toBe(true);
      expect(flavor.art.x + flavor.width).toBeLessThanOrEqual(flavor.art.sourceWidth);
      expect(flavor.art.y + flavor.height).toBeLessThanOrEqual(flavor.art.sourceHeight);
      for (const lang of ['pt','en']) {
        const views = createViews(() => lang);
        const page = views.detail(flavor);
        expect(page).toContain(flavor.headline[lang][0]);
        expect(page).toContain(editorialCopy[flavor.id].story[lang]);
        expect(page).toContain(flavor.image);
        expect(page).not.toMatch(/Em breve|Coming soon|undefined|planned-card/);
      }
      const bytes = readFileSync(new URL(`../public${flavor.image}`, import.meta.url));
      expect([...bytes.subarray(0,3)]).toEqual([255,216,255]);
    });
  }
  it('percorre os oito sabores em sequência e fecha o ciclo', () => {
    let current = activeFlavors[0];
    const visited = [];
    for (let index = 0; index < 8; index++) {
      visited.push(current.id);
      current = nextFlavor(current.id);
    }
    expect(visited).toEqual(activeFlavors.map(flavor => flavor.id));
    expect(current.id).toBe('original');
  });
  it('filtra a linha Juice sem misturar os produtos Ultra', () => {
    expect(filterFlavors('', 'juice').map(flavor => flavor.id)).toEqual(['mango-loco','pipeline-punch','pacific-punch']);
    expect(filterFlavors('fiesta','ultra')[0].id).toBe('ultra-fiesta-mango');
    expect(filterFlavors('fiesta','juice')).toEqual([]);
  });
  it('mantém oito miniaturas ativas e nenhum card provisório no catálogo', () => {
    const views = createViews(() => 'pt');
    expect((views.hero(flavors[0]).match(/data-flavor=/g) ?? []).length).toBe(8);
    expect(views.lineup(true)).not.toMatch(/planned-card|Coming soon|Em breve/);
    expect(views.lineup(true)).toContain('data-category="juice"');
  });
  it('preserva o alt e o carregamento da foto dentro da máscara CSS', () => {
    const markup = productArt(expansionWorlds[0], 'class="product-photo" loading="lazy"', 'Lata real Mango Loco');
    expect(markup).toContain('class="product-art product-photo"');
    expect(markup).toContain('loading="lazy"');
    expect(markup).toContain('alt="Lata real Mango Loco"');
    expect(markup).toContain('width="1114" height="2048"');
    expect(markup).toContain('--art-outline:polygon(');
  });
});
