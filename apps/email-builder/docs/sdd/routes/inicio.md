# Prévia de e-mails de cadastro e verificação

O caso apresentado no portfólio descreve a proposta de uma API NestJS para montar mensagens com React no servidor. A chamada identifica o tipo de e-mail e o país e fornece os dados do destinatário. O serviço seleciona a configuração local, valida os campos esperados e renderiza os componentes em HTML. Uma correção em um bloco compartilhado se aplica a cada variação que o inclui. Com a prévia, as equipes de qualidade e produto podem revisar a mensagem antes do envio.

O microfront demonstra essa composição em Vite, React e TypeScript, no navegador, com a marca fictícia Orla. O estado inicial é **Cadastro com sucesso** no **Brasil**. Os dois grupos de botões ficam acima da moldura compartilhada. Trocar o tipo de e-mail preserva o país e trocar o país preserva o tipo. A faixa da caixa de entrada, o assunto, o horário e os endereços de remetente e destinatária identificam a mensagem aberta. A área de leitura mantém a mesma altura ao alternar as opções. É possível rolá-la até o contato de atendimento, inclusive pelo teclado. Cada nova seleção abre a mensagem no início.

| País | Blocos após a saudação no cadastro | Idioma |
| --- | --- | --- |
| BR | Número de cadastro e loja digital | Português do Brasil |
| MX | Número de registro e assessora | Espanhol do México |
| AR | Referente e instruções para o primeiro pedido | Espanhol da Argentina |

O OTP mantém a mesma composição nos três países, com saudação, código de exemplo e prazo de validade. O idioma e o endereço de atendimento acompanham o mercado. Nome, número de cadastro, assessora e código são dados fictícios interpolados nos componentes. As combinações e os textos ficam em [messages.ts](../../../src/messages.ts).

A entrada individual na porta 5300 e a quinta demonstração no portfólio usam a mesma montagem. Até 670 px, o cabeçalho e a mensagem ocupam a coluna abaixo dos seletores. Cada montagem mantém sua própria seleção em memória.
