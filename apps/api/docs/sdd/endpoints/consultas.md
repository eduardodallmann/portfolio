# Consultas de demonstração

Os três endpoints são consultas públicas, sem parâmetros, autenticação ou efeitos persistentes. Em sucesso, o Nest responde HTTP 200 com JSON. Os campos são definidos em [contracts](../../../../../packages/contracts/src/index.ts).

| Método e caminho | Contrato | Consumidor e interpretação |
| --- | --- | --- |
| GET /api/profile | Profile | O orquestrador exibe nome, atuação e apresentação. |
| GET /api/loader-balance | Balance | Amostra de volume por minuto e participação de servidores, disponível para consulta direta. A demonstração de distribuição de tráfego usa dados locais. Os percentuais da amostra somam 100. |
| GET /api/bank-value-transfers | Transfers | Amostra estática disponível para consulta direta. O simulador de Pix mantém os próprios dados em memória. A moeda é BRL e os valores são inteiros em centavos. |

Em produção, os caminhos são os mesmos no domínio da API e pelo rewrite do front.

Os dados são fixos no controlador. Uma nova leitura devolve os mesmos registros enquanto a implementação permanecer igual.
