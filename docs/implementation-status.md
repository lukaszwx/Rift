# Auditoria e acompanhamento do documento mestre

Base de escopo — Documento Mestre de Requisitos e Plano de Implementação v1.0, recebido em 17/11/2026.

## Auditoria da versão anterior

Funcionavam Vite/GSAP, as fotos recortadas, seleção de dois produtos, preferências locais, PT/EN básico, a arte sem texto do 404 e os assets do GLITCH.

Foram identificadas rotas divergentes, apenas dois itens no dock e contador, composição escura para Zero Ultra, nomes incorretos entre os sabores futuros, ausência de About e pesquisa, movimento de sistema substituível pelo modo full e aparições automáticas de GLITCH na Home.

A atualização reaproveita assets, conteúdo conceitual aprovado e integração do personagem. A fundação foi modularizada para alinhar a implementação ao documento.

## Estado por requisito

| Área | Implementado nesta versão | Pendente |
| --- | --- | --- |
| Fundação | Vite, JS, módulos de dados, router, i18n, áudio, GSAP/ScrollTrigger, Lucide e Vitest | Suite Playwright independente para CI |
| Home | Original inicial, contador 01/08, dock horizontal com miniaturas dos dois produtos e seis cadastros futuros | Fotografias dos seis restantes |
| Dual Universe | Original industrial, Zero Ultra clara, navegação contínua para detalhe, máscaras distintas e transições redirecionáveis | Revisão visual do autor |
| Navegação | /flavors, /flavors/:slug, /experience, /about, aliases legados, menu mobile e histórico | Testes em navegadores adicionais |
| Catálogo | Oito nomes na ordem aprovada, pesquisa e filtros All/Original/Ultra | Categorias dos seis futuros e filtro Juice |
| Detalhes | Textos conceituais, fatos limitados ao material fornecido, estudos da foto frontal e galeria ampliável | Outros ângulos e editoriais reais |
| Experience | Play/pause, anterior/próximo, dock, saída imediata, áudio opcional e movimento configurável | Trilhas ambientais específicas |
| GLITCH | Master, seis expressões, easter egg e 404. Aparição especial restrita à Experience | Revisão visual final de todos os recortes |
| Preferências | Detecção PT/EN, fallback EN, troca salva, Full/Balanced/Minimal, volume, áudio e cursor | Conferência com leitores de tela reais |
| Acessibilidade | Teclado, foco visível, dialogs nativos, prioridade de prefers-reduced-motion, galeria e alvos principais de 44px | Auditoria WCAG 2.2 AA completa |
| SEO | HTML pré-renderizado, metadados por rota, canonical, sitemap, robots e OG por produto | Confirmação pública de indexação e prévias externas |
| Assets | Fotos reais, proporções preservadas, sombras/luzes em CSS, fontes locais, carregamento diferido | Autorização de redistribuição das fotos |
| Segurança | Sem backend/segredos/tracking, CSP no build, dependências revisadas | Advisory transitivo de picomatch na cadeia de ferramentas |
| Performance | Bundle estático, imagens com dimensões, lazy loading e próximo produto pré-carregado | Métricas de campo LCP/INP/CLS |

## Validações

- 12 testes Vitest aprovados para deep links, aliases, rotas inexistentes, seleção dos sabores disponíveis, pesquisa/categoria, migração de preferências, armazenamento bloqueado e prioridade de movimento reduzido.
- Build Vite com pré-renderização concluído.
- Conferência no navegador para Home desktop, Zero Ultra clara, navegação Home → detalhe e refresh de /flavors/zero-ultra.
- Trocas rápidas de sabor, movimento mínimo, limpeza de máscara e ausência de GLITCH automático na Home.
- Pesquisa do catálogo por “silence”.
- Falha real de URL de imagem testada temporariamente. O placeholder traduzido apareceu, e a referência correta foi restaurada.
- As dez entradas HTML do build foram verificadas quanto a H1, canonical, Open Graph, CSP e referências de assets. Sitemap XML válido.
- npm audit --omit=dev terminou sem alertas. A auditoria completa mantém a pendência transitiva de desenvolvimento descrita abaixo.
- Conferência responsiva em iframe com largura externa de 320 e 390 px. O scrollbar ocupa parte da largura interna. Não equivale a teste em aparelho físico.
- Menu mobile, foco inicial e conteúdo em largura mínima.
- Revisão de fontes e licença Lucide pelos arquivos dos pacotes.
- npm audit identificou advisory de picomatch <=4.0.7 na cadeia Vite/Vitest. A versão mais recente disponível no registro consultado foi 4.0.7. A correção automática propunha downgrade incompatível com o peer de Vitest. Nenhuma resolução forçada foi aplicada. Vite/Vitest são dependências de desenvolvimento e não são servidas como runtime no deploy estático.

## v0.5 — Six Worlds Expansion

A v0.4 aprovada permanece como base. Os objetos de Original e Zero Ultra são comparados integralmente a um snapshot anterior à expansão. O SHA-256 da folha `src/style.css` permanece idêntico. Os novos estilos ficam em arquivo separado e os parâmetros de animação mantêm o comportamento anterior quando não há configuração de expansão.

| Universo | Direção exclusiva | Estado |
| --- | --- | --- |
| Mango Loco / THE WILD | Turquesa e laranja, sol orgânico, vegetação gráfica, movimento amplo | Integrado primeiro e validado antes dos demais |
| Pipeline Punch / THE RUSH | Rosa e coral, ondas elípticas, deriva suave | Integrado |
| Ultra Paradise / THE ESCAPE | Verde claro, horizontes e folhas, atmosfera aberta | Integrado |
| Ultra Fiesta Mango / THE PULSE | Azul profundo e ouro, anéis de frequência, ritmo de palco | Integrado |
| Pacific Punch / THE STORM | Vinho e areia, gravuras náuticas, título serifado | Integrado |
| Ultra Watermelon / THE EDGE | Vermelho e preto, recortes geométricos, tipografia compacta | Integrado |

A tabela anterior registra o marco v0.4. Nesta expansão, Home, dock, catálogo, filtros e Experience passam a oito produtos ativos. As oito páginas de detalhes, galerias, sequência circular e aliases são gerados pelo mesmo sistema modular. Conteúdo novo tem PT/EN. O filtro Juice agora está habilitado e sua classificação foi conferida. Os seis assets reais foram recebidos e substituem todos os cadastros planejados.

### Validação v0.5

- 24 testes Vitest aprovados, incluindo preservação dos primeiros dois universos, hash do CSS aprovado, ciclo dos oito sabores, filtro Juice, oito itens ativos no dock, conteúdo bilíngue e imagens válidas com máscaras dentro das dimensões originais.
- Build Vite e pré-renderização das rotas concluídos.
- Inspeção visual das seis novas composições desktop no navegador.
- Conferência responsiva das oito páginas em iframe de 320 px, Mango Loco em 390 px e seis novos universos em 768 px. Sem transbordamento horizontal nesses cenários. Não equivale a teste em aparelho físico.
- Trocas rápidas dos oito sabores com movimento completo. Ao terminar, tema, fotografia e seleção concordam, sem camadas de transição abandonadas.
- Filtro Juice mostra três itens. Catálogo e detalhes em inglês conferidos. Deep link Mango Loco recarregado e galeria ampliável verificada.
- Fotografias de expansão mantidas byte a byte. Recortes somente na apresentação CSS.

### Pendências preservadas

Trilhas ambientais aprovadas, autorização de redistribuição das fotos, outros ângulos reais, auditoria completa WCAG com leitores de tela, aparelhos físicos, navegadores adicionais e métricas de campo continuam pendentes. O advisory transitivo de desenvolvimento registrado na v0.4 não foi resolvido nesta expansão. Não há declaração de certificação WCAG ou Core Web Vitals medidos.

## v0.7 — Eight Worlds Experience

Oito cenários aprovados substituem o fundo vetorial da Home. O registro completo de arquivos, carregamento, transições, testes e pendências está em `docs/eight-worlds.md`. Os marcos v0.4–v0.6 acima são históricos.
