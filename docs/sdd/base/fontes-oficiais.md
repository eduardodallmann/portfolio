# Índices oficiais de documentação

Use o `llms.txt` da tecnologia afetada para localizar o guia ou a referência de API relevante para a mudança.

| Tecnologia | Quando consultar neste portfólio | Índice oficial |
| --- | --- | --- |
| Vite | Configuração dos servidores, proxy de `/api`, plugins e build dos frontends. | [Vite 8](https://v8.vite.dev/llms.txt) |
| Angular | Templates, signals, ciclo de vida de `bank-value-transfers` e projeção de conteúdo em `ui-angular`. | [Angular 22.3](https://raw.githubusercontent.com/angular/angular/22.3.x/adev/src/llms.txt) |
| React | Renderização estática e hidratação do perfil, montagem e desmontagem dos remotes React e composição em `ui-react`. | [React](https://react.dev/llms.txt) |
| PDFKit | Composição, medição de texto e paginação do currículo. | [Guia de texto](https://pdfkit.org/docs/text.html) |
| NestJS | Inicialização da API, módulos e rotas HTTP do controlador. | [NestJS](https://docs.nestjs.com/llms.txt) |
| Vercel | Projetos do monorepo, build estático, função NestJS e encaminhamento de `/api`. | [Vercel](https://vercel.com/llms.txt) |
| Tabler Icons | Escolher ícones de ações, navegação e indicadores da interface. | [Catálogo de ícones](https://tabler.io/icons) · [Índice `llms.txt`](https://docs.tabler.io/llms.txt) · [Documentação](https://docs.tabler.io/icons) |
| Simple Icons | Buscar marcas de tecnologias pelo nome e conferir o identificador do SVG. | [Catálogo de marcas](https://simpleicons.org/) · [Documentação do pacote](https://github.com/simple-icons/simple-icons#usage) |
| Rive | Autoria e integração de futuras microanimações em arquivos `.riv`. | [Índice Rive](https://rive.app/docs/llms.txt) · [Runtime Web](https://rive.app/docs/runtimes/web/web-js) |

A abertura usa APIs da plataforma para fixar o palco, medir conteúdos responsivos e desenhar o progresso da rolagem. [Posicionamento sticky](https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky) · [Consultas de contêiner](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries) · [ResizeObserver](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver)

## Deploy na Vercel

Configure um projeto por unidade de deploy e selecione a raiz de cada projeto. O build que usa pacotes compartilhados precisa ter acesso aos arquivos do workspace fora da raiz da aplicação. [Monorepos na Vercel](https://vercel.com/docs/monorepos)

O projeto estático publica o diretório indicado por `outputDirectory`. Uma regra de `rewrites` encaminha as consultas para a origem da API preservando o endereço visto pelo navegador. [Configuração do projeto](https://vercel.com/docs/project-configuration/vercel-json) · [Rewrites](https://vercel.com/docs/routing/rewrites)

O preset NestJS reconhece `src/main.ts` e reúne os controladores em uma Vercel Function. Confira a versão de Node.js do projeto e use o gerenciador indicado pelo workspace. A CLI consultada foi a 69.4.0 (`vercel --version`). [NestJS na Vercel](https://vercel.com/docs/frameworks/backend/nestjs) · [Versões de Node.js](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) · [Gerenciadores de pacotes](https://vercel.com/docs/package-managers)

## Consulta por versão

Confira a versão resolvida em `pnpm-lock.yaml`. Os índices do Vite e do Angular acima correspondem às versões principais usadas no portfólio. Alguns links internos levam ao domínio da versão mais recente. Nesses casos, abra o guia equivalente em `v8.vite.dev` ou `v22.angular.dev`.

Para React e NestJS, os índices acompanham a documentação corrente. Confira a disponibilidade da API nos tipos da versão instalada antes de aplicar um exemplo. Ao atualizar uma versão principal, revise a linha correspondente e verifique se a URL continua retornando um índice textual com links para a documentação.

## Atualização de dependências

Prefira a versão estável mais recente compatível com o restante do workspace. Consulte `pnpm outdated -r`, confira as faixas de Node.js e das dependências pares e preserve a janela de publicação do pnpm ao renovar o lockfile. Valide a instalação com `pnpm install --frozen-lockfile`, execute `pnpm typecheck` e `pnpm build` e confira as demonstrações no orquestrador.

O workspace usa TypeScript 6.0.x porque o compilador do Angular 22 exige uma versão anterior à 6.1. Revise essa faixa quando atualizar o Angular. [Compatibilidade oficial](https://angular.dev/reference/versions)

O parser WebAssembly opcional do build Angular (`@oxc-parser/binding-wasm32-wasi@0.158.0`) fixa dois pacotes `@emnapi` em uma versão alpha incompatível com as dependências pares do seu runtime. Os dois ajustes em `pnpm-workspace.yaml` aplicam a versão aceita pelo runtime apenas a esse parser. Ao trocar o parser, revise os ajustes e valide a leitura de um arquivo TypeScript pelo binding WebAssembly.
