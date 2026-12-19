# ADR 0003 · Perfil e currículo no build do orquestrador

**Estado** Aceita.

O perfil do portfólio e o currículo para download precisam refletir a mesma edição do histórico profissional. O backend oferece os dados por HTTP para permitir a substituição do mock por um banco sem acoplar o front à persistência.

O orquestrador valida uma resposta de `GET /api/profile` e a usa para renderizar o HTML inicial e compor o PDF. A hidratação recebe apenas a projeção usada pelo site. As demonstrações federadas continuam a montar no navegador. A API só precisa estar disponível durante a geração. Uma falha de leitura ou de contrato interrompe o build.

O servidor de desenvolvimento usa a mesma renderização da página e do currículo, consultando a API a cada solicitação. O fluxo local permite conferir alterações no mock ao recarregar a página.
