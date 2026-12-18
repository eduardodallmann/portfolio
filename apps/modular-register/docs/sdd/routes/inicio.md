# Cadastro por marca e país

O microfront React com Vite e TypeScript oferece o mesmo formulário na quarta linha do portfólio e na entrada individual. BR, MX e AR são os únicos seletores acima do celular. Cada clique abre um cadastro vazio no país escolhido, inclusive quando o visitante clica no país atual. O Brasil é a seleção inicial.

Cada país configura idioma, máscaras e jornadas por marca. A demonstração apresenta a primeira jornada configurada para cada país. O cabeçalho exibe a marca e o contador inclui todas as telas. Documento e nome abrem cada sequência. Salvamento e sucesso encerram o fluxo.

| País e marca | Documento | Telefone | Etapas entre nome e salvamento |
| --- | --- | --- | --- |
| Brasil · Forma | CPF, `000.000.000-00` | `(00) 0 0000-0000` | Celular, CEP, e-mail, nascimento e gênero |
| México · Prisma | CURP de 18 caracteres, em maiúsculas | `00000 00000` | E-mail, celular, nascimento e gênero |
| Argentina · Forma | DNI, `00 000 00` ou `00 000 000` | `00 0000 0000` | Nascimento, gênero, celular e e-mail |

Os campos aceitam valores fictícios. As máscaras acompanham a digitação e a colagem. Avançar valida o formato da resposta atual. Voltar permite revisar as respostas em memória. A seleção de gênero inclui outra identidade e a opção de não informar. O telefone avança diretamente para a próxima pergunta.

Concluir inicia o spinner por 1,5 segundo. A confirmação ocupa a tela por cinco segundos, sem botão de voltar, e depois reinicia o cadastro no mesmo país. Trocar o país e desmontar o microfront cancelam a transição pendente. As respostas ficam apenas no estado React da instância. O fluxo funciona sem chamadas de API ou gravação em armazenamento local.
