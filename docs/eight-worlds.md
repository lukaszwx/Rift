# RIFT v0.7 — Eight Worlds Experience

## Escopo

O fundo da Home usa as oito artes aprovadas. Não foram geradas imagens novas nem retocados logotipos, personagens ou objetos. Os oito arquivos PNG foram comparados byte a byte com os uploads. Os produtos, suas máscaras, posições e proporções, fontes, títulos, descrições, CTAs, Floating Dock, navegação, idiomas e configurações permanecem aprovados.

O hash do conteúdo da Home a partir do rail, mais todos os detalhes e a Experience em PT/EN, continua igual à v0.5. `src/style.css`, `src/themes/expansion.css`, `src/data/flavors.js`, `src/data/expansion.js`, animações do produto e assets das latas não foram modificados. As novas imagens são decorativas, sem conteúdo adicional na árvore acessível.

## Mapeamento conferido visualmente

| Sabor | Universo | Upload final | Cenário |
| --- | --- | --- | --- |
| Original | THE AWAKENING | 01-140331.png | Lobo, lua verde e montanhas |
| Zero Ultra | THE SILENCE | 02-140338.png | Paisagem glacial e arco monumental |
| Mango Loco | THE WILD | 03-140299.png | Calavera e Día de Muertos |
| Pipeline Punch | THE RUSH | 04-140302.png | Surfista em onda tubular rosa |
| Ultra Paradise | THE ESCAPE | 08-140317.png | Corredeiras tropicais e caiaque |
| Ultra Fiesta Mango | THE PULSE | 05-140318.png | Festival mexicano azul e laranja |
| Pacific Punch | THE STORM | 06-140322.png | Navio pirata em tempestade |
| Ultra Watermelon | THE EDGE | 07-140323.png | Skate street vermelho e preto |

## Arquivos

| Caminho | Alteração |
| --- | --- |
| src/data/worldScenes.js | Registro dos oito cenários, fonte, resoluções, pontos focais desktop/móvel, área do quadro, overlays, iluminação, duração e efeitos |
| src/atmosphere/index.js | Carregamento, decodificação, pré-carga, crossfade GSAP, movimento ambiental, limpeza e adaptação de custo |
| src/atmosphere/requests.js | Exclusão de respostas antigas e cancelamento ao sair da Home |
| src/atmosphere/style.css | Integração absoluta atrás do conteúdo, cover, proteção de leitura e controles, responsividade |
| src/atmosphere/data.js | Configuração vetorial v0.6 retirada do runtime e substituída pelas artes |
| src/pages/views.js | Import e chamada do novo renderer de fundo, mantendo o restante do markup |
| public/images/scenes/ | 24 WebP, três resoluções para cada cenário |
| public/images/scenes/originals/ | Oito PNGs aprovados intactos |
| scripts/prepare-scenes.py | Conversão reprodutível opcional com Pillow |
| tests/world-scenes.test.js | Mapeamento, integridade, resolução, carga inicial, adjacência, falha e corrida de decodificação |
| tests/atmosphere.test.js | Validação das novas camadas, orçamento e preservação do conteúdo aprovado |
| README.md, docs/assets.md, package*.json | Registro da etapa e versão 0.7.0 |

## Integração e transições

Cada imagem usa `object-fit: cover`, mantendo proporção. Os pontos focais são individuais. No móvel, a imagem se concentra atrás da área do produto, com base cromática contínua sob o bloco de texto. Overlays em gradiente protegem a área esquerda, o rail e os controles inferiores. Não há filtros de cor.

A seleção é a mesma do sistema existente, incluindo dock, setas e teclado. O cenário novo só entra após carregamento e `decode()`. Enquanto isso, o anterior permanece. Cada solicitação recebe uma revisão; a resposta de uma seleção antiga nunca substitui a mais recente.

GSAP faz o crossfade em 1,05–1,25 s. Full acrescenta escala até 1,035 e deslocamento de 1,2% do quadro, separados da animação da lata. Há no máximo três estados na transição. A base opaca é preservada durante interrupções, mesmo quando um estado intermediário é descartado. Ao terminar resta um único cenário, sem transformações residuais.

Full oferece névoa e luz verde, neve, pétalas, espuma, spray, luz suave de festival, chuva e luz urbana, conforme o universo. São camadas de efeito externas à arte plana; os personagens não são deformados nem articulados. Balanced mantém o crossfade e desliga loops ambientais. Minimal troca sem movimento após a imagem estar pronta. A preferência de redução do sistema conserva prioridade pelo mecanismo existente.

Em telas até 800 px, conexões com economia de dados ou até quatro núcleos informados, o orçamento cai de 12 para quatro partículas. Economia de dados também desativa a pré-carga adjacente. Loops param fora da área visível ou com a aba oculta.

## Performance

- PNGs originais preservados; WebP de 768, 1280 e 1536 px, qualidade 84, sem alteração de conteúdo.
- Versões de 768 px entre aproximadamente 88 e 147 KiB. Maior derivado de 1536 px: 418.748 bytes.
- HTML inicial contém apenas uma imagem de cenário, com `srcset` e `sizes`. O navegador escolhe a resolução. O loader considera viewport e densidade de pixels.
- Depois do cenário ativo, somente os dois vizinhos são pré-carregados. Verificação inicial em 390 px registrou Original, Watermelon e Zero Ultra, todos em 768 px. Os demais apareceram na rede apenas durante a navegação.
- Somente opacity e transform são animados. Nenhum vídeo, Three.js, canvas, filtro SVG ou dependência nova de runtime.
- Bundle medido antes do empacotamento final: aproximadamente 76,21 kB JS gzip e 12,97 kB CSS gzip. O custo adicional principal são os cenários, carregados progressivamente.

## Verificações

1. 41 testes Vitest aprovados. Incluem a integridade dos oito PNGs, derivados WebP abaixo do orçamento, um único cenário no HTML inicial, adjacentes, respostas fora de ordem, cancelamento e recuperação após erro de rede.
2. Build Vite e pré-renderização estática concluídos. Referências e sitemap verificados separadamente antes de publicar.
3. Original e Zero Ultra integradas e apresentadas primeiro em prévia funcional, antes da inclusão dos outros seis cenários.
4. Revisão individual dos oito sabores no desktop e em iframe móvel de 390 px. Pontos focais ajustados após inspeção de lobo, surfista, caiaque, navio e skatista.
5. As oito seleções em larguras externas de 320, 390 e 768 px ficaram sem transbordamento horizontal. O scrollbar reduz a largura interna em 15 px neste ambiente.
6. Full, Balanced e Minimal conferidos. Minimal encerra com um estado e sem loops. A prioridade da redução do sistema é coberta pelos testes da fundação; não equivale a validação de todas as configurações de SO em aparelhos reais.
7. Rajadas de seleções pelos oito sabores em Full mantiveram a base com opacidade 1 e no máximo três estados. Estado final coerente entre dock, lata e cenário, sem scene-ghost residual.
8. Teclado, setas, CTA, detalhe e retorno à Home, além da troca PT/EN, conferidos. Detalhes e Experience permanecem fora do novo sistema.
9. Amostra diagnóstica de layout shift em 320 px registrou aproximadamente 0,0147 durante carga e sequência de seleção. Fontes reportadas foram lineup, dock, barra e título, sem atribuição à imagem do cenário. Isso não certifica CLS zero nem métricas de campo. Um acumulado anterior durante recarregamentos de desenvolvimento foi descartado como medida final.

## Pendências reais

Os logotipos permanecem nas artes originais, embora atenuados por enquadramento e overlays. Remoção efetiva exigiria uma etapa de edição das imagens aprovadas e não foi feita sob a restrição desta integração. Algumas marcas em equipamentos, bandeiras e velas continuam visíveis.

Testes em aparelhos físicos, auditoria completa WCAG e de estabilidade global/CLS, métricas de campo e validação em navegadores adicionais continuam pendentes. Não é declarado FPS nem aprovação global de Core Web Vitals. As pendências anteriores de trilhas ambientais, direitos de redistribuição e advisory transitivo das ferramentas permanecem registradas.
