import { it,expect } from 'vitest';
import { createViews } from '../src/pages/views.js';
import { activeFlavors } from '../src/data/flavors.js';
it('limita a entrada à Original, sem lata ou dock no hero e com H1 único',()=>{
  for (const lang of ['pt','en']) {
    const views=createViews(()=>lang);const page=views.detail(activeFlavors[0]);
    const entry=page.slice(0,page.indexOf('<section class="hero detail-hero'));
    expect(entry).toContain('THE AWAKENING');expect(entry).toContain('id="entry-title"');
    expect(entry).not.toContain('product-photo');expect(entry).not.toContain('dock-item');
    expect((page.match(/<h1[ >]/g)||[]).length).toBe(1);
    expect(page).toContain('/images/original.webp');expect(page).toContain('id="story"');expect(page).toContain('id="gallery"');
    expect(entry).toContain(lang==='pt'?'Descobrir a lata':'Discover the can');
    for(const other of activeFlavors.slice(1))expect(views.detail(other)).not.toContain('original-entry');
  }
});
