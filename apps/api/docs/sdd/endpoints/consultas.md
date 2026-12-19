# Consultas de demonstração

Os três endpoints são consultas públicas, sem parâmetros, autenticação ou efeitos persistentes. Em sucesso, o Nest responde HTTP 200 com JSON. Os campos são definidos em [contracts](../../../../../packages/contracts/src/index.ts).

| Método e caminho | Contrato | Consumidor e interpretação |
| --- | --- | --- |
| GET /api/profile | Profile | O orquestrador usa o perfil completo para gerar a página e o currículo. |
| GET /api/loader-balance | Balance | Amostra de volume por minuto e participação de servidores, disponível para consulta direta. A demonstração de distribuição de tráfego usa dados locais. Os percentuais da amostra somam 100. |
| GET /api/bank-value-transfers | Transfers | Amostra estática disponível para consulta direta. O simulador de Pix mantém os próprios dados em memória. A moeda é BRL e os valores são inteiros em centavos. |

Em produção, os caminhos são os mesmos no domínio da API e pelo rewrite do front.

O mock de perfil fica em `apps/api/src/profile.ts`. A implementação pode trocar a origem por um banco preservando o contrato HTTP. Os projetos exibidos no portfólio pertencem ao catálogo do orquestrador.

### Campos de Profile

| Campo | Conteúdo |
| --- | --- |
| `name`, `role`, `introduction`, `about` | Nome, atuação, introdução e parágrafos de apresentação. |
| `technologies` | Nomes da faixa rolante, em ordem de exibição. |
| `contact` | Localização, telefone, e-mail e URLs de WhatsApp, LinkedIn e GitHub. |
| `education` | Cursos com instituição opcional e período. |
| `experience` | Empresas e cargos em ordem do mais recente ao mais antigo, com alocação opcional e atividades por cargo. O campo opcional `portfolio` fornece o título, o resumo e as tecnologias do cartão. |
| `resume` | Título profissional do currículo, resumo, competências agrupadas e idiomas. |

Os períodos usam `YYYY-MM` e aceitam `end: null` para indicar continuidade. O currículo inclui todas as empresas e cargos. O contrato compartilhado fornece o tipo TypeScript do produtor e o esquema de validação da resposta HTTP para o consumidor.
