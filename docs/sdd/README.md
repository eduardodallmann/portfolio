# Especificações do portfólio

O SDD descreve o comportamento vigente. Para uma mudança, leia a especificação proprietária, identifique consumidores, implemente e atualize os documentos afetados na mesma entrega. O pedido de implementação inicia esse trabalho diretamente. Registre decisões arquiteturais relevantes em ADRs e mantenha o histórico das entregas no Git.

| Escopo alterado | Documento proprietário |
| --- | --- |
| Estrutura, componentes e integração | [Arquitetura](base/arquitetura.md) |
| Documentação das tecnologias e catálogos de ícones | [Fontes oficiais](base/fontes-oficiais.md) |
| Inicialização, comandos e deploy | [Operação local e Vercel](../../README.md) |
| Decisão sobre fronteiras entre frameworks | [ADR 0001](adr/0001-federacao.md) |
| Escolha de animação para a abertura e a faixa | [ADR 0002](adr/0002-animacoes.md) |
| Geração estática do perfil e currículo | [ADR 0003](adr/0003-perfil-estatico.md) |
| Redação dos relatos de projeto para recrutadores | [Apresentação dos projetos](base/apresentacao-dos-projetos.md) |
| Jornada entre perfil e projetos | [Explorar portfólio](flows/explorar-portfolio.md) |
| Respostas HTTP | [Endpoints da API](../../apps/api/docs/sdd/endpoints/consultas.md) |
| Estado e apresentação de cada tela | [Orquestrador](../../apps/orchestrator/docs/sdd/routes/inicio.md), [distribuição](../../apps/loader-balance/docs/sdd/routes/inicio.md), [transferências](../../apps/bank-value-transfers/docs/sdd/routes/inicio.md), [landing pages](../../apps/modular-landing/docs/sdd/routes/inicio.md), [cadastro](../../apps/modular-register/docs/sdd/routes/inicio.md) e [e-mails](../../apps/email-builder/docs/sdd/routes/inicio.md) |

Ao alterar uma resposta, revise o tipo em `packages/contracts`, o endpoint e a tela consumidora. Ao alterar uma interação entre aplicações, revise também a jornada. Para validar, use os comandos da raiz e os cenários do fluxo.
