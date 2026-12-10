import { expansionWorlds } from './expansion.js';
// Universos aprovados. A expansão mantém íntegros os dados de Original e Zero Ultra.
export const flavors = [
  {
    id: 'original', slug: 'original', name: 'Monster Original', shortName: 'Original',
    universe: 'THE AWAKENING', order: 1, category: 'original', available: true,
    theme: 'original', image: '/images/original.webp', width: 620, height: 1540,
    palette: { background: '#090c09', foreground: '#f3f4ee', accent: '#b9f83a' },
    headline: { pt: ['LIBERE', 'O', 'INESPERADO.'], en: ['UNLEASH', 'THE', 'UNKNOWN.'] },
    description: {
      pt: 'A lata preta. A garra verde. O ponto de partida para um universo sem limites.',
      en: 'The black can. The green claw. The starting point for a world without limits.',
    },
    story: {
      pt: 'Preto profundo, luz ácida e uma garra que rasga a escuridão. The Awakening traduz a identidade visual da lata Original em um mundo de tensão e movimento.',
      en: 'Deep black, acid light and a claw tearing through darkness. The Awakening translates the Original can into a world of tension and motion.',
    },
    editorial: {
      title: { pt: 'O começo de tudo.', en: 'Where it begins.' },
      body: { pt: 'A garra verde encontra o preto em uma composição de contraste intenso. Recortes angulares abrem o cenário. A luz acompanha o metal, revelando a embalagem por inteiro.', en: 'The green claw meets black in a high-contrast composition. Angular cuts open the environment. Light follows the metal, revealing the entire can.' },
      word: 'RAW',
    },
    gallery: [
      { focus: 'full', caption: { pt: 'A embalagem Original.', en: 'The Original can.' } },
      { focus: 'claw', caption: { pt: 'Verde sobre preto.', en: 'Green on black.' } },
      { focus: 'metal', caption: { pt: 'Luz, metal e contraste.', en: 'Light, metal and contrast.' } },
    ],
    facts: [
      { label: { pt: 'Produto', en: 'Product' }, value: 'Monster Energy' },
      { label: { pt: 'Identidade visual', en: 'Visual identity' }, value: { pt: 'Preto e verde', en: 'Black and green' } },
    ],
    source: 'Fotos fornecidas pelo usuário. Direitos de redistribuição não confirmados.',
    audio: { ambience: null, effect: 'synth-original' },
  },
  {
    id: 'zero-ultra', slug: 'zero-ultra', name: 'Monster Zero Ultra', shortName: 'Zero Ultra',
    universe: 'THE SILENCE', order: 2, category: 'ultra', available: true,
    theme: 'ultra', image: '/images/zero-ultra.webp', width: 620, height: 1540,
    palette: { background: '#e9edef', foreground: '#142026', accent: '#304d58' },
    headline: { pt: ['O SILÊNCIO', 'TAMBÉM', 'É FORÇA.'], en: ['SILENCE', 'HAS', 'POWER.'] },
    description: {
      pt: 'Branco, prata e uma nova frequência. Atravesse para o outro lado da energia.',
      en: 'White, silver and a new frequency. Cross over to the other side of energy.',
    },
    story: {
      pt: 'O acabamento prateado e os ornamentos da lata inspiram The Silence. O universo abre espaço para uma atmosfera glacial, luz suave e reflexos metálicos.',
      en: 'The can’s silver finish and ornament inspire The Silence. This world opens into a glacial atmosphere, soft light and metallic reflections.',
    },
    editorial: {
      title: { pt: 'Uma outra frequência.', en: 'A different frequency.' },
      body: { pt: 'Os desenhos da embalagem aparecem entre planos de luz. Branco, prata e azul-gelo criam um espaço de pausa. A composição respira, enquanto a lata permanece no centro.', en: 'The packaging’s ornament appears between planes of light. White, silver and ice blue create a space to pause. The composition breathes, with the can at its center.' },
      word: 'SILENCE',
    },
    gallery: [
      { focus: 'full', caption: { pt: 'A embalagem Zero Ultra.', en: 'The Zero Ultra can.' } },
      { focus: 'claw', caption: { pt: 'A garra em prata.', en: 'The silver claw.' } },
      { focus: 'metal', caption: { pt: 'Ornamentos em detalhe.', en: 'Ornament in detail.' } },
    ],
    facts: [
      { label: { pt: 'Produto', en: 'Product' }, value: 'Monster Zero Ultra' },
      { label: { pt: 'Rótulo', en: 'Label' }, value: { pt: 'Zero açúcar', en: 'Zero sugar' }, source: 'Texto visível na foto enviada.' },
    ],
    source: 'Fotos fornecidas pelo usuário. Direitos de redistribuição não confirmados.',
    audio: { ambience: null, effect: 'synth-ultra' },
  },
  ...expansionWorlds,
];
export const activeFlavors = flavors.filter(flavor => flavor.available);
export const getFlavor = slug => flavors.find(flavor => flavor.slug === slug);
export const nextFlavor = (id, direction = 1) => {
  const index = activeFlavors.findIndex(flavor => flavor.id === id);
  return activeFlavors[(Math.max(0, index) + direction + activeFlavors.length) % activeFlavors.length];
};

export function filterFlavors(query, category = 'all') {
  const normalized = query.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  return flavors.filter(flavor =>
    (category === 'all' || flavor.category === category) &&
    `${flavor.name} ${flavor.universe}`.toLowerCase().includes(normalized));
}
