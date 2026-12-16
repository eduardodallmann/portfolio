# Transferências bancárias

A rota `/` e a montagem federada exibem o mesmo painel standalone Angular. Ao montar, consulta `GET /api/bank-value-transfers` e informa o carregamento. O adaptador Angular de métrica exibe a contagem das entradas. Cada linha apresenta destinatário, referência e valor em moeda local, convertendo centavos para unidades monetárias. Em falha de consulta exibe “Transferências indisponíveis.”. Destruir a aplicação cancela a leitura em andamento.
