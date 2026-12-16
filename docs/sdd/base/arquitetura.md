# Arquitetura

O pnpm descobre os quatro aplicativos e os pacotes internos pelos padrões em `pnpm-workspace.yaml`. As dependências internas usam `workspace:*` e o workspace compartilha um único `pnpm-lock.yaml`. Cada frontend tem sua própria entrada HTML, servidor Vite e build. O plugin Angular do Analog compila os componentes e templates do remote e do adaptador Angular.

O orquestrador importa `balance/mount` e `transfers/mount` sob demanda. Cada servidor remoto publica `/remoteEntry.js`. O contrato `Mount` em `packages/contracts` recebe um elemento do DOM e resolve uma função de desmontagem. Cada remote cria sua própria raiz React ou aplicação Angular. A entrada individual usa a mesma montagem da entrada federada.

As telas consultam caminhos relativos sob `/api`. O servidor Vite da página aberta encaminha a consulta ao NestJS. No orquestrador, inclusive as consultas dos remotes passam pelo proxy da porta 3000. Os contratos TypeScript são compartilhados em tempo de compilação.

## Componentes

| Pacote | Interface pública |
| --- | --- |
| `@portfolio/ui` | Ao importar, registra o Web Component `portfolio-metric`. Recebe o rótulo no slot `label` e o valor no slot padrão. O Shadow DOM encapsula o estilo. |
| `@portfolio/ui-react` | `<Metric label="Requisições">12840</Metric>` |
| `@portfolio/ui-angular` | Importe `MetricComponent` no componente standalone e use `<pf-metric label="Transferências">2</pf-metric>`. |

O registro do elemento é idempotente para que os dois bundles convivam na mesma janela. Formatação numérica e regras de domínio pertencem ao consumidor.
