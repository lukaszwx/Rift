// GLITCH aparece por descoberta ou depois de quatro trocas manuais de universo.
const expressions = [
  { name: ['Confiante', 'Confident'], line: ['Você achou a passagem.', 'You found the passage.'] },
  { name: ['Rindo', 'Laughing'], line: ['Essa foi boa.', 'That was a good one.'] },
  { name: ['Sério', 'Serious'], line: ['Olha por onde pisa.', 'Watch your step.'] },
  { name: ['Surpreso', 'Surprised'], line: ['Tá. Essa eu não esperava.', 'Okay. Did not see that coming.'] },
  { name: ['Brincalhão', 'Playful'], line: ['Só mais uma fenda?', 'One more rift?'] },
  { name: ['Pensativo', 'Thoughtful'], line: ['Tem mais coisa do outro lado.', 'There is more on the other side.'] },
];

export function createGlitch({ app, t, asset, enabled }) {
  let manualSwitches = 0;
  let seen = false;
  let expression = 0;
  let origin;
  try { seen = sessionStorage.getItem('rift-glitch-seen') === 'true'; } catch {}

  function portrait(index) {
    const x = index % 3 * 50;
    const y = Math.floor(index / 3) * 100;
    return `<span class="glitch-portrait" role="img" aria-label="GLITCH — ${t(...expressions[index].name)}" style="background-image:url('${asset('glitch-expressions.png')}');background-position:${x}% ${y}%"></span>`;
  }

  function open() {
    const dialog = document.querySelector('#glitch-dialog');
    origin = document.activeElement?.closest('.glitch-cameo')
      ? document.querySelector('[data-action="next"]')
      : document.activeElement;
    expression = 0;
    seen = true;
    try { sessionStorage.setItem('rift-glitch-seen', 'true'); } catch {}
    dialog.innerHTML = `<form method="dialog"><button class="close utility" aria-label="${t('Fechar','Close')}">×</button></form>
      <div class="glitch-art"><img src="${asset('glitch-main.png')}" alt="GLITCH" width="1024" height="1536"></div>
      <div class="glitch-story"><p class="product-label">RIFT INK</p><h2 id="glitch-title">${t('Você me encontrou.', 'You found me.')}</h2>
        <p>${t('Eu sou o GLITCH. Às vezes a melhor parte fica fora do caminho.', 'I am GLITCH. Sometimes the best part is off the beaten path.')}</p>
        <button class="plain-link" data-glitch="expressions">${t('Conhecer as expressões','Meet the expressions')} →</button>
        <button class="plain-link" data-glitch="easter">${t('O que você está escondendo?','What are you hiding?')} ↗</button>
        <div id="glitch-discovery" aria-live="polite"></div></div>`;
    dialog.addEventListener('close', () => origin?.isConnected && origin.focus(), { once: true });
    dialog.showModal();
    document.querySelector('.glitch-cameo')?.remove();
  }

  function showExpression() {
    const keepFocus = document.activeElement?.dataset.glitch === 'next';
    document.querySelector('#glitch-discovery').innerHTML = `<div class="expression-view">${portrait(expression)}<div><p>“${t(...expressions[expression].line)}”</p><button class="plain-link" data-glitch="next">${t('Outra expressão','Another expression')} →</button></div></div>`;
    if (keepFocus) document.querySelector('[data-glitch="next"]').focus();
  }

  app.addEventListener('click', event => {
    const button = event.target.closest('[data-glitch]');
    if (!button) return;
    switch (button.dataset.glitch) {
      case 'open': open(); break;
      case 'dismiss':
        button.closest('.glitch-cameo')?.remove();
        document.querySelector('[data-action="next"]')?.focus({ preventScroll: true });
        break;
      case 'expressions': showExpression(); break;
      case 'next': expression = (expression + 1) % expressions.length; showExpression(); break;
      case 'easter':
        document.querySelector('#glitch-discovery').innerHTML = `<figure class="glitch-secret"><img src="${asset('glitch-easter.png')}" alt="${t('GLITCH agachado com uma lata na mão','GLITCH crouching with a can in his hand')}" width="1671" height="941"><figcaption>“${t('Entre uma fenda e outra, uma pausa.', 'Between rifts, a break.')}”</figcaption></figure>`;
        break;
    }
  });

  return {
    dialog: () => '<dialog id="glitch-dialog" class="glitch-dialog" aria-labelledby="glitch-title"></dialog>',
    manualSwitch() {
      manualSwitches++;
      if (manualSwitches < 4 || seen || !enabled() || !document.querySelector('#hero')) return;
      seen = true;
      try { sessionStorage.setItem('rift-glitch-seen', 'true'); } catch {}
      document.querySelector('#hero').insertAdjacentHTML('beforeend', `<aside class="glitch-cameo" aria-label="GLITCH">${portrait(0)}<div><b>GLITCH</b><p>${t('Você gosta de atravessar fendas, hein?', 'You like crossing rifts, huh?')}</p><button class="plain-link" data-glitch="open">${t('Encontrar GLITCH','Meet GLITCH')} ↗</button></div><button class="cameo-close" data-glitch="dismiss" aria-label="${t('Dispensar GLITCH','Dismiss GLITCH')}">×</button></aside>`);
    },
  };
}
