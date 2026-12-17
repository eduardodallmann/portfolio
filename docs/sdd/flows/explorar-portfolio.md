# Explorar o portfólio

Com os quatro serviços ativos, o visitante abre o portfólio. O orquestrador consulta o perfil e monta cada microfront em sua linha de projeto. A distribuição e a liberação por grupo são locais. O painel de transferências consulta a API.

## Cenários de verificação manual

1. Abra a porta 3000 e verifique a apresentação.
   - Acima de 670 px, confira menu, perfil e faixa dentro da janela e do celular. Role lentamente, volte ao topo e use Entrar no site. A janela deve chegar ao tamanho natural, o celular deve sair pela direita e Sobre deve seguir a faixa.
   - Repita a 670 px e com movimento reduzido no desktop. A página deve abrir diretamente no menu e no hero nos dois casos.
   - Confira nome e atuação. Baixar CV entrega um PDF. Navegue pelas seções Sobre e Experiência. Em uma tela estreita, use o menu do cabeçalho.
2. Acione Ver projetos. No desktop, confira o texto à esquerda e o celular interativo à direita em Loader Balance. A linha de Bank Value Transfers inverte as colunas. Até 670 px, cada descrição deve preceder seu microfront e as molduras desaparecem.
3. Em Balanceamento, envie quatro visitantes a 50/50. Confira dois IPs em cada versão. Ajuste B para 100% e envie um novo IP. Aumente A para 100%, repita a visita do último IP e confira a mesma versão B, sem incremento. Selecione outro IP anterior para rever seu destino. O próximo visitante novo deve seguir para A.
4. Na aba Segregação, selecione Bahia como origem. Habilite e desabilite Bahia e confira a passagem entre o novo recurso e a versão atual. A origem e as regras de acesso devem animar o percurso a cada mudança, inclusive ao habilitar um estado diferente da origem selecionada. Alterne as abas pelo mouse e pelas setas do teclado, inclusive durante uma animação. O celular deve conservar a altura e o destino deve aparecer estático. Volte a Balanceamento e confira os contadores anteriores. Apenas Novo visitante deve animar esse painel. Repita a troca em tela estreita e com movimento reduzido.
5. Na linha de Bank Value Transfers, confira os destinatários, referências e valores em reais. Abra as portas 4000 e 5000 diretamente. Cada entrada oferece a mesma demonstração da montagem federada. Na rede, somente o perfil e as transferências consultam `/api`.
6. Use Vamos conversar para chegar ao contato. O endereço abre o cliente de e-mail e Voltar ao início retorna à apresentação.
7. Se a API falhar, o perfil e o painel de transferências informam a indisponibilidade. O simulador continua interativo. Uma falha de carregamento de um remote é comunicada na própria linha e o outro projeto continua acessível.

Em produção, comece em [dallmann.vercel.app](https://dallmann.vercel.app). No passo 5, abra [/loader-balance/](https://dallmann.vercel.app/loader-balance/) e [/bank-value-transfers/](https://dallmann.vercel.app/bank-value-transfers/).

O roteiro usa dados em memória e pode ser repetido sem operações de escrita.
