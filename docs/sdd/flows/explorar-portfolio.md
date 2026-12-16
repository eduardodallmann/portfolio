# Explorar o portfólio

Com os quatro serviços ativos, o visitante abre a página inicial. O orquestrador consulta o perfil e carrega em paralelo o projeto selecionado inicialmente. A montagem do remote inicia a consulta dos dados de domínio. A seleção vive na página atual e volta a Loader Balance ao recarregar.

## Cenários de verificação manual

1. Abra a porta 3000. Confira o nome do perfil e os percentuais dos servidores no painel inicial.
2. Selecione Bank Value Transfers. Confira os destinatários, referências e valores em reais.
3. Volte a Loader Balance. O painel Angular é desmontado e o tráfego aparece novamente. Uma carga atrasada de uma seleção anterior deve ser descartada.
4. Abra as portas 4000 e 5000 diretamente. Cada página exibe seu painel consultando o endpoint correspondente.
5. Se uma consulta falhar, a tela afetada mostra a indisponibilidade. Se um remote falhar ao carregar, o host mantém o seletor disponível. Com os serviços restabelecidos, recarregar a página inicia as consultas novamente.

O roteiro usa dados em memória e pode ser repetido sem operações de escrita.
