# Distribuição de tráfego

No portfólio, o projeto se chama **Testes A/B e liberação progressiva**. O simulador se apresenta como **Distribuição de tráfego**. A rota individual e a montagem federada oferecem as mesmas duas abas. O estado pertence à instância do microfront, permanece ao trocar de aba e reinicia ao recarregar a página. A simulação funciona inteiramente no navegador com IPs fictícios.

As duas abas reservam a altura da mais alta para a largura disponível. Só o painel selecionado fica visível e interativo. Mudar de aba interrompe um percurso em andamento e preserva o destino destacado.

Nas duas abas, a linha do destino escolhido aparece sobre as linhas neutras desde a origem até o destino, inclusive no trecho comum antes da bifurcação.

## Balanceamento

O controle começa em 50/50 e aceita percentuais inteiros de 0 a 100. **Novo visitante** gera um IP e o atribui à versão que aproxima os totais de visitantes únicos da proporção escolhida. Nos extremos, todos os novos IPs seguem para a versão com 100%. Mudar a proporção mantém as atribuições existentes.

O diagrama anima o percurso ao criar um visitante, destaca o destino e mostra o total de cada versão. Cada clique em **Repetir visita do mesmo IP** reinicia a animação desde a origem até a versão já atribuída ao IP selecionado. O seletor de IP permite consultar o destino de qualquer visitante anterior sem iniciar a animação. Os contadores consideram apenas visitantes únicos. A animação de percurso respeita a preferência por movimento reduzido.

## Segregação

Os estados de Bahia, Minas Gerais, Santa Catarina e São Paulo representam grupos de clientes já cadastrados. Santa Catarina começa com acesso. O visitante escolhe os estados habilitados e a origem de um cliente de exemplo. O diagrama e o resultado em texto indicam imediatamente se esse cliente vê o novo recurso ou continua na versão atual. Alterar a origem ou marcar ou desmarcar qualquer estado anima o percurso, inclusive quando a decisão de acesso continua igual. Habilitar todos ou desabilitar todos também é válido.
