import { flavors, activeFlavors, nextFlavor } from '../data/flavors.js';
import { worldSceneMarkup } from '../data/worldScenes.js';
import { subBackground } from '../components/sub-background.js';
import { editorialCopy } from '../data/editorial-copy.js';
import { inspectionControls } from '../components/product-inspector.js';
import { productArt } from '../components/product-art.js';
import { icon } from '../components/icons.js';
import { translate } from '../i18n/index.js';

export function createViews(getLanguage) {
  const t = (pt, en) => getLanguage() === 'pt' ? pt : en;
  const text = value => translate(value, getLanguage());
  const number = value => String(value).padStart(2, '0');
  const image = (flavor, attributes = '') => productArt(flavor, attributes, `${t('Lata de', 'Can of')} ${flavor.name}`);
  const photo = (flavor, attributes = '') => `<div class="photo-slot">${image(flavor, attributes)}<span class="image-unavailable" hidden>${t('Imagem indisponível', 'Image unavailable')}</span></div>`;

  function header(route) {
    return `<a class="skip" href="#content">${t('Pular para o conteúdo','Skip to content')}</a>
      <header class="header">
        <a class="brand" href="/" aria-label="RIFT — Beyond the Can"><span class="brand-word">RIFT<span>.</span></span><span class="brand-tag">BEYOND THE CAN</span></a>
        <nav class="desktop-nav" aria-label="${t('Principal','Main')}">
          ${navLinks(route)}
        </nav>
        <div class="utilities">
          <button class="utility" data-action="audio" aria-label="${t('Áudio','Audio')}" aria-pressed="false">${icon('volume-x')}</button>
          <button class="utility language" data-action="language" aria-label="${t('Trocar idioma para inglês','Switch language to Portuguese')}">${getLanguage() === 'pt' ? 'PT' : 'EN'}</button>
          <button class="utility" data-action="settings" aria-label="${t('Configurações','Settings')}">${icon('sliders-horizontal')}</button>
          <button class="utility menu-toggle" data-action="menu" aria-label="${t('Abrir menu','Open menu')}" aria-expanded="false" aria-controls="menu-panel"><svg class="menu-mark" viewBox="0 0 36 40" aria-hidden="true" focusable="false"><path d="M3 5 11 2 9 13 12 9 8 35 4 39 5 18 2 22Z"/><path d="m15 4 7-3-1 13 3-4-5 27-4 3 2-21-4 5Z"/><path d="m27 3 7-2-2 15 3-4-6 24-4 3 3-22-4 5Z"/></svg></button>
        </div>
      </header>`;
  }

  function navLinks(route) {
    return [
      ['/', t('Início', 'Home'), 'home'],
      ['/flavors', t('Sabores', 'Flavors'), 'flavors'],
      ['/experience', t('Experiência', 'Experience'), 'experience'],
      ['/about', t('Sobre', 'About'), 'about'],
    ].map(([href, label, page]) => `<a href="${href}" ${route.page === page || page === 'flavors' && route.page === 'detail' ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  }

  const menu = route => `<dialog class="menu-panel" id="menu-panel" aria-labelledby="menu-title"><div class="menu-top"><h2 id="menu-title" class="product-label">RIFT — BEYOND THE CAN</h2><button class="utility close" data-action="menu-close" aria-label="${t('Fechar menu','Close menu')}">${icon('x')}</button></div><nav aria-label="${t('Menu principal','Main menu')}">${navLinks(route)}</nav><p class="menu-footer">ONE BRAND. MULTIPLE WORLDS.<span>${t('ESCOLHA SUA FREQUÊNCIA.','CHOOSE YOUR FREQUENCY.')}</span></p></dialog>`;

  function footer() {
    return `<footer class="footer"><div class="footer-top"><a href="/" class="footer-word">RIFT.</a><p>THE BEAST<br>NEVER SLEEPS.</p><nav aria-label="${t('Rodapé','Footer')}"><a href="/flavors">${t('Sabores','Flavors')}</a><a href="/experience">${t('Experiência','Experience')}</a><a href="/about">${t('Créditos e projeto','Credits and project')}</a></nav></div><div class="footer-bottom"><p>© ${new Date().getFullYear()} RIFT · ${t('Projeto independente de portfólio. Sem afiliação oficial com a Monster Energy.','Independent portfolio project. No official affiliation with Monster Energy.')}</p><button class="ink-discovery" data-glitch="open" aria-label="${t('Encontrar GLITCH — RIFT INK','Meet GLITCH — RIFT INK')}">RIFT INK ↗</button></div></footer>`;
  }

  function world(flavor) {
    return '<div class="world" aria-hidden="true"><div class="energy-field"></div><div class="rift-cut"></div><div class="light-slit"></div><div class="world-lines"></div><div class="ground"></div><div class="grain"></div></div>' + worldArt(flavor);
  }

  function worldArt(flavor) {
    if (!flavor.art) return '';
    return '<div class="universe-art" aria-hidden="true"><span class="art-one"></span><span class="art-two"></span><span class="art-three"></span><span class="art-four"></span></div>';
  }

  function scene(flavor, detail = false, heading = 'h1') {
    const lines = text(flavor.headline);
    return `<div class="hero-copy">
      <p class="product-label">${detail ? flavor.universe : flavor.shortName}</p>
      <${heading}>${lines.map((line, i) => `<span ${i === lines.length - 1 ? 'class="accent"' : ''}>${line}</span>`).join(' ')}</${heading}>
      <p class="hero-description">${text(detail ? editorialCopy[flavor.id].story : editorialCopy[flavor.id].description)}</p>
      <a class="cta" data-cursor="ENTER" href="${detail ? '#story' : `/flavors/${flavor.slug}`}">${detail ? t('Ver os detalhes', 'See the details') : t('Explorar sabor','Explore flavor')} ${icon('arrow-up-right')}</a>
    </div>
    <${detail ? 'div' : 'a'} class="product-stage${detail ? ' inspectable' : ''}" ${detail ? 'data-inspection="full"' : ''} data-cursor="EXPLORE" ${detail ? 'role="group"' : `href="/flavors/${flavor.slug}"`} aria-label="${t('Explorar','Explore')} ${flavor.name}">
      <span class="product-orbit" aria-hidden="true"></span>
      <span class="product-echo" aria-hidden="true">${flavor.shortName.toUpperCase()}</span>
      <div class="product-wrap">${photo(flavor, 'class="product-photo" fetchpriority="high" decoding="async"')}</div>
      <span class="product-shadow" aria-hidden="true"></span>
      <span class="product-caption" aria-hidden="true">${flavor.name}<span>${flavor.universe}</span></span>
      ${detail ? inspectionControls(getLanguage() === 'pt') : ''}
    </${detail ? 'div' : 'a'}>`;
  }

  function dock(current) {
    return `<div class="dock-shell"><div class="dock" role="group" aria-label="${t('Escolher sabor. Deslize para ver todos.','Choose a flavor. Swipe to view all.')}">
      ${flavors.map(flavor => flavor.available
        ? `<button class="dock-item" data-flavor="${flavor.id}" aria-pressed="${flavor.id === current.id}" aria-label="${flavor.shortName} — ${flavor.universe}">${flavor.art ? productArt(flavor, 'class="dock-photo" loading="lazy"', '') : '<img src="' + flavor.image + '" alt="" width="20" height="48" loading="lazy">'}<span>${flavor.shortName}</span></button>`
        : `<button class="dock-item planned" disabled aria-label="${flavor.shortName} — ${t('em breve','coming soon')}"><span class="planned-mark" style="--swatch:${flavor.palette.accent}" aria-hidden="true"></span><span>${flavor.shortName}<small>${t('Em breve','Coming soon')}</small></span></button>`).join('')}
    </div></div>`;
  }

  function hero(flavor, experience = false) {
    return `<section class="hero theme-${flavor.theme} ${experience ? 'experience-hero' : 'living-home'}" id="hero">
      ${world(flavor)}${experience ? '' : `<div class="living-atmosphere" aria-hidden="true">${worldSceneMarkup(flavor.id)}</div>`}
      <div class="hero-rail"><span class="universe-name">${flavor.universe}</span><span class="world-count"><b>${number(flavor.order)}</b> / 08</span></div>
      <div class="scene" id="scene">${scene(flavor)}</div>
      <div class="universe-bar"><span class="universe-title">${flavor.name}</span><span class="bar-caption">${t('ARRASTE PARA TROCAR','DRAG TO SWITCH')}</span><div class="universe-arrows"><button class="utility" data-action="previous" aria-label="${t('Universo anterior','Previous universe')}">${icon('arrow-left')}</button><button class="utility" data-action="next" aria-label="${t('Próximo universo','Next universe')}">${icon('arrow-right')}</button></div></div>
      ${dock(flavor)}
      ${experience ? `<div class="experience-controls"><button class="quiet" data-action="play" aria-pressed="false">${icon('play')}<span>${t('Iniciar jornada','Start journey')}</span></button><span class="experience-note">${t('Você controla o ritmo.','You set the pace.')}</span><a class="quiet" href="/">${t('Sair','Exit')} ${icon('x')}</a></div>` : `<a class="scroll-hint" href="#lineup">${t('Explore os universos','Explore the worlds')} ↓</a>`}
    </section>`;
  }

  function productCard(flavor, heading = 'h3') {
    if (!flavor.available) return `<article class="planned-card"><p class="product-label">${flavor.universe}</p><${heading}>${flavor.shortName}</${heading}><span class="planned-rule" style="--swatch:${flavor.palette.accent}"></span><p>${t('Em breve','Coming soon')}</p></article>`;
    return `<a class="product-card theme-${flavor.theme}" href="/flavors/${flavor.slug}" data-cursor="EXPLORE"><div class="card-copy"><p class="product-label">${flavor.universe}</p><${heading}>${flavor.shortName}</${heading}><span class="card-arrow">${icon('arrow-up-right')}</span></div><div class="card-product">${photo(flavor, 'loading="lazy" decoding="async"')}</div></a>`;
  }

  function lineup(full = false) {
    return `<section class="lineup" id="lineup"><div class="section-heading" data-page-enter><div><p class="product-label">RIFT / ${t('OS SABORES','THE LINEUP')}</p><h${full ? '1' : '2'}>${t('Cada lata.','Every can.')}<br><span>${t('Um outro mundo.','A different world.')}</span></h${full ? '1' : '2'}></div><p>${t('Escolha uma lata. Veja de perto.','Pick a can. Take a closer look.')}</p></div>
      ${full ? `<div class="catalog-controls"><label class="search-field">${icon('search')}<span class="sr-only">${t('Buscar sabores','Search flavors')}</span><input id="flavor-search" type="search" placeholder="${t('Buscar sabor ou universo','Search flavor or world')}" autocomplete="off"></label><div class="filters" role="group" aria-label="${t('Categoria','Category')}">${[['all',t('Todos','All')],['original','Original'],['ultra','Ultra'],['juice','Juice']].map(([id,label]) => `<button data-category="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('')}</div></div><p class="catalog-status" id="catalog-status" aria-live="polite"></p>` : ''}
      <div class="product-grid" id="product-grid">${(full ? flavors : activeFlavors).map(flavor => productCard(flavor, full ? 'h2' : 'h3')).join('')}</div>
      ${full ? '<p class="empty-results" id="empty-results" hidden>' + t('Nenhum sabor encontrado. Tente outro nome ou categoria.','No flavors found. Try a different name or category.') + '</p>' : `<a href="/flavors" class="plain-link all-worlds">${t('Ver os oito universos','View all eight worlds')} ${icon('arrow-up-right')}</a>`}
    </section>`;
  }

  function detail(flavor) {
    const entry = flavor.id === 'original' ? `<section class="original-entry" aria-labelledby="entry-title"><picture class="entry-landscape" aria-hidden="true"><img src="/images/entry/original-1536.webp" srcset="/images/entry/original-768.webp 768w, /images/entry/original-1280.webp 1280w, /images/entry/original-1536.webp 1536w" sizes="100vw" width="1536" height="864" alt="" fetchpriority="high" decoding="async"></picture><div class="entry-green-light" aria-hidden="true"></div><div class="entry-heading"><h1 id="entry-title">ORIGINAL</h1><p class="product-label">THE AWAKENING</p><a class="quiet entry-scroll" href="#detail-hero">${t('Descobrir a lata','Discover the can')} ↓</a></div></section>` : '';
    return `${entry}<section class="hero detail-hero theme-${flavor.theme}${flavor.id === 'original' ? ' entry-product' : ''} has-sub-background" id="detail-hero">${subBackground(flavor.id)}<div class="hero-rail"><a href="/flavors">← ${t('Todos os sabores','All flavors')}</a><span>${number(flavor.order)} / 08</span></div><div class="scene">${scene(flavor, true, flavor.id === 'original' ? 'h2' : 'h1')}</div><div class="detail-name"><span>${flavor.name}</span><span>${flavor.universe}</span></div></section>
      <section class="editorial theme-${flavor.theme}" id="story"><div class="editorial-art" aria-hidden="true"><span>${flavor.editorial.word}</span>${image(flavor, 'loading="lazy"')}</div><div class="editorial-copy" data-reveal><p class="product-label">${t('Dentro do universo','Inside the world')}</p><h2>${text(editorialCopy[flavor.id].title)}</h2><p>${text(editorialCopy[flavor.id].body)}</p><dl>${flavor.facts.map(fact => `<div><dt>${text(fact.label)}</dt><dd>${text(fact.value)}</dd></div>`).join('')}</dl></div></section>
      <details class="gallery detail-gallery theme-${flavor.theme}" id="gallery"><summary>${t('Ver detalhes da embalagem','View packaging details')}<span aria-hidden="true">+</span></summary><div class="gallery-content"><div class="gallery-heading"><p class="product-label">${t('Um olhar mais perto','A closer look')}</p><h2>${t('Nos detalhes.','In the details.')}</h2><p>${t('Escolha um detalhe para ampliar.','Choose a detail to enlarge.')}</p></div><div class="gallery-grid">${flavor.gallery.map((item,index) => `<figure><button class="gallery-photo focus-${item.focus}" data-gallery="${index}" aria-label="${t('Ampliar','Enlarge')} — ${text(item.caption)}" data-cursor="EXPLORE">${photo(flavor,'loading="lazy"')}</button><figcaption>${text(item.caption)}</figcaption></figure>`).join('')}</div></div></details>
      <a class="next-world theme-${nextFlavor(flavor.id).theme}" href="/flavors/${nextFlavor(flavor.id).slug}">${worldSceneMarkup(nextFlavor(flavor.id).id).replace('class="world-scene"','class="world-scene" aria-hidden="true"').replace('fetchpriority="high"','loading="lazy"')}<span class="next-world-copy"><small>${t('Continue explorando','Keep exploring')}</small><strong>${nextFlavor(flavor.id).universe}</strong></span>${icon('arrow-up-right',40)}</a>`;
  }

  function about() {
    return `<section class="about-page"><div class="section-heading" data-page-enter><div><p class="product-label">CREATIVE CASE STUDY</p><h1>BEYOND<br>THE CAN.</h1></div><p>${t('Uma experiência independente sobre identidade, produto e mundos que se conectam.','An independent experience about identity, product and interconnected worlds.')}</p></div>
      <div class="case-grid"><article><h2>${t('O desafio','The challenge')}</h2><p>${t('Transformar embalagens de uma mesma marca em universos próprios, mantendo uma experiência de navegação coerente.','Turn packaging from a single brand into individual worlds while keeping navigation coherent.')}</p></article><article><h2>${t('A direção','The direction')}</h2><p>${t('Mixed Art Direction e Hybrid Product Art. Fotografias reais de latas encontram oito cenários ilustrados, luz e movimento em 2D.','Mixed Art Direction and Hybrid Product Art. Real can photography meets eight illustrated scenes, lighting and 2D motion design.')}</p></article><article><h2>${t('O processo','The process')}</h2><p>${t('Original e Zero Ultra abriram o caminho. Hoje, oito sabores compartilham a navegação, com cenários e atmosferas próprios.','Original and Zero Ultra came first. Eight flavors now share the navigation, each with its own scene and atmosphere.')}</p></article><article><h2>${t('A experiência','The experience')}</h2><p>${t('Navegação por toque e teclado, preferências locais, PT/EN e uma jornada opcional. O controle de movimento respeita a preferência do sistema.','Touch and keyboard navigation, local preferences, PT/EN and an optional journey. Motion controls respect system preferences.')}</p></article></div>
      <section class="case-credits"><h2>${t('Construído na web.','Built on the web.')}</h2><p>Vite · JavaScript · GSAP / ScrollTrigger · CSS · Web Audio · Lucide</p><h3>${t('Estado do projeto','Project status')}</h3><p>${t('Oito universos disponíveis nesta versão, cada um com sua própria direção visual. As métricas de performance de campo ainda não foram medidas.','Eight worlds are available in this version, each with its own art direction. Field performance metrics have not yet been measured.')}</p><h3>${t('Créditos e direitos','Credits and rights')}</h3><p>${t('Fotografias de produto fornecidas pelo autor do projeto. Artes do GLITCH criadas com assistência de IA. Monster Energy e as embalagens pertencem aos respectivos titulares. A autorização de redistribuição das imagens de produto está pendente de confirmação.','Product photographs supplied by the project author. GLITCH artwork created with AI assistance. Monster Energy and its packaging belong to their respective owners. Redistribution rights for the product images await confirmation.')}</p><p>${t('Fontes Barlow Condensed e Inter, distribuídas sob SIL Open Font License. Ícones Lucide sob licença ISC. Efeitos sonoros sintetizados para o RIFT. Trilhas ambientais ainda pendentes.','Barlow Condensed and Inter fonts, distributed under the SIL Open Font License. Lucide icons under the ISC license. Sound effects synthesized for RIFT. Ambient soundtracks remain pending.')}</p><p>${t('Projeto independente de portfólio, sem afiliação oficial com a Monster Energy. Os nomes dos universos são conceitos criados para o RIFT.','Independent portfolio project, with no official affiliation with Monster Energy. Universe names are concepts created for RIFT.')}</p></section>
    </section>`;
  }

  function notFound() {
    return `<section class="error"><img src="/images/glitch-404.png" width="1671" height="941" alt="GLITCH"><div><p class="product-label">RIFT / ${t('UNIVERSO ERRADO','WRONG UNIVERSE')}</p><span class="error-number">404</span><h1>${t('Você caiu na fenda errada.','You took the wrong rift.')}</h1><p>“${t('Essa foi por minha conta.','That one is on me.')}”</p><a class="cta" href="/">${t('Voltar ao RIFT','Return to RIFT')} ${icon('arrow-right')}</a></div></section>`;
  }

  return { header, menu, footer, hero, scene, worldArt, lineup, detail, about, notFound, productCard, photo };
}
