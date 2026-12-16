# Distribuição de tráfego

A rota `/` e a montagem federada exibem o mesmo painel. Ao montar, o componente consulta `GET /api/loader-balance` e mostra um estado de carregamento. Exibe o total por minuto com o adaptador React de métrica e, para cada servidor, o nome, uma barra proporcional e o percentual em texto. Uma falha de leitura exibe “Distribuição indisponível.”. Ao desmontar, cancela a requisição em andamento.
