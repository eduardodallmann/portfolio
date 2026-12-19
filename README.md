# Portfólio de Eduardo Dallmann

Portfólio frontend e fullstack com cinco projetos interativos. O orquestrador carrega cada demonstração por Module Federation. O orquestrador lê o perfil da API NestJS e gera o HTML e o PDF do currículo em tempo de build. As demonstrações de distribuição de tráfego, de Pix, de landing pages modulares, de cadastro por país e de e-mails de cadastro e verificação funcionam inteiramente no navegador.

## Rodar localmente

Use a versão de Node.js indicada em `.nvmrc` e a versão de pnpm indicada em `package.json#packageManager`. Na raiz do repositório, execute

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Abra [o portfólio](http://localhost:3000) e navegue até Projetos. Os microfronts também abrem individualmente.

| Aplicação | Endereço local | Responsabilidade |
| --- | --- | --- |
| orchestrator | http://localhost:3000 | Perfil e apresentação das demonstrações em React |
| loader-balance | http://localhost:4000 | Simulação local de teste A/B e liberação por estado em React |
| bank-value-transfers | http://localhost:5000 | Simulação local de Pix entre duas contas em Angular |
| modular-landing | http://localhost:5100 | Campanhas de beleza com composição por marca e país em React |
| modular-register | http://localhost:5200 | Cadastro interativo com etapas por marca e país em React |
| email-builder | http://localhost:5300 | Prévia de e-mails de cadastro e verificação por país em React |
| api | http://localhost:9000/api/profile | Perfil e amostras estáticas em JSON |

Ao rodar `pnpm dev` na raiz, o workspace encerra os processos que estiverem escutando nas sete portas antes de iniciar os serviços. Isso inclui processos de outros projetos. A execução individual com `pnpm --filter` deixa o gerenciamento da porta com a aplicação.

Para usar outra porta local, defina a variável `API_PORT` ao iniciar o workspace. A limpeza, o Nest e os proxies do Vite usam o valor de `API_PORT` (por exemplo, `API_PORT=18000 pnpm dev`). As entradas federadas usam as portas fixas indicadas na tabela e o hostname `localhost`.

## Comandos

| Comando na raiz | Resultado |
| --- | --- |
| `pnpm dev` | Libera as portas e inicia os sete serviços em paralelo |
| `pnpm typecheck` | Verifica TypeScript e os templates Angular |
| `pnpm build` | Gera um diretório `dist/` por aplicação |
| `pnpm build:front` | Gera o `dist/` da raiz com o portfólio e as cinco demonstrações |
| `pnpm --filter @portfolio/loader-balance dev` | Inicia apenas o remote React |

## Gerar o site e o currículo

Com a API local em execução (por exemplo, em outro terminal com `pnpm --filter @portfolio/api dev`), rode `pnpm build:front`. A página fica em `dist/index.html` e o currículo em `dist/eduardo-dallmann-cv.pdf`. Para usar uma API remota, defina `PROFILE_API_ORIGIN` com a origem HTTP(S). Por padrão, o build local consulta `http://127.0.0.1:${API_PORT:-9000}/api/profile`. O mesmo requisito se aplica a `pnpm build`.

Em `pnpm dev`, recarregar a página consulta o mock atual e Baixar CV gera o PDF sob demanda. Em produção, alterar o perfil requer um novo build do front. A API precisa responder com o contrato válido no momento do build.

## Deploy na Vercel

Os dois projetos estão conectados ao repositório GitHub `eduardodallmann/portfolio`. Um push ou merge em `main` aciona a publicação automática. Cada projeto promove seu próprio build ao domínio de produção quando ele fica pronto. [Integração da Vercel com GitHub](https://vercel.com/docs/git/vercel-for-github)

| Projeto | Root Directory | Build e produção |
| --- | --- | --- |
| `dallmann` | Raiz do repositório | `pnpm build:front` publica o diretório `dist/` em [dallmann.vercel.app](https://dallmann.vercel.app). |
| `portfolio-api` | `apps/api` | O preset NestJS usa `src/main.ts` e serve os endpoints em [dallmann-portfolio-api.vercel.app](https://dallmann-portfolio-api.vercel.app/api/profile). |

Os projetos usam Node.js 26.x. O Corepack está habilitado em Production e Preview (`ENABLE_EXPERIMENTAL_COREPACK=1`) para usar o pnpm de `package.json`. A API inclui os arquivos do workspace externos ao seu Root Directory para resolver o lockfile e os pacotes locais.

Na Vercel, o build consulta por padrão a origem de produção do projeto `portfolio-api`. Use `PROFILE_API_ORIGIN` para apontar um preview para outra API. Ao mudar o contrato, disponibilize primeiro a versão compatível da API e então gere o front.

O [vercel.json da raiz](vercel.json) define o build estático e encaminha `/api/*` ao domínio de produção da API, inclusive em previews do front. O [vercel.json da API](apps/api/vercel.json) seleciona o preset NestJS. Para verificar uma publicação, abra o perfil e experimente as demonstrações conforme o [roteiro de navegação](docs/sdd/flows/explorar-portfolio.md).

Para coletar visitas, habilite **Web Analytics** no painel do projeto `dallmann` antes do deploy. Após a publicação, abra o portfólio e confira a visita na aba **Analytics** do projeto. [Guia do Vercel Web Analytics](https://vercel.com/docs/analytics/quickstart)

## Desenvolvimento

Consulte o [índice do SDD](docs/sdd/README.md) para localizar contratos, decisões e comportamento de cada tela.
