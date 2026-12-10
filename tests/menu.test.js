import { it,expect } from 'vitest';
import { createViews } from '../src/pages/views.js';

it('mantém menu acessível e as quatro rotas nos dois idiomas',()=>{
  for(const lang of ['pt','en']){
    const views=createViews(()=>lang);
    const header=views.header({page:'home'}),menu=views.menu({page:'home'});
    expect(header).toContain('aria-expanded="false" aria-controls="menu-panel"');
    expect(header).toContain('class="menu-mark"');
    expect(menu).toContain('aria-labelledby="menu-title"');
    expect(menu).toContain('data-action="menu-close"');
    expect(menu).toContain(lang==='pt'?'Fechar menu':'Close menu');
    for(const path of ['/','/flavors','/experience','/about'])expect(menu).toContain(`href="${path}"`);
    expect((menu.match(/aria-current="page"/g)||[])).toHaveLength(1);
    expect(menu).not.toMatch(/<img|<canvas|<video/);
  }
});
