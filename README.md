# Portfólio de Eduardo Dallmann

Portfólio frontend e fullstack com dois projetos interativos. O orquestrador carrega cada demonstração por Module Federation. A API NestJS fornece os dados fictícios de apresentação, tráfego e transferências.

## Rodar localmente

Use Node.js 24 (versão indicada em `.nvmrc`) e npm. Na raiz do repositório, execute

```bash
npm ci
npm run dev
```

Abra [o portfólio](http://localhost:3000) e escolha um projeto. Os microfronts também abrem individualmente.

| Aplicação | Endereço local | Responsabilidade |
| --- | --- | --- |
| orchestrator | http://localhost:3000 | Perfil e seleção das demonstrações em React |
| loader-balance | http://localhost:4000 | Distribuição de tráfego em React |
| bank-value-transfers | http://localhost:5000 | Transferências em Angular |
| api | http://localhost:9000/api/profile | Dados JSON dos três fronts |

Para usar outra porta local, defina a variável `API_PORT` ao iniciar o workspace. O Nest e os proxies dos três servidores Vite leem a mesma variável. As entradas federadas usam as portas fixas indicadas na tabela e o hostname `localhost`.

## Comandos

| Comando na raiz | Resultado |
| --- | --- |
| `npm run dev` | Inicia os quatro serviços em paralelo |
| `npm run typecheck` | Verifica TypeScript e os templates Angular |
| `npm run build` | Gera um diretório `dist/` por aplicação |
| `npm run dev -w @portfolio/loader-balance` | Inicia apenas o remote React |

## Desenvolvimento

Consulte o [índice do SDD](docs/sdd/README.md) para localizar contratos, decisões e comportamento de cada tela.
