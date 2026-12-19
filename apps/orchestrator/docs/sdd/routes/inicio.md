# Página inicial do portfólio

A rota `/` apresenta Eduardo Dallmann em uma página em português. O cabeçalho navega pelas âncoras Início, Sobre, Experiência e Projetos, indica a seção atual e leva ao rodapé com e-mail, telefone, WhatsApp, LinkedIn e GitHub. Em telas pequenas, o botão de menu expõe as mesmas âncoras.

Acima de 670 px, a abertura enquadra o menu e o hero reais em uma janela com o endereço `dallmann.vercel.app`. Um celular em primeiro plano apresenta os mesmos componentes em sua largura móvel. A barra de status mostra a hora local do dispositivo em formato de 24 horas, atualizada a cada virada de minuto, e ícones vetoriais decorativos de sinal e bateria. O tamanho dos dígitos compensa a escala da prévia para manter a hora legível nas janelas menores. As duas telas terminam na faixa de tecnologias. Os links da janela funcionam desde a chegada. A réplica no celular é decorativa e fica fora da navegação por teclado e da árvore de acessibilidade.

Ao rolar, a janela se expande até o tamanho natural, a moldura desaparece e o celular sai pela direita. A rolagem continua para Sobre e as seções seguintes. Rolar de volta ao topo recompõe a cena. O botão Entrar no site leva ao fim da aproximação. Até 670 px, inclusive, ou com preferência por movimento reduzido, a página abre diretamente no cabeçalho e no hero.

O build consulta `GET /api/profile` uma vez e usa a mesma resposta para renderizar o perfil no HTML e gerar `/eduardo-dallmann-cv.pdf`. A página estática e a réplica no celular compartilham os dados da hidratação. Em desenvolvimento, a página e o PDF usam a API local a cada solicitação. Ver projetos navega até as demonstrações e Baixar CV entrega o documento completo.

Os cartões de experiência, os marcadores de tecnologia, os títulos de seção, os ícones e os estilos de ação usam a biblioteca compartilhada. A faixa de tecnologias e o retrato pertencem à composição do portfólio.

Entre a apresentação e a seção Sobre, as tecnologias informadas pela API aparecem na ordem recebida, com os respectivos ícones de marca ou um ícone de código, e deslizam lentamente para a esquerda. A sequência se repete a cada 60 segundos, com velocidade constante e sem salto na emenda. Quando o visitante prefere movimento reduzido, a faixa fica estática.

Em Projetos, cada descrição acompanha uma instância interativa do respectivo microfront. No desktop, Testes A/B e liberação progressiva (React · NestJS) tem texto à esquerda e o mesmo componente de celular da abertura à direita. Pix entre duas contas (Angular · Spring Boot) inverte essa ordem e apresenta dois celulares sobrepostos com a mesma moldura. Landing pages para múltiplas marcas e países (Next.js · React · SSG) apresenta o relato à esquerda e os seletores de marca e país à direita, acima do celular que exibe a campanha. Abaixo do relato, o link para a página oficial acompanha o país selecionado. Cadastro por marca e país (Remix.run · React · SSR) traz o formulário à esquerda e o relato à direita. E-mails de cadastro e verificação por país (NestJS · React) apresenta a proposta de Eduardo de manter um modelo por tipo de mensagem e reaproveitar trechos entre países. À direita, os seletores de mensagem e país atualizam a prévia no cliente de e-mail. As plaquinhas identificam as tecnologias do projeto apresentado. A alternância segue o índice na lista. Até 670 px, o texto aparece primeiro e a demonstração ocupa a largura da coluna logo abaixo, sem moldura, barra de status ou indicador inferior.

Os textos seguem a [diretriz editorial do portfólio](../../../../../docs/sdd/base/apresentacao-dos-projetos.md). O relato das landing pages explica a variação entre mercados, a contribuição de Eduardo na composição por configuração, o uso da base nas páginas de sete países, a inclusão de novos mercados por configuração e o contrato de conteúdo para integração com CMS. A descrição dos testes A/B explica por que manter a versão por visitante, contar clientes únicos e ampliar a liberação por estado. A do Pix contextualiza sua participação em Angular e microfrontends em um grande banco tradicional e descreve a conferência antes de transferir e o uso do estado do formulário para evitar envios repetidos por toque duplo.

O relato do cadastro parte da espera de quem usava dados móveis em regiões mais afastadas da América Latina. Explica como o projeto original gerava as telas no servidor, adaptava perguntas e validações por país e facilitou o cadastro de milhares de pessoas com páginas leves e etapas curtas.

Cada demonstração indica o carregamento do seu módulo federado e sinaliza falha de importação ou montagem no próprio espaço. Redimensionar a página ou navegar entre as seções preserva as instâncias e o estado das simulações.

## Perfil e currículo

Sobre exibe os parágrafos de apresentação e as formações da API. A trajetória mostra as empresas com resumo de portfólio, de SysMap Solutions até Senior Sistemas. Cada cartão exibe período, cargo, resumo e tecnologias. Clique, Enter ou Espaço abrem o histórico em um modal centralizado sobre o fundo desfocado. A lista de atividades tem rolagem própria e o botão de fechar permanece visível. Escape, clique no fundo ou o botão de fechar retornam ao cartão na mesma posição. A SysMap reúne os três cargos em um cartão com as datas e atividades de cada passagem.

O currículo usa todo o histórico da resposta, incluindo experiências anteriores à Senior Sistemas. O documento A4 organiza cabeçalho e contatos, resumo profissional, competências, experiências, formação e idiomas. Os projetos e seus relatos permanecem no catálogo do orquestrador.

## Retrato

O retrato ilustrativo em `apps/orchestrator/public/assets/retrato.webp` pode ser substituído por uma foto real com fundo transparente.

O retrato foi criado na ferramenta integrada ImageGen com o prompt “Retrato editorial fotográfico em preto e branco de um desenvolvedor fictício de cerca de 30 anos, cabelo escuro ondulado, barba curta, camiseta preta lisa, sorriso natural e braços cruzados. Enquadramento vertical da cabeça ao quadril, corpo ligeiramente de lado, olhando para a câmera, luz de estúdio suave, textura realista. Figura inteira dentro do quadro, fundo transparente, sem texto ou adereços.”
