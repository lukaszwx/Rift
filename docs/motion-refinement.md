# RIFT v0.7.1 — Refinamento de composição e movimento

Removidas as órbitas geométricas e os nomes gigantes atrás das latas de todos os sabores. Linhas decorativas, textura de grade e divisórias do hero ficam invisíveis sem alterar a geometria do layout. Os nomes nos títulos, dock, legendas e rótulos foram preservados. Nenhum asset de produto ou cenário foi alterado.

A troca deixa de recortar a lata com máscaras e usa deslocamento de até 20 px, escala discreta e crossfade. Produto e cenário compartilham a duração em `src/animations/motion.js`. A nova seleção espera o cenário decodificar; revisões antigas são ignoradas. Uma seleção em espera não bloqueia o avanço de setas ou teclado.

Durante interrupções, as saídas congelam o enquadramento, a tipografia e a rotação atuais antes da troca de tema. Até duas saídas podem continuar seu fade; ao final são removidas. O fundo mantém sua base opaca e o limite de três estados já existente. Em Full, há uma deriva lenta do enquadramento em desktop, entrada suave da página e iluminação com resposta discreta ao ponteiro. Balanced reduz o deslocamento e desliga a deriva contínua. Minimal e a redução do sistema mantêm prioridade.

Arquivos principais: `src/animations/index.js`, `src/animations/motion.js`, `src/atmosphere/index.js`, `src/atmosphere/style.css`, `src/main.js`. O conteúdo e o Floating Dock seguem aprovados.

Verificações: 43 testes Vitest, build Vite, conferência dos oito sabores no navegador, nomes e órbitas ocultos, sequência rápida de seleções, retorno a um cenário sem ghost residual, teclado com várias mudanças consecutivas, oito seleções em iframe de 390 px sem transbordamento e Minimal sem transformações ou camadas antigas. São testes de navegador remoto; não equivalem a medição em aparelho físico. Permanecem as pendências de auditoria completa e métricas de campo registradas na v0.7.
