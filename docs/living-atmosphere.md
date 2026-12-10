# RIFT v0.6 — Living Atmosphere

## Escopo e preservação

Apenas o fundo da Home recebe o sistema novo. Original, Zero Ultra, os seis JPEGs, máscaras de produto, dimensões, tipografia, textos, cenas, Floating Dock e navegação mantêm a v0.5. `style.css` e `themes/expansion.css` permanecem idênticos. Catálogo, detalhes e Experience não recebem a atmosfera nova.

O teste de preservação compara hashes dos conteúdos da Home após as camadas de fundo, dos detalhes e da Experience em PT/EN para os oito sabores, com a saída da v0.5. Os testes anteriores continuam ativos.

## Arquitetura

`data.js` configura paletas, intensidade, geometria e ritmo. `style.css` posiciona cinco camadas sem ocupar espaço no layout. `index.js` controla montagem, troca e descarte GSAP.

1. Base opaca com gradientes por sabor.
2. Iluminação com dois halos, sem camada sobre o rótulo.
3. Estrutura SVG abstrata, concentrada atrás da lata.
4. Partículas pequenas, sem filtros SVG ou sombras animadas.
5. Vinheta com proteção à área textual.

| Sabor | Estrutura |
| --- | --- |
| Original | Ruptura angular, fragmentos e luz verde recortada |
| Zero Ultra | Arcos descontínuos e auréola quase dissolvida |
| Mango Loco | Expansão orgânica e pétalas tropicais |
| Pipeline Punch | Correntes elípticas e ondas largas |
| Ultra Paradise | Folhas e nervuras de uma copa aberta |
| Ultra Fiesta Mango | Arcos de ressonância e marcas de frequência |
| Pacific Punch | Rosa dos ventos fragmentada e linhas de maré |
| Ultra Watermelon | Planos diagonais e fraturas geométricas |

A troca sobrepõe a nova composição opaca à composição atual. GSAP interrompe os tweens anteriores sem apagar o fundo. Há no máximo três estados durante interrupções rápidas e um ao concluir. Sem recursos de rede por troca, vídeo, Three.js, canvas ou raster novo.

## Movimento e custo

Full usa transformações lentas e 14 partículas no desktop. Até 800 px são cinco partículas e nenhuma rotação da estrutura vetorial. Balanced mantém a atmosfera estática, com transição suave entre sabores. Minimal troca imediatamente, sem partículas nem loops. A preferência do sistema usa o mecanismo existente, com prioridade sobre Full. Mudanças de preferência encerram os tweens e limpam os estados antigos. IntersectionObserver e visibilitychange suspendem os loops fora da área visível ou em aba oculta.

O novo bundle mede aproximadamente 76,54 kB JS gzip e 13,03 kB CSS gzip, contra 73,89 kB e 12,41 kB na v0.5. Acréscimo combinado aproximado de 3,27 kB comprimidos. Nenhuma dependência de runtime adicionada. Não equivale a uma medição de Core Web Vitals ou FPS em aparelho físico.

## Verificação

- 28 testes automatizados, incluindo oito estruturas diferentes, cinco camadas, limite de partículas, níveis de movimento, prioridade de redução do sistema e preservação de conteúdo v0.5.
- Build estático com 22 HTMLs e sitemap mantidos.
- Original e Zero Ultra inspecionadas primeiro no navegador para contraste, proteção textual e protagonismo da lata.
- Troca rápida pelos oito sabores em Full, estado final coerente e retorno a um único estado de atmosfera.
- Catálogo sem instância da atmosfera e retorno à Home verificados.
- Oito seleções em larguras externas de 320 e 390 px em iframe, sem transbordamento horizontal. Não equivale a aparelho físico.
- Minimal verificado no navegador com um estado, sem transformação e partículas ocultas.
- Partículas móveis limitadas a cinco. Composições SVG não interativas, ocultas da árvore acessível.

A amostragem experimental de frames no navegador remoto não produziu uma medida utilizável. Não é declarado FPS. Auditoria completa WCAG, teste físico e métricas de campo continuam pendentes, como nas versões anteriores.
