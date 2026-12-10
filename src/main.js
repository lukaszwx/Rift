import '@fontsource/baskervville/latin-400.css';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import { flavors, activeFlavors, getFlavor, nextFlavor, filterFlavors } from './data/flavors.js';
import { translate } from './i18n/index.js';
import { loadPreferences, savePreferences, normalizePreferences, motionLevel } from './utils/preferences.js';
import { resolveRoute } from './router/index.js';
import { createViews } from './pages/views.js';
import { editorialCopy } from './data/editorial-copy.js';
import { createHandsOn } from './components/hands-on.js';
import { createPageTransition } from './animations/page-transition.js';
import { createMenuMotion } from './components/menu-motion.js';
import { createSubBackground } from './animations/sub-background.js';
import { createOriginalEntry } from './original-entry.js';
import { createAnimations } from './animations/index.js';
import { createAudio } from './audio/index.js';
import { createGlitch } from './glitch.js';
import { icon, mountIcons } from './components/icons.js';
import './style.css';
import './themes/expansion.css';
import './atmosphere/style.css';
import './components/menu.css';
import './components/experience-polish.css';
import './components/interaction-polish.css';
import './components/hands-on.css';
import './components/journey.css';
import { createAtmosphere } from './atmosphere/index.js';

const app = document.querySelector('#app');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let storage;
try { storage = localStorage; } catch {}
let preferences = loadPreferences(storage, navigator.language);
let route = resolveRoute(location.pathname);
let current = route.flavor ?? activeFlavors[0];
let intendedFlavor = current;
let category = 'all';
let playing = false;
let autoTimer;
let selectionRevision = 0;
let preloadedImage;
const t = (pt, en) => preferences.lang === 'pt' ? pt : en;
const text = value => translate(value, preferences.lang);
const motion = () => motionLevel(preferences.motion, systemMotion.matches);
const views = createViews(() => preferences.lang);
const animations = createAnimations(motion);
const menuMotion = createMenuMotion(motion);
const originalEntry = createOriginalEntry(motion);
const productBackground = createSubBackground(motion);
const atmosphere = createAtmosphere(motion);
const handsOn=createHandsOn(app,motion,direction=>selectFlavor(nextFlavor(intendedFlavor.id,direction).id));
const audio = createAudio(() => preferences);
const glitch = createGlitch({
  app, t, asset: file => `/images/${file}`,
  enabled: () => preferences.character && route.page === 'experience',
});

function persist() { savePreferences(storage, preferences); }
function applyMotion() {
  document.documentElement.dataset.motion = motion();
  atmosphere.refresh();
  originalEntry.refresh();
  productBackground.refresh();
  if (motion() === 'minimal') {
    handsOn.settle();
    pageTransition.clear();
    animations.clear();
  menuMotion.settle();
    stopAuto();
  }
  document.querySelector('.adaptive-cursor')?.classList.remove('visible');
}

function updateMetadata() {
  const title = route.page === 'detail' ? route.flavor.name : {
    home: 'Beyond the Can', flavors: t('Sabores','Flavors'), experience: 'Experience', about: 'Creative Case Study', '404': '404',
  }[route.page];
  const description = route.page === 'detail' ? text(editorialCopy[route.flavor.id].story) : t('Oito universos, uma identidade. Explore o RIFT em uma experiência independente de portfólio.', 'Eight worlds, one identity. Explore RIFT in an independent portfolio experience.');
  document.title = `RIFT — ${title}`;
  document.documentElement.lang = t('pt-BR','en');
  for (const [selector, content] of [
    ['meta[name="description"]', description], ['meta[property="og:title"]', document.title], ['meta[property="og:description"]', description],
    ['meta[name="theme-color"]', current.palette.background],
  ]) {
    const element = document.querySelector(selector);
    if (element) element.content = content;
  }
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `https://rift-beyond-the-can.ln620416.chatgpt.site${route.page === '404' ? '/' : route.path}`;
  const socialFlavor = route.flavor;
  if (socialFlavor) {
    const social = socialFlavor.art ? socialFlavor.image : `/images/social-${socialFlavor.id}.jpg`;
    const fields = {
      'og:image': `https://rift-beyond-the-can.ln620416.chatgpt.site${social}`,
      'og:image:alt': socialFlavor.name,
      'og:image:width': String(socialFlavor.art?.sourceWidth ?? 1536),
      'og:image:height': String(socialFlavor.art?.sourceHeight ?? 1536),
    };
    for (const [property, value] of Object.entries(fields)) {
      const element = document.querySelector(`meta[property="${property}"]`);
      if (element) element.content = value;
    }
  }
  document.querySelector('meta[name="robots"]')?.remove();
  if (route.page === '404') {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.append(robots);
  }
}

function render({ animate = false } = {}) {
  handsOn.reset();
  selectionRevision++;
  originalEntry.clear();
  productBackground.clear();
  atmosphere.clear();
  animations.clear();
  menuMotion.clear();
  stopAuto();
  route = resolveRoute(location.pathname);
  if (route.alias || location.pathname === '/index.html') history.replaceState({}, '', route.path);
  if (route.flavor) current = route.flavor;
  intendedFlavor = current;
  const content = {
    home: () => views.hero(current) + views.lineup(),
    flavors: () => views.lineup(true),
    detail: () => views.detail(route.flavor),
    experience: () => views.hero(current, true),
    about: views.about,
    '404': views.notFound,
  }[route.page]();
  document.body.classList.toggle('light-world', ['home','detail','experience'].includes(route.page) && current.theme === 'ultra');
  document.body.dataset.universe = ['home','detail','experience'].includes(route.page) ? current.theme : '';
  app.innerHTML = `${views.header(route)}<main id="content" tabindex="-1">${content}</main>${views.footer()}${views.menu(route)}<dialog id="preferences" aria-labelledby="preferences-title"></dialog><dialog id="gallery-dialog" class="gallery-dialog" aria-labelledby="gallery-title"></dialog>${glitch.dialog()}<div class="adaptive-cursor" aria-hidden="true"></div><div id="status" class="sr-only" aria-live="polite"></div>`;
  mountIcons();
  updateAudioButton();
  atmosphere.mount(document.querySelector('#hero'), current.id);
  applyMotion();
  updateMetadata();
  if (route.page === 'flavors') { category = 'all'; updateCatalog(); }
  if (animate) animations.page();
  // O próximo produto é carregado depois do hero inicial, apenas uma vez por seleção.
  preloadedImage = new Image();
  preloadedImage.src = nextFlavor(current.id).image;
}

const pageTransition=createPageTransition(motion,commitNavigation,document,update=>animations.route(update));
function navigate(url) { pageTransition.navigate(url); }

function commitNavigation(url) {
  stopAuto();
  history.pushState({}, '', url);
  render({ animate: true });
  scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('main').focus({ preventScroll: true });
}

async function selectFlavor(id, manual = true) {
  const flavor = getFlavor(id);
  const hero = document.querySelector('#hero');
  if (!hero || !flavor?.available) return;
  const revision = ++selectionRevision;
  intendedFlavor = flavor;
  if (flavor.id === current.id) { hero.removeAttribute('aria-busy'); return; }
  const scene = document.querySelector('#scene');
  hero.setAttribute('aria-busy', 'true');
  try { await atmosphere.prepare(flavor.id); } catch {
    if (revision === selectionRevision) {
      hero.removeAttribute('aria-busy');
      intendedFlavor = current;
      document.querySelector('#status').textContent = t('Não foi possível carregar este cenário. Tente novamente.','This scene could not be loaded. Try again.');
    }
    return;
  }
  if (revision !== selectionRevision || scene !== document.querySelector('#scene')) return;
  hero.removeAttribute('aria-busy');
  const focusedRegion = document.activeElement?.closest('#scene')?.querySelector(':focus')?.dataset.cursor;
  animations.switchScene(scene, () => {
    current = flavor;
    atmosphere.select(flavor.id);
    for (const item of flavors) hero.classList.toggle(`theme-${item.theme}`, item.theme === flavor.theme);
    hero.querySelector('.universe-art')?.remove();
    const art = views.worldArt(flavor);
    if (art) hero.insertAdjacentHTML('afterbegin', art);
    document.body.classList.toggle('light-world', flavor.theme === 'ultra');
    document.body.dataset.universe = flavor.theme;
    scene.innerHTML = views.scene(flavor);
    hero.querySelector('.universe-name').textContent = flavor.universe;
    hero.querySelector('.world-count b').textContent = String(flavor.order).padStart(2,'0');
    hero.querySelector('.universe-title').textContent = flavor.name;
    hero.querySelectorAll('[data-flavor]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.flavor === id)));
    const dock=hero.querySelector('.dock');
    const selected=dock?.querySelector('[aria-pressed=true]');
    if(selected && dock.scrollWidth>dock.clientWidth) dock.scrollTo({left:selected.offsetLeft-dock.clientWidth/2+selected.offsetWidth/2,behavior:motion()==='minimal'?'instant':'smooth'});
    mountIcons();
    if (focusedRegion) scene.querySelector(`[data-cursor="${focusedRegion}"]`)?.focus({ preventScroll: true });
  }, flavor);
  document.querySelector('#status').textContent = `${flavor.name} — ${flavor.universe}`;
  document.querySelector('meta[name="theme-color"]').content = flavor.palette.background;
  if (manual) {
    glitch.manualSwitch();
    if (playing) scheduleAuto();
  }
  audio.transition(flavor);
  preloadedImage = new Image();
  preloadedImage.src = nextFlavor(flavor.id).image;
}

function updateAudioButton() {
  const button = document.querySelector('[data-action="audio"]');
  if (!button) return;
  button.setAttribute('aria-pressed', String(preferences.audio));
  button.innerHTML = icon(preferences.audio ? 'volume-2' : 'volume-x');
  mountIcons();
}

function stopAuto() {
  clearTimeout(autoTimer);
  playing = false;
  const button = document.querySelector('[data-action="play"]');
  if (button) {
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = `${icon('play')}<span>${t('Iniciar jornada','Start journey')}</span>`;
    mountIcons();
  }
}

function toggleAuto() {
  if (playing) { stopAuto(); return; }
  playing = true;
  const button = document.querySelector('[data-action="play"]');
  button.setAttribute('aria-pressed','true');
  button.innerHTML = `${icon('pause')}<span>${t('Pausar jornada','Pause journey')}</span>`;
  mountIcons();
  scheduleAuto();
}

function scheduleAuto() {
  clearTimeout(autoTimer);
  if (!playing) return;
  const interval = current.motion?.interval ?? (current.theme === 'ultra' ? 9000 : 7000);
  autoTimer = setTimeout(() => {
    if (!document.hidden && !document.querySelector('dialog[open]')) selectFlavor(nextFlavor(current.id).id, false);
    scheduleAuto();
  }, interval);
}

function openDialog(dialog, opener) {
  dialog.addEventListener('close', () => {
    document.querySelector('[data-action="menu"]')?.setAttribute('aria-expanded','false');
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }, { once: true });
  dialog.showModal();
}

function openSettings(focusLanguage = false) {
  const dialog = document.querySelector('#preferences');
  const opener = document.querySelector('[data-action="settings"]');
  dialog.innerHTML = `<form method="dialog"><button class="close utility" aria-label="${t('Fechar','Close')}">${icon('x')}</button></form>
    <p class="product-label">RIFT / ${t('PREFERÊNCIAS','PREFERENCES')}</p><h2 id="preferences-title">${t('No seu ritmo.','At your pace.')}</h2>
    <label>${t('Idioma','Language')}<select data-setting="lang"><option value="pt">Português</option><option value="en">English</option></select></label>
    <label>${t('Movimento','Motion')}<select data-setting="motion"><option value="full">${t('Completo','Full')}</option><option value="balanced">${t('Equilibrado','Balanced')}</option><option value="minimal">${t('Mínimo','Minimal')}</option></select></label>
    <p class="setting-note">${t('A preferência do sistema por movimento reduzido tem prioridade.','The system preference for reduced motion takes priority.')}</p>
    <label>${t('Efeitos sonoros','Sound effects')}<input data-setting="audio" type="checkbox"></label>
    <label>${t('Volume','Volume')}<input data-setting="volume" type="range" min="0" max="100"><output id="volume-output">${preferences.volume}%</output></label>
    <p class="setting-note">${t('Trilhas ambientais ainda não disponíveis.','Ambient soundtracks are not available yet.')}</p>
    <label>${t('Cursor adaptativo','Adaptive cursor')}<input data-setting="cursor" type="checkbox"></label>
    <label>${t('GLITCH na Experience','GLITCH in Experience')}<input data-setting="character" type="checkbox"></label>
    <button class="plain-link" data-action="reset">${t('Restaurar padrões','Restore defaults')}</button>`;
  for (const field of dialog.querySelectorAll('[data-setting]')) {
    const value = preferences[field.dataset.setting];
    if (field.type === 'checkbox') field.checked = value;
    else field.value = value;
  }
  mountIcons();
  openDialog(dialog, opener);
  if (focusLanguage) dialog.querySelector('[data-setting="lang"]').focus();
}

function openGallery(index) {
  if (!route.flavor) return;
  const dialog = document.querySelector('#gallery-dialog');
  const opener = document.activeElement;
  dialog.innerHTML = `<form method="dialog"><button class="close utility" aria-label="${t('Fechar','Close')}">${icon('x')}</button></form><h2 id="gallery-title">${text(route.flavor.gallery[index].caption)}</h2>${views.photo(route.flavor)}<p>${t('Fotografia fornecida para este projeto.','Photograph supplied for this project.')}</p>`;
  mountIcons();
  openDialog(dialog, opener);
}

function updateCatalog() {
  const query = document.querySelector('#flavor-search')?.value ?? '';
  const results = filterFlavors(query, category);
  document.querySelector('#product-grid').innerHTML = results.map(flavor => views.productCard(flavor, 'h2')).join('');
  document.querySelector('#empty-results').hidden = results.length > 0;
  document.querySelector('#catalog-status').textContent = t(`Resultados · ${results.length} / Disponíveis nesta fase · ${results.filter(f => f.available).length}`, `Results · ${results.length} / Available in this phase · ${results.filter(f => f.available).length}`);
  mountIcons();
}

app.addEventListener('click', event => {
  const link = event.target.closest('a[href^="/"]');
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
    event.preventDefault();
    const url=link.getAttribute('href');
    if(link.closest('#menu-panel')) menuMotion.close(()=>navigate(url));
    else navigate(url);
    return;
  }
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.flavor) { selectFlavor(button.dataset.flavor); return; }
  if (button.dataset.category) {
    category = button.dataset.category;
    document.querySelectorAll('[data-category]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    updateCatalog();
    return;
  }
  if(button.dataset.inspect){handsOn.inspect(button);return;}
  if ('gallery' in button.dataset) { openGallery(Number(button.dataset.gallery)); return; }
  switch (button.dataset.action) {
    case 'next': selectFlavor(nextFlavor(intendedFlavor.id).id); break;
    case 'previous': selectFlavor(nextFlavor(intendedFlavor.id, -1).id); break;
    case 'play': toggleAuto(); break;
    case 'menu':
      button.setAttribute('aria-expanded','true');
      openDialog(document.querySelector('#menu-panel'), button);
      menuMotion.open(document.querySelector('#menu-panel'));
      break;
    case 'menu-close': menuMotion.close(); break;
    case 'settings': openSettings(); break;
    case 'language':
      preferences.lang = t('en','pt');
      persist();
      render();
      document.querySelector('[data-action="language"]').focus();
      break;
    case 'audio':
      preferences.audio = !preferences.audio;
      audio.unlock();
      if (!preferences.audio) audio.stop();
      persist();
      updateAudioButton();
      if (preferences.audio) audio.transition(current);
      break;
    case 'reset':
      preferences = normalizePreferences({}, navigator.language);
      persist();
      audio.stop();
      render();
      openSettings();
      break;
  }
});

app.addEventListener('input', event => {
  if (event.target.id === 'flavor-search') updateCatalog();
  if (event.target.dataset.setting === 'volume') {
    preferences.volume = Number(event.target.value);
    document.querySelector('#volume-output').textContent = `${preferences.volume}%`;
    persist();
    if (!preferences.volume) audio.stop();
  }
});

app.addEventListener('change', event => {
  const field = event.target;
  const key = field.dataset.setting;
  if (!key) return;
  preferences[key] = field.type === 'checkbox' ? field.checked : field.type === 'range' ? Number(field.value) : field.value;
  persist();
  if (key === 'audio') {
    audio.unlock();
    if (!preferences.audio) audio.stop();
    else audio.transition(current);
    updateAudioButton();
  }
  if (key === 'character' && !preferences.character) document.querySelector('.glitch-cameo')?.remove();
  if (key === 'lang') { render(); openSettings(true); }
  applyMotion();
});

app.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  image.hidden = true;
  const placeholder = image.closest('.photo-slot')?.querySelector('.image-unavailable');
  if (placeholder) placeholder.hidden = false;
}, true);

addEventListener('keydown', event => {
  if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey || event.target.closest?.('input,select,textarea,[contenteditable]')) return;
  if (!document.querySelector('#hero') || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const next = nextFlavor(intendedFlavor.id, event.key === 'ArrowLeft' ? -1 : 1);
  const dockFocused = event.target.matches?.('[data-flavor]');
  selectFlavor(next.id);
  if (dockFocused) document.querySelector(`[data-flavor="${next.id}"]`).focus({ preventScroll: true });
});

app.addEventListener('pointermove', event => {
  const hero = event.target.closest('.hero');
  if (hero) animations.field(event, hero);
  const cursor = document.querySelector('.adaptive-cursor');
  const region = event.target.closest('[data-cursor]');
  const show = preferences.cursor && motion() === 'full' && finePointer.matches && event.pointerType === 'mouse' && region && !event.target.closest('button,input,select');
  cursor.classList.toggle('visible', Boolean(show));
  if (!show) return;
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
  cursor.textContent = region.dataset.cursor;
});
app.addEventListener('pointerout', event => {
  const hero = event.target.closest?.('.hero');
  if (hero && !hero.contains(event.relatedTarget)) animations.resetField(hero);
});
app.addEventListener('pointerleave', () => document.querySelector('.adaptive-cursor')?.classList.remove('visible'));
systemMotion.addEventListener('change', applyMotion);
addEventListener('popstate', () => { pageTransition.clear(); render({animate:true}); });
document.addEventListener('visibilitychange', () => atmosphere.refresh());
addEventListener('pagehide', () => { pageTransition.clear(); menuMotion.clear(); productBackground.clear(); originalEntry.clear(); atmosphere.clear(); animations.clear(); stopAuto(); audio.stop(); });
render({ animate: true });
