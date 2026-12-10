import { it,expect,vi } from 'vitest';
import { createPageTransition } from '../src/animations/page-transition.js';

it('trocas rápidas confirmam somente a navegação mais recente',()=>{
  const jobs=[],commit=vi.fn(),skip=vi.fn();
  const surface={startViewTransition:callback=>{jobs.push(callback);return {skipTransition:skip,finished:Promise.resolve()};}};
  const transition=createPageTransition(()=> 'full',commit,surface);
  transition.navigate('/flavors/original');transition.navigate('/flavors/mango-loco');
  jobs.forEach(callback=>callback());
  expect(commit.mock.calls).toEqual([['/flavors/mango-loco']]);
  expect(skip).toHaveBeenCalledOnce();
});
it('movimento mínimo e navegadores sem suporte mantêm navegação imediata',()=>{
  for(const [level,surface] of [['minimal',{startViewTransition:vi.fn()}],['full',{}]]){
    const commit=vi.fn();createPageTransition(()=>level,commit,surface).navigate('/flavors');
    expect(commit).toHaveBeenCalledWith('/flavors');
    if(surface.startViewTransition)expect(surface.startViewTransition).not.toHaveBeenCalled();
  }
});
it('voltar ou sair cancela a troca de página pendente',()=>{
  let callback;const commit=vi.fn();
  const transition=createPageTransition(()=> 'full',commit,{startViewTransition:job=>{callback=job;return {skipTransition:vi.fn(),finished:Promise.resolve()};}});
  transition.navigate('/about');transition.clear();callback();expect(commit).not.toHaveBeenCalled();
});
it('usa a animação alternativa quando a transição nativa não está disponível',()=>{
  const commit=vi.fn(),fallback=vi.fn(update=>update());
  createPageTransition(()=> 'full',commit,{},fallback).navigate('/flavors/mango-loco');
  expect(fallback).toHaveBeenCalledOnce();expect(commit).toHaveBeenCalledWith('/flavors/mango-loco');
});
