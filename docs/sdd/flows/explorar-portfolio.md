# Explorar o portfólio

Com os quatro serviços ativos, o visitante abre o portfólio. O orquestrador consulta o perfil e monta cada microfront em sua linha de projeto. A distribuição de tráfego, a liberação por grupo e a transferência Pix funcionam no navegador.

## Cenários de verificação manual

1. Abra a porta 3000 e verifique a apresentação.
   - Acima de 670 px, confira menu, perfil e faixa dentro da janela e do celular. Role lentamente, volte ao topo e use Entrar no site. A janela deve chegar ao tamanho natural, o celular deve sair pela direita e Sobre deve seguir a faixa.
   - Repita a 670 px e com movimento reduzido no desktop. A página deve abrir diretamente no menu e no hero nos dois casos.
   - Confira nome e atuação. Baixar CV entrega um PDF. Navegue pelas seções Sobre e Experiência. Em uma tela estreita, use o menu do cabeçalho.
2. Acione Ver projetos. No desktop, confira o texto à esquerda e o celular interativo à direita em Testes A/B e liberação progressiva. A linha de Pix entre duas contas inverte as colunas e mostra dois celulares sobrepostos. Confira a mesma moldura, o relógio, os ícones de sinal e bateria e a barra inferior nos aparelhos dos dois projetos. Até 670 px, cada descrição deve preceder seu microfront e as molduras desaparecem.
3. Em Balanceamento, envie quatro visitantes a 50/50. Confira dois IPs em cada versão. Ajuste B para 100% e envie um novo IP. Aumente A para 100% e clique duas vezes em **Repetir visita do mesmo IP**. A cada clique, a bolinha deve partir da origem rumo à versão B e os totais devem continuar em dois para A e três para B. Selecione outro IP anterior para rever seu destino sem iniciar a animação. O próximo visitante novo deve seguir para A.
4. Na aba Segregação, selecione Bahia como origem. Habilite e desabilite Bahia e confira a passagem entre o novo recurso e a versão atual. A origem e as regras de acesso devem animar o percurso a cada mudança, inclusive ao habilitar um estado diferente da origem selecionada. Alterne as abas pelo mouse e pelas setas do teclado, inclusive durante uma animação. O celular deve conservar a altura e o destino deve aparecer estático. Volte a Balanceamento e confira os contadores anteriores. Repita a troca em tela estreita e com movimento reduzido.
5. No Pix, clique no aparelho de trás para ver a conta do Miguel e retorne à da Clara pelo seletor. Tente enviar zero e um valor acima do saldo. Em seguida, envie R$ 25,00 e confira valor, nomes, data e referência no comprovante. Aguarde a troca automática para Miguel, confirme a notificação e o saldo de R$ 105,00. Reabra o comprovante e confira o saldo de R$ 325,00 da Clara.
   - Repita o envio com outro valor. Antecipe a troca pelo seletor e verifique que a notificação corresponde ao segundo envio. No mobile, alterne a conta pelo nome. Com movimento reduzido, confira a mesma jornada sem a animação de troca.
   - Abra as portas 4000 e 5000 diretamente. Cada entrada oferece a mesma demonstração da montagem federada. Na rede, somente o orquestrador consulta `/api/profile`.
6. Use Vamos conversar para chegar ao contato. O endereço abre o cliente de e-mail e Voltar ao início retorna à apresentação.
7. Se a API falhar, o perfil informa a indisponibilidade e as duas demonstrações continuam interativas. Uma falha de carregamento de um remote é comunicada na própria linha e o outro projeto continua acessível.

Em produção, comece em [dallmann.vercel.app](https://dallmann.vercel.app). No passo 5, abra [/loader-balance/](https://dallmann.vercel.app/loader-balance/) e [/bank-value-transfers/](https://dallmann.vercel.app/bank-value-transfers/).

O roteiro usa dados em memória e pode ser repetido sem operações de escrita.
