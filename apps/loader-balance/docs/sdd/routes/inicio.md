# Simulador Canary

A rota individual e a montagem federada oferecem as mesmas duas abas. O estado pertence à instância do microfront, permanece ao trocar de aba e reinicia ao recarregar a página. A simulação funciona inteiramente no navegador com IPs fictícios.

## Balanceamento

O controle começa em 50/50 e aceita percentuais inteiros de 0 a 100. **Novo visitante** gera um IP e o atribui à versão que aproxima os totais de visitantes únicos da proporção escolhida. Nos extremos, todos os novos IPs seguem para a versão com 100%. Mudar a proporção mantém as atribuições existentes.

O diagrama destaca o destino da visita e mostra o total de cada versão. **Repetir visita do mesmo IP** percorre de novo o caminho do visitante selecionado. O seletor de IP também permite revisitar qualquer visitante anterior. Em ambos os casos a versão fica fixa e os contadores permanecem iguais. A animação de percurso respeita a preferência por movimento reduzido.

## Segregação

Os estados de Bahia, Minas Gerais, Santa Catarina e São Paulo representam grupos de clientes já cadastrados. Santa Catarina começa com acesso. O visitante escolhe os estados habilitados e a origem de um cliente de exemplo. O diagrama e o resultado em texto indicam imediatamente se esse cliente vê o novo recurso ou continua na versão atual. Habilitar todos ou desabilitar todos também é válido.
