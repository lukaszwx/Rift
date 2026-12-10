import { describe, it, expect } from 'vitest';
import { resolveRoute } from '../src/router/index.js';
import { normalizePreferences, loadPreferences, savePreferences, motionLevel } from '../src/utils/preferences.js';
import { flavors, activeFlavors, nextFlavor, filterFlavors } from '../src/data/flavors.js';

describe('continuidade e deep links', () => {
  it('resolve detalhe por URL direta e normaliza barra final', () => {
    expect(resolveRoute('/flavors/zero-ultra/').flavor.id).toBe('zero-ultra');
  });
  it('preserva o sabor de links publicados nas versões anteriores', () => {
    const route = resolveRoute('/sabores/zero-ultra');
    expect(route).toMatchObject({ alias: true, page: 'detail', path: '/flavors/zero-ultra' });
  });
  it('rejeita URLs fora do catálogo e codificação inválida', () => {
    expect(resolveRoute('/flavors/unknown-world').page).toBe('404');
    expect(resolveRoute('/flavors/%invalid').page).toBe('404');
  });
  it('abre todas as páginas obrigatórias já implementadas', () => {
    for (const path of ['/', '/flavors', '/experience', '/about']) expect(resolveRoute(path).page).not.toBe('404');
  });
});

describe('preferências existentes e acessibilidade', () => {
  it('detecta português e usa inglês como fallback', () => {
    expect(normalizePreferences({}, 'pt-BR').lang).toBe('pt');
    expect(normalizePreferences({}, 'fr-FR').lang).toBe('en');
  });
  it('preserva escolhas válidas e migra movimento das versões anteriores', () => {
    expect(normalizePreferences({ lang:'en', motion:'off', audio:true, volume:85 }, 'pt')).toMatchObject({ lang:'en', motion:'minimal', audio:true, volume:85 });
    expect(normalizePreferences({ motion:'system' }).motion).toBe('balanced');
  });
  it('recupera dados inválidos e limita volume', () => {
    expect(normalizePreferences({ audio:'true', volume:500, motion:'random' })).toMatchObject({ audio:false, volume:100, motion:'full' });
    expect(loadPreferences({ getItem: () => '{broken' }, 'pt-BR').audio).toBe(false);
  });
  it('funciona quando o navegador bloqueia armazenamento', () => {
    const storage = { getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } };
    expect(loadPreferences(storage, 'en').lang).toBe('en');
    expect(() => savePreferences(storage, {})).not.toThrow();
  });
  it('dá prioridade à redução de movimento do sistema, inclusive no modo full', () => {
    expect(motionLevel('full',true)).toBe('minimal');
    expect(motionLevel('minimal',false)).toBe('minimal');
  });
});

describe('escopo aprovado e seleção', () => {
  it('mantém os oito sabores na ordem exata do documento mestre', () => {
    expect(flavors.map(flavor => flavor.id)).toEqual(['original','zero-ultra','mango-loco','pipeline-punch','ultra-paradise','ultra-fiesta-mango','pacific-punch','ultra-watermelon']);
    expect(activeFlavors).toHaveLength(8);
  });
  it('avança e volta entre os sabores disponíveis com retorno ao início', () => {
    expect(nextFlavor('original',-1).id).toBe('ultra-watermelon');
    expect(nextFlavor('ultra-watermelon').id).toBe('original');
  });
  it('combina pesquisa e categoria nos oito sabores', () => {
    expect(filterFlavors('ULTRA','ultra').map(flavor => flavor.id)).toEqual(['zero-ultra','ultra-paradise','ultra-fiesta-mango','ultra-watermelon']);
    expect(filterFlavors('the silence')[0].id).toBe('zero-ultra');
    expect(filterFlavors('<script>')).toEqual([]);
  });
});
