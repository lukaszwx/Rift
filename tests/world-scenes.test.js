import { describe,it,expect,vi } from 'vitest';
import { readFileSync,statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { worldScenes,worldSceneMarkup,responsiveSceneSource,adjacentScenes } from '../src/data/worldScenes.js';
import { createSceneRequests } from '../src/atmosphere/requests.js';
import { activeFlavors } from '../src/data/flavors.js';
import { createViews } from '../src/pages/views.js';

const mapping={'original':'entry/original-source.png','zero-ultra':'02-140338.png','mango-loco':'03-140299.png','pipeline-punch':'04-140302.png','ultra-paradise':'08-140317.png','ultra-fiesta-mango':'05-140318.png','pacific-punch':'06-140322.png','ultra-watermelon':'07-140323.png'};
const hash=buffer=>createHash('sha256').update(buffer).digest('hex');
describe('Eight Worlds — assets e carregamento',()=>{
  for(const flavor of activeFlavors)it(`${flavor.shortName} usa exatamente o cenário mapeado e derivados responsivos`,()=>{
    const scene=worldScenes[flavor.id];expect(scene.source).toBe(mapping[flavor.id]);
    const original=readFileSync(new URL(`../public${scene.original}`,import.meta.url));
    const manifest=JSON.parse(readFileSync(new URL('./fixtures/scenes-originals.json',import.meta.url),'utf8'));
    expect(hash(original)).toBe(manifest[flavor.id]);
    for(const variant of scene.variants){const file=new URL(`../public${variant.src}`,import.meta.url);expect(readFileSync(file).subarray(8,12).toString()).toBe('WEBP');expect(statSync(file).size).toBeLessThan(450000);}
    expect(scene.focal.desktop).toMatch(/%/);expect(scene.focal.mobile).toMatch(/%/);
    expect(scene.animation.duration).toBeGreaterThanOrEqual(.9);expect(scene.animation.duration).toBeLessThanOrEqual(1.3);
  });
  it('HTML inicial pede um único cenário e nenhum PNG original',()=>{
    const html=createViews(()=> 'pt').hero(activeFlavors[0]);
    expect((html.match(/class="scene-picture"/g)||[]).length).toBe(1);
    for(const f of activeFlavors.slice(1))expect(html).not.toContain(worldScenes[f.id].asset);
    expect(html).not.toContain('/scenes/originals/');
    expect(worldSceneMarkup('original')).toContain('alt=""');
  });
  it('limita pré-carga a dois vizinhos e escolhe resolução por viewport',()=>{
    expect(adjacentScenes('original')).toEqual(['ultra-watermelon','zero-ultra']);
    expect(adjacentScenes('zero-ultra')).toEqual(['original','mango-loco']);
    expect(adjacentScenes('invalid')).toEqual([]);
    expect(responsiveSceneSource(worldScenes.original,390)).toContain('-768.webp');
    expect(responsiveSceneSource(worldScenes.original,1000)).toContain('-1280.webp');
    expect(responsiveSceneSource(worldScenes.original,2200)).toContain('-1536.webp');
  });
});
const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};};
describe('seleções assíncronas interrompíveis',()=>{
  it('ignora a decodificação antiga quando o último clique já terminou',async()=>{
    const slow=deferred(),fast=deferred(),commit=vi.fn();
    const queue=createSceneRequests(id=>id==='old'?slow.promise:fast.promise,commit);
    const a=queue.select('old'),b=queue.select('latest');fast.resolve();await b;slow.resolve();await a;
    expect(commit.mock.calls).toEqual([['latest']]);
  });
  it('cancela alterações após sair da Home',async()=>{
    const job=deferred(),commit=vi.fn();const queue=createSceneRequests(()=>job.promise,commit);
    const pending=queue.select('original');queue.cancel();job.resolve();await pending;expect(commit).not.toHaveBeenCalled();
  });
  it('mantém o cenário anterior em erro de rede e permite recuperação',async()=>{
    const commit=vi.fn(),failed=vi.fn();const queue=createSceneRequests(id=>id==='bad'?Promise.reject(new Error('network')):Promise.resolve(),commit,failed);
    await queue.select('bad');expect(commit).not.toHaveBeenCalled();expect(failed).toHaveBeenCalledOnce();
    await queue.select('original');expect(commit).toHaveBeenCalledWith('original');
  });
});

it('abre a Home com a arte existente de motocross em versões responsivas',()=>{
  expect(worldScenes.original.asset).toBe('/images/entry/original-1536.webp');
  expect(worldScenes.original.frame).toBe('0%');
  expect(worldScenes.original.variants).toHaveLength(3);
});
