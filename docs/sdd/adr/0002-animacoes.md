# ADR 0002 · Animação da abertura e da faixa

**Estado** Aceita.

A abertura aproxima uma janela até que seu conteúdo ocupe a página. O mesmo menu precisa aceitar cliques antes, durante e depois do zoom. Escolhemos manter esse conteúdo no DOM e sincronizar escala e posição com um único progresso de rolagem. O navegador cuida da rolagem e do posicionamento sticky. A faixa de tecnologias usa uma animação CSS linear independente.

A cena atual requer apenas transformações bidimensionais. As linhas do tempo do GSAP, os valores de movimento do Motion e um renderizador 3D acrescentariam dependências para um efeito que a plataforma já cobre. A escolha pode ser revista quando outra cena exigir coreografia entre várias etapas ou objetos tridimensionais.

Rive fica reservado às microanimações criadas em arquivos `.riv`. A abertura atual dispensa esse runtime. [Catálogo de documentação](../base/fontes-oficiais.md)
