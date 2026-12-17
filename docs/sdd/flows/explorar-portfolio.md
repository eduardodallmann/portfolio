# Explorar o portfólio

Com os quatro serviços ativos, o visitante abre a página inicial. O orquestrador consulta o perfil e carrega em paralelo a primeira demonstração. Cada remote consulta os próprios dados de domínio. A seleção vive na página atual e volta a Loader Balance ao recarregar.

## Cenários de verificação manual

1. Abra a porta 3000 e verifique a apresentação.
   - Acima de 670 px, confira menu, perfil e faixa dentro da janela e do celular. Role lentamente, volte ao topo e use Entrar no site. A janela deve chegar ao tamanho natural, o celular deve sair pela direita e Sobre deve seguir a faixa.
   - Repita a 670 px e com movimento reduzido no desktop. A página deve abrir diretamente no menu e no hero nos dois casos.
   - Confira nome e atuação. Baixar CV entrega um PDF. Navegue pelas seções Sobre e Experiência. Em uma tela estreita, use o menu do cabeçalho.
2. Acione Ver projetos. Os dois cartões ficam acima do painel de Loader Balance. Confira os percentuais dos servidores.
3. No cartão Bank Value Transfers, acione Ver demonstração. O foco vai para o painel. Confira destinatários, referências e valores em reais.
4. Volte ao cartão Loader Balance e abra a demonstração. O painel Angular é desmontado e o tráfego aparece novamente. Uma carga atrasada de uma seleção anterior deve ser descartada.
5. Abra as portas 4000 e 5000 diretamente. Cada página exibe seu painel consultando o endpoint correspondente.
6. Use Vamos conversar para chegar ao contato. O endereço abre o cliente de e-mail e Voltar ao início retorna à apresentação.
7. Se uma consulta falhar, a tela afetada mostra a indisponibilidade. Se um remote falhar ao carregar, os cartões continuam disponíveis. Com os serviços restabelecidos, recarregar a página inicia as consultas novamente.

Em produção, comece em [dallmann.vercel.app](https://dallmann.vercel.app). No passo 5, abra [/loader-balance/](https://dallmann.vercel.app/loader-balance/) e [/bank-value-transfers/](https://dallmann.vercel.app/bank-value-transfers/). Em cada tela, as consultas a `/api` usam a origem do front.

O roteiro usa dados em memória e pode ser repetido sem operações de escrita.
