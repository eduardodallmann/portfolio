# Arquitetura

O pnpm descobre os sete aplicativos e os pacotes internos pelos padrões em `pnpm-workspace.yaml`. As dependências internas usam `workspace:*` e o workspace compartilha um único `pnpm-lock.yaml`. Cada frontend tem sua própria entrada HTML, servidor Vite e build. O plugin Angular do Analog compila os componentes e templates do remote e do adaptador Angular.

O orquestrador importa `balance/mount`, `transfers/mount`, `landing/mount`, `registration/mount` e `emailBuilder/mount` sob demanda. Cada servidor remoto publica `/remoteEntry.js`. O contrato `Mount` em `packages/contracts` recebe um elemento do DOM e resolve uma função de desmontagem. Cada remote cria sua própria raiz React ou aplicação Angular. A entrada individual usa a mesma montagem da entrada federada. O segundo argumento opcional de `Mount` permite que o remote informe um `ProjectLink` ao host. A landing page informa o link oficial na montagem e ao selecionar um país. O orquestrador o exibe no relato da mesma linha.

O build do orquestrador consulta `GET /api/profile` por HTTP. A partir da mesma resposta validada, gera o HTML inicial com React e o currículo com PDFKit. O navegador hidrata o HTML com os dados de apresentação embutidos. Em desenvolvimento, o servidor Vite consulta a API ao entregar a página e ao servir o currículo. A decisão está registrada na [ADR 0003](../adr/0003-perfil-estatico.md). Os cinco remotes mantêm os dados no navegador, em memória por montagem. No Pix, uma única aplicação Angular controla as duas contas, a transferência e a troca de perspectiva. Os contratos TypeScript são compartilhados em tempo de compilação.

### Configuração dos projetos

Cada entrada do catálogo em `Projects.tsx` declara seu comportamento de apresentação. O campo `wrapInPhone` define se o orquestrador envolve a demonstração na moldura compartilhada. Um remote que compõe seus próprios aparelhos ou controles externos usa montagem direta. Reserve o ID para identificação, chaves e âncoras. Ao adicionar uma variação, modele a capacidade no catálogo e faça componentes e estilos consumirem a configuração ou a estrutura resultante. Evite comparações com IDs e seletores CSS específicos de um projeto para decidir layout.

## Produção

O build de deploy reúne as seis entradas HTML em um único `dist/` na raiz. O orquestrador ocupa `/`. Os remotes ocupam `/loader-balance/`, `/bank-value-transfers/`, `/modular-landing/`, `/modular-register/` e `/email-builder/`, cada um com seu `remoteEntry.js`, seus chunks e sua página individual. No modo Vite `portfolio`, o host e os remotes usam caminhos relativos à raiz do mesmo domínio. A federação mantém o contrato de montagem e desmontagem.

A API usa módulos ES como o NestJS 12. No desenvolvimento, o `tsc-watch` recompila a aplicação e reinicia a entrada compilada após cada build bem-sucedido.

Cada entrada de página inicializa o Vercel Web Analytics com `inject()` de `@vercel/analytics`. Os módulos federados expõem apenas a montagem dos painéis. As cinco demonstrações convivem na mesma visualização da página inicial.

A Vercel serve esse diretório estático e encaminha `/api/*` ao projeto NestJS independente, preservando o caminho. A origem da API usada para gerar o site pode ser configurada em cada ambiente. Os nomes dos projetos, domínios e configurações de build estão no [guia de deploy](../../../README.md#deploy-na-vercel).

## Abertura do orquestrador

`Opening` compõe `Navigation` e `Hero`, componentes React locais que adaptam seu layout à largura disponível por consultas de contêiner. `Hero` recebe o perfil e inclui a faixa de tecnologias. O orquestrador mantém uma única instância interativa do menu. A prévia do celular reutiliza os componentes com o mesmo estado de apresentação.

O Web Component `portfolio-phone-frame`, de `@portfolio/ui`, fornece moldura, relógio local, indicadores de status e barra inferior. O adaptador `PhoneFrame` de `@portfolio/ui-react` é compartilhado pela abertura, pela distribuição de tráfego, pelas landing pages, pelo cadastro e pelos e-mails. Os três últimos usam o mesmo seletor de países acima do aparelho. A landing page também oferece a escolha da marca. A prévia de e-mails permite alternar entre cadastro com sucesso e OTP. O remote Angular usa uma instância por conta Pix e controla a sobreposição dos aparelhos. A abertura controla a escala, a posição e o caráter decorativo da sua réplica.

A aproximação usa posicionamento sticky e transformações CSS. O progresso acompanha a rolagem nativa e as dimensões são recalculadas com `ResizeObserver` quando o conteúdo muda. A escolha de tecnologia para a abertura, a faixa e as microanimações está registrada na [ADR 0002](../adr/0002-animacoes.md).

## Componentes

| Pacote | Interface pública |
| --- | --- |
| `@portfolio/ui` | Ao importar, registra o Web Component `portfolio-metric`. Recebe o rótulo no slot `label` e o valor no slot padrão. O Shadow DOM encapsula o estilo. |
| `@portfolio/ui-react` | `<Metric label="Requisições">12840</Metric>` |
| `@portfolio/ui-angular` | Importe `MetricComponent` no componente standalone e use `<pf-metric label="Transferências">2</pf-metric>`. |

O registro do elemento é idempotente para que os dois bundles convivam na mesma janela. Formatação numérica e regras de domínio pertencem ao consumidor.

O mesmo registro idempotente expõe os componentes do portfólio. Os cartões recebem conteúdo arbitrário no slot padrão, preservando os links e botões nativos de cada consumidor.

| Uso | Web Component | React | Angular |
| --- | --- | --- | --- |
| Marca com link para o início | `portfolio-brand` com atributo `href` | `Brand` | `BrandComponent` / `pf-brand` |
| Cartão | `portfolio-card` | `Card` | `CardComponent` / `pf-card` |
| Marcador de tecnologia | `portfolio-tag` | `Tag` | `TagComponent` / `pf-tag` |
| Ícone decorativo | `portfolio-icon` com atributo `name` | `Icon` | `IconComponent` / `pf-icon` |
| Título de seção | `portfolio-section-heading` com slots `label`, padrão e `accent` | `SectionHeading` | `SectionHeadingComponent` / `pf-section-heading` |

Os adaptadores de título recebem `label`, `title` e `accent`. O componente base fornece o título semântico de nível dois. Ações nativas podem importar `@portfolio/ui/actions.css` e usar `pf-action` com as variantes `pf-action-primary` e `pf-action-secondary`. Cores, espaçamento e bordas dos cartões aceitam personalização pelas propriedades CSS `--card-bg`, `--card-padding`, `--card-border` e `--card-radius`.

### Ícones

`portfolio-icon` usa Tabler Icons (`@tabler/icons`) para ações e indicadores e Simple Icons (`simple-icons`) para as marcas das tecnologias. O Web Component compartilha os mesmos desenhos e nomes entre React e Angular. Os SVGs herdam a cor do texto e ficam ocultos da árvore de acessibilidade. O controle que usa um ícone fornece o rótulo acessível.

Para disponibilizar um ícone, escolha o desenho nos [catálogos oficiais](fontes-oficiais.md), importe seu arquivo `.svg?raw` e registre o nome no [mapa de ícones](../../../packages/ui/src/icons.ts). O tipo `IconName` deriva desse mapa. O Vite inclui os SVGs importados no bundle. Por exemplo, React usa `<Icon name="angular" />` e Angular usa `<pf-icon name="angular" />` após importar `IconComponent`.
