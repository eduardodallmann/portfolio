# Índices oficiais de documentação

Use o `llms.txt` da tecnologia afetada para localizar o guia ou a referência de API relevante para a mudança.

| Tecnologia | Quando consultar neste portfólio | Índice oficial |
| --- | --- | --- |
| Vite | Configuração dos servidores, proxy de `/api`, plugins e build dos três frontends. | [Vite 8](https://v8.vite.dev/llms.txt) |
| Angular | Templates, signals, ciclo de vida de `bank-value-transfers` e projeção de conteúdo em `ui-angular`. | [Angular 22.3](https://raw.githubusercontent.com/angular/angular/22.3.x/adev/src/llms.txt) |
| React | Efeitos no orquestrador, montagem e desmontagem de `loader-balance` e composição em `ui-react`. | [React](https://react.dev/llms.txt) |
| NestJS | Inicialização da API, módulos e rotas HTTP do controlador. | [NestJS](https://docs.nestjs.com/llms.txt) |

## Consulta por versão

Confira a versão resolvida em `pnpm-lock.yaml`. Os índices do Vite e do Angular acima correspondem às versões principais usadas no portfólio. Alguns links internos levam ao domínio da versão mais recente. Nesses casos, abra o guia equivalente em `v8.vite.dev` ou `v22.angular.dev`.

Para React e NestJS, os índices acompanham a documentação corrente. Confira a disponibilidade da API nos tipos da versão instalada antes de aplicar um exemplo. Ao atualizar uma versão principal, revise a linha correspondente e verifique se a URL continua retornando um índice textual com links para a documentação.

## Atualização de dependências

Prefira a versão estável mais recente compatível com o restante do workspace. Consulte `pnpm outdated -r`, confira as faixas de Node.js e das dependências pares e preserve a janela de publicação do pnpm ao renovar o lockfile. Valide a instalação com `pnpm install --frozen-lockfile`, execute `pnpm typecheck` e `pnpm build` e confira a troca de microfronts no orquestrador.

O workspace usa TypeScript 6.0.x porque o compilador do Angular 22 exige uma versão anterior à 6.1. Revise essa faixa quando atualizar o Angular. [Compatibilidade oficial](https://angular.dev/reference/versions)

O parser WebAssembly opcional do build Angular (`@oxc-parser/binding-wasm32-wasi@0.158.0`) fixa dois pacotes `@emnapi` em uma versão alpha incompatível com as dependências pares do seu runtime. Os dois ajustes em `pnpm-workspace.yaml` aplicam a versão aceita pelo runtime apenas a esse parser. Ao trocar o parser, revise os ajustes e valide a leitura de um arquivo TypeScript pelo binding WebAssembly.
