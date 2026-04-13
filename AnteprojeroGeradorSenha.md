\## Requisitos obrigatórios



\### 1. Estrutura e arquitetura

\- Código em um único arquivo HTML (estilo inline ou <style>, JS inline ou módulos internos) – ou separado em arquivos .js/.css, mas fácil de rodar localmente.

\- \*\*Arquitetura MVC explícita\*\* no front-end:

&#x20; - \*\*Model\*\*: gerencia dados (opções do usuário, histórico, tema). Salva e carrega do localStorage.

&#x20; - \*\*View\*\*: renderiza a interface usando Material Design 3 Expressivo (componentes com sombras, bordas arredondadas, transições, tipografia clara). Responsivo.

&#x20; - \*\*Controller\*\*: lida com eventos (cliques, mudanças de opções, troca de idioma/tema) e orquestra Model + View.

\- \*\*POO\*\* (classes ES6) com \*\*SOLID\*\* (ex: classe de geração de senha responsabilidade única, interface de validação, etc.).

\- \*\*Design Patterns\*\* visíveis:

&#x20; - Factory: para criar instâncias de geradores de senha com diferentes regras.

&#x20; - Strategy: para diferentes algoritmos de geração (aleatório, passphrase, etc.) – pelo menos dois.

&#x20; - Observer/EventEmitter: para reagir a mudanças de opções e atualizar a View.

&#x20; - Singleton: para o gerenciador de histórico e localStorage.

\- \*\*Microsserviços simulados\*\*: divida a lógica em módulos JS (ES6 modules conceituais) que se comunicam via eventos ou injeção de dependência. Ex: `PasswordGeneratorService`, `HistoryService`, `I18nService`, `ThemeService`. Eles não precisam de rede, apenas encapsulamento.



\### 2. Interface e UX (Material Design 3 Expressivo)

\- Layout centralizado, cartão principal para gerar senha, cartão secundário para histórico.

\- Botão \*\*GERAR SENHA\*\* (grande, com ícone de atualizar).

\- Botão \*\*COPIAR SENHA\*\* (com feedback visual: "Copiado!" em snackbar ou tooltip).

\- \*\*Histórico apagável local\*\*: mostra as últimas 10 senhas geradas, com data/hora, e um botão "Limpar histórico" que apaga do localStorage e da UI.

\- \*\*Submenu de opções\*\* (expansível ou em modal/accordion) com controles:

&#x20; - Comprimento mínimo: slider ou input number (14 a 30, padrão 16).

&#x20; - Comprimento máximo: slider ou input number (14 a 30, padrão 16 – pode ser fixo ou intervalo).

&#x20; - Checkboxes para incluir: Maiúsculas, Minúsculas, Números, Símbolos (padrão todos ativos).

&#x20; - Checkboxes para proibir: Sequências lógicas (ex: "123", "abc"), Caracteres repetidos (3+ vezes), Palavras de dicionário comum (pode usar uma lista básica embutida de 20 palavras comuns como "password", "admin", "qwerty").

&#x20; - Botão "Aplicar/Avançado" – as opções são salvas no localStorage e usadas na próxima geração.

\- \*\*Toggle Dark/White Mode\*\* (ícone de lua/sol) – salva preferência.

\- \*\*Seletor de idioma\*\* (bandeiras ou dropdown): Português (BR), Inglês, Espanhol, Francês, Alemão. Troca dinâmica de todo o texto da interface sem recarregar.



\### 3. Lógica de geração de senha forte (rigorosa)

\- Algoritmo deve respeitar as opções ativas.

\- \*\*Comprimento\*\*: o usuário pode definir um tamanho exato (ex: 16) ou um intervalo? Vamos simplificar: um único controle "Comprimento da senha" (14-30, padrão 16).

\- \*\*Diversidade\*\*: usar aleatoriamente caracteres de cada categoria selecionada.

\- \*\*Proibições\*\* (quando ativadas):

&#x20; - Nada de sequências (detectar substrings "123", "234", "abc", "bcd" etc. – pode ser case-insensitive).

&#x20; - Nada de repetições de um mesmo caractere 3+ vezes seguidas (ex: "aaa", "111").

&#x20; - Nada de palavras comuns (verificar contra uma lista pequena embutida de 20 palavras, incluindo variações com números/símbolos no meio? Apenas exato por enquanto).

\- \*\*Garantia\*\* de que a senha gerada atende a todas as regras ativas. Se for impossível (ex: nenhum tipo de caractere selecionado), exibir erro amigável.

\- \*\*Performance\*\*: gerar senha em O(n) e validar em O(n). Se falhar na validação, regenerar automaticamente (com limite de 10 tentativas).



\### 4. Persistência e PWA

\- \*\*localStorage\*\*: salvar histórico (array de objetos `{ password, timestamp, id }`), opções do submenu, tema, idioma.

\- \*\*Manifesto para PWA\*\* (gerado dinamicamente via link ou bloco JSON no HTML? O melhor é criar um arquivo manifest.json embutido via `<link rel="manifest">` com conteúdo gerado em base64? Não é prático. Peça para gerar um manifesto.json separado ou usar um blob URL. Prefiro que o código HTML gere o manifesto via JavaScript e crie um blob:URL para o link. Mas para simplicidade, instrua a IA a criar um manifesto estático inline usando um objeto e `URL.createObjectURL`). 

&#x20; - Exigir: `name`, `short\_name`, `start\_url`, `display: "standalone"`, `theme\_color`, `background\_color`, ícones (pode usar emojis ou ícones de Material Icons, mas sem imagens externas – usar data:image/svg+xml).

\- \*\*Service Worker\*\* básico para cache offline (cache do app shell). Deve registrar e fornecer fallback.



\### 5. Tratamento de erros e falhas

\- Try/catch em todas as operações de localStorage, geração de senha, cópia para clipboard (fallback com document.execCommand).

\- Exibir mensagens de erro em snackbar ou toast, traduzidas para o idioma atual.

\- Se o navegador não suportar Service Worker ou PWA, apenas não registrar e continuar funcionando.



\### 6. Código comentado e visual

\- Use blocos de comentários com desenhos ASCII para separar as seções principais, ex:

```

/\* =============================================

&#x20;  🧠 MODEL - Gerenciamento de Estado e Storage

&#x20;  ============================================= \*/

```

\- Comente cada método importante, explicando o padrão usado (ex: "Factory Method para criar o Strategy de geração").



\### 7. Compatibilidade

\- Rodar sem erros no \*\*Chrome\*\* (última versão) e \*\*Safari\*\* (última versão).

\- Sem dependências externas (exceto Google Fonts para Roboto e Material Icons – pode usar CDN, mas permitido). Prefira ícones via Unicode ou Font Awesome local? Pode usar Material Icons CDN: `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined` (opcional, mas não obrigatório).



\### 8. Formato de saída esperado

\- Um único arquivo HTML completo (pode conter `<style>` e `<script>` internos). O código deve ser auto-contido, copiar e colar em um arquivo `.html` e abrir no navegador para funcionar imediatamente.

\- O código deve ser legível, indentado, sem minificação.



\## Exemplo de comportamento desejado (não precisa ser exato, mas inspirador)



1\. Usuário abre a página. Vê uma senha inicial gerada com opções padrão (16 chars, tudo ativo, proibições ligadas).

2\. Clica em "GERAR" – nova senha aparece, e a anterior vai para o histórico (se diferente).

3\. Clica em "COPIAR" – mensagem "Copiado!" aparece.

4\. Abre o submenu, altera comprimento para 20, desativa números. Aplica. Próxima geração usa as novas regras.

5\. Muda idioma para Espanhol – todos os textos (rótulos, botões, mensagens de erro) mudam instantaneamente.

6\. Alterna para dark mode – cores e fundo mudam.

7\. Fecha e reabre a página – histórico, opções, tema e idioma são restaurados.

8\. Instala como PWA (opcional) – funciona offline básico.



\## Restrições adicionais

\- Não use bibliotecas externas de UI (ex: Bootstrap, Tailwind) – apenas CSS puro + Material Design 3 inspirado (use variáveis CSS, bordas, transições).

\- O código não pode depender de servidor – tudo local.

\- O gerador de senha \*\*deve evitar vieses fracos\*\* (ex: usar `crypto.getRandomValues` para entropia real, não `Math.random`).



Agora, gere o código completo com tudo isso. Priorize a funcionalidade correta sobre a perfeição visual, mas o visual deve ser agradável e moderno (MD3). Se houver trade-offs, explique em comentários.



\## 🔍 Análise de Requisitos – Pontos de Atenção



| Requisito | Viabilidade / Observação | Sugestão |

|-----------|------------------------|-----------|

| \*\*Microsserviços\*\* | Em um HTML estático com JS, não há servidor. Microsserviços exigem back-end real. | Substituir por \*\*módulos JS independentes\*\* (ES6 modules) que simulam serviços separados, ou por \*\*Service Workers\*\* para cache/offline. |

| \*\*MVC separado\*\* | Totalmente viável no front-end: Model (dados, localStorage), View (DOM, Material Design 3), Controller (eventos, lógica de negócio). | Manter. Especificar que o Controller não deve tocar no DOM diretamente. |

| \*\*POO + SOLID + Design Patterns\*\* | Viável. Padrões sugeridos: \*\*Factory\*\* (para criar senhas com diferentes regras), \*\*Strategy\*\* (algoritmos de geração), \*\*Observer\*\* (para atualizar UI quando opções mudam), \*\*Singleton\*\* (para gerenciador de histórico). | Incluir no prompt a lista de padrões desejados. |

| \*\*PWA (manifest + service worker)\*\* | Viável. Exigir que o Service Worker faça cache básico para funcionar offline. | Especificar que o manifesto deve ter nome, short\_name, start\_url, display: standalone, tema e cor de fundo. |

| \*\*Multilíngue (5 idiomas)\*\* | Viável. Sugerir usar um objeto de traduções e troca dinâmica sem recarregar página. | Especificar que o idioma padrão é detectado pelo navegador (navigator.language) com fallback para inglês. |

| \*\*Submenu de opções\*\* | Deve permitir configurar: comprimento mínimo/máximo (14-30), ativar/desativar tipos de caracteres (maíusculas, minúsculas, números, símbolos), proibições (sequências, repetições, palavras comuns). | Especificar que as opções são salvas no localStorage e aplicadas na geração. |

| \*\*Histório apagável local\*\* | Armazenar últimos N itens (ex: 10) com timestamp. Permitir limpar. | Incluir limite máximo e botão "Limpar histórico". |

| \*\*Dark/white mode\*\* | Seguir preferência do sistema + toggle manual. Usar CSS com variáveis e media query `prefers-color-scheme`. | Especificar que o toggle deve ser salvo no localStorage. |

| \*\*Captura e tratamento de erros\*\* | Try/catch, validação de entradas, fallback UI (ex: snackbar). | Incluir mensagens amigáveis em cada idioma. |

| \*\*Código comentado com caixas de desenho\*\* | Exigir comentários em blocos ASCII (ex: `/\\\* ============================ \\\*/`) para separar seções (Model, View, Controller, Services, Patterns). | Isso é viável, mas vai aumentar o tamanho do código. OK. |



Você é um engenheiro de software sênior especializado em front-end avançado, PWA e design patterns. Preciso que gere um código HTML/CSS/JS 100% funcional, autônomo (sem dependências externas além de fontes e ícones opcionais), que implemente um \*\*Gerador de Senhas Fortes com Overengineering\*\*.



