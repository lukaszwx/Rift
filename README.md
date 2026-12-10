# Rift

Experiência independente de portfólio inspirada na Monster Energy, sem afiliação oficial. A v0.7 integra oito cenários artísticos aprovados exclusivamente à Home e mantém os oito universos e segue o Documento Mestre de Requisitos v1.0 fornecido em 17/11/2026.

## Rodar

Use Node.js 22 ou superior.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

O build gera HTML pré-renderizado, assets locais, sitemap e robots em `dist/`. Publique essa pasta em um host estático com `404.html` e fallback para URLs desconhecidas. As rotas principais também têm seu próprio `index.html`.

## Rotas

- `/` — Original inicial, seleção contínua dos oito universos e dock com oito fotografias reais.
- `/flavors` — catálogo, pesquisa e filtros das categorias verificadas.
- `/flavors/:slug` — oito páginas individuais, galeria e próximo sabor.
- `/experience` — jornada opcional com reprodução/pausa, anterior/próximo e saída.
- `/about` — case study, estado real do projeto e créditos.
- URLs desconhecidas — 404 com GLITCH.
- `/catalogo` e `/sabores/:slug` — compatibilidade com versões anteriores.

Os oito sabores estão disponíveis. Mango Loco, Pipeline Punch e Pacific Punch compõem o filtro Juice, conforme a classificação oficial.

## Código

- `src/data/flavors.js` — conteúdo PT/EN, ordem, imagens, paletas e disponibilidade.
- `src/data/worldScenes.js` — mapeamento das oito artes, resoluções, focos, overlays e efeitos.
- `src/atmosphere/` — carregamento com decodificação, crossfade GSAP interrompível e efeitos ambientais.
- `src/data/expansion.js` — seis novos universos, conteúdo bilíngue, máscaras e parâmetros de movimento.
- `src/themes/expansion.css` — direções visuais isoladas da folha v0.4.
- `src/components/product-art.js` — apresentação das fotografias originais com máscaras CSS.
- `src/router/` — rotas e compatibilidade com os links antigos.
- `src/i18n/` e `src/utils/preferences.js` — idioma, persistência e migração de preferências.
- `src/pages/views.js` — páginas e componentes visuais compartilhados.
- `src/animations/` — Rift Reveal, Energy Field e limpeza de animações GSAP/ScrollTrigger.
- `src/audio/` — efeitos originais sintetizados com Web Audio.
- `src/glitch.js` — personagem, expressões e easter egg. Aparição automática restrita à Experience.
- `src/components/icons.js` — Lucide.
- `scripts/pages.mjs` — pré-renderização, SEO e CSP do build.
- `tests/` — 41 testes de fundação, expansão e preservação dos dois universos aprovados.

As galerias apresentam recortes da mesma fotografia frontal fornecida. Não representam novos ângulos da embalagem. O áudio começa desligado. As trilhas ambientais permanecem pendentes. Movimento mínimo e a preferência de redução do sistema desativam os efeitos principais.

Veja `docs/implementation-status.md` para auditoria, validações e pendências. Procedência e direitos estão em `docs/assets.md`.

A integração dos cenários, o mapeamento dos arquivos e os limites dos testes estão em `docs/eight-worlds.md`. Os derivados WebP estão prontos no repositório. `scripts/prepare-scenes.py` permite regenerá-los com Pillow, sem necessidade de ferramenta de imagem no runtime.

O refinamento 0.7.1 remove decoração de grade e nomes gigantes, e coordena as transições de produto e cenário. Ver `docs/motion-refinement.md`.
