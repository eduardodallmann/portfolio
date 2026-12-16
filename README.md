# Portfólio de Eduardo Dallmann

Portfólio frontend e fullstack com dois projetos interativos. O orquestrador carrega cada demonstração por Module Federation. A API NestJS fornece os dados fictícios de apresentação, tráfego e transferências.

## Rodar localmente

Use a versão de Node.js indicada em `.nvmrc` e a versão de pnpm indicada em `package.json#packageManager`. Na raiz do repositório, execute

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Abra [o portfólio](http://localhost:3000) e escolha um projeto. Os microfronts também abrem individualmente.

| Aplicação | Endereço local | Responsabilidade |
| --- | --- | --- |
| orchestrator | http://localhost:3000 | Perfil e seleção das demonstrações em React |
| loader-balance | http://localhost:4000 | Distribuição de tráfego em React |
| bank-value-transfers | http://localhost:5000 | Transferências em Angular |
| api | http://localhost:9000/api/profile | Dados JSON dos três fronts |

Ao rodar `pnpm dev` na raiz, o workspace encerra os processos que estiverem escutando nas quatro portas antes de iniciar os serviços. Isso inclui processos de outros projetos. A execução individual com `pnpm --filter` deixa o gerenciamento da porta com a aplicação.

Para usar outra porta local, defina a variável `API_PORT` ao iniciar o workspace. A limpeza, o Nest e os proxies do Vite usam o valor de `API_PORT` (por exemplo, `API_PORT=18000 pnpm dev`). As entradas federadas usam as portas fixas indicadas na tabela e o hostname `localhost`.

## Comandos

| Comando na raiz | Resultado |
| --- | --- |
| `pnpm dev` | Libera as portas e inicia os quatro serviços em paralelo |
| `pnpm typecheck` | Verifica TypeScript e os templates Angular |
| `pnpm build` | Gera um diretório `dist/` por aplicação |
| `pnpm --filter @portfolio/loader-balance dev` | Inicia apenas o remote React |

## Desenvolvimento

Consulte o [índice do SDD](docs/sdd/README.md) para localizar contratos, decisões e comportamento de cada tela.
