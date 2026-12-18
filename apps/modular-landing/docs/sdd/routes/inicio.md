# Landing pages para múltiplas marcas e países

A entrada individual e a montagem federada exibem a mesma campanha de beleza. A seleção inicial é Forma e Brasil. Dois grupos de botões acima do aparelho controlam marca e país. Os botões BR, MX e AR exibem siglas em texto com a mesma tipografia dos botões de marca. Cada sigla tem o nome completo do país como rótulo acessível e cada botão expõe seu estado selecionado. Trocar uma escolha preserva a outra. Cada mercado define seu link oficial. Na página do portfólio, o relato exibe esse link com ícone e o nome do país, e abre a página em outra aba. Trocar apenas a marca mantém o destino.

A hero de Forma usa luz dourada e a de Prisma usa luz violeta. A identidade inclui fotografia, tipografia, título e paleta. Cada mercado define o idioma, a cidade e uma sequência de dois módulos. A tela do aparelho acomoda a hero e ambos os módulos em fluxo contínuo. Até 670 px a moldura desaparece e a campanha ocupa a largura disponível.

| País | Idioma | Primeiro módulo | Segundo módulo |
| --- | --- | --- | --- |
| Brasil | Português do Brasil | Botânica | Coleção |
| México | Espanhol do México | Coleção | Ritual |
| Argentina | Espanhol da Argentina | Ritual | Botânica |

Botânica apresenta o ingrediente, Coleção destaca o produto e Ritual ilustra dois passos de uso. O contrato de conteúdo e a composição por mercado estão em [content.ts](../../../src/content.ts). O registro de módulos em [mount.tsx](../../../src/mount.tsx) renderiza a sequência recebida. Um adaptador de CMS pode produzir o mesmo documento. A demonstração usa dados locais e mantém a escolha até a desmontagem ou recarga.

As [fotografias locais](../../../src/assets/) foram geradas com ImageGen e otimizadas em WebP. A direção de imagem combina retrato solar com pele e luz naturais, retrato lunar em tons de violeta, frasco de sérum âmbar sobre travertino e flor de laranjeira em fundo verde.

<details>
<summary>Prompts de geração das fotografias</summary>

- [sol.webp](../../../src/assets/sol.webp) — Photorealistic luxury botanical skincare campaign, landscape 3:2 photograph, no writing, no logo, no borders. Golden-hour sun on a beautiful adult Afro-Brazilian woman with warm brown skin, freckles, natural luminous skin texture, short dark softly curled hair pulled back. Close-up beauty editorial portrait from collarbone up, THREE-QUARTER PROFILE looking toward a shaft of sunshine to the left, hand delicately touching cheek. Face on RIGHT TWO THIRDS, eyes near upper right. LEFT third is dark amber studio wall in softly blurred palm shadow for later white typography. Honey, terracotta, glowing amber palette. Architectural, intimate, tactile, sophisticated film photography, subtle grain, real pores. Balanced highlights. No on-image text or UI.
- [lua.webp](../../../src/assets/lua.webp) — Photorealistic luxury skincare editorial, landscape 3:2 beauty portrait, no text, branding, UI or borders. Adult woman with medium olive skin and dark slicked hair, side profile on RIGHT TWO THIRDS, gently closes eyes, a fine wet glimmer on temple under soft silvery light. Cool lavender-blue dusk studio, violet shadows, softly lit lilac satin in background, restrained film grain, premium magazine cover photography, authentic skin texture, calm sculptural composition. LEFT third is deep indigo negative space for later white typography.
- [serum.webp](../../../src/assets/serum.webp) — Landscape 3:2 premium editorial product photograph, macro still life of one beautiful unlabeled amber glass facial serum bottle with black pipette cap on a low travertine plinth, with a glass pipette and tiny pool of glistening golden oil, diagonal late-afternoon shadows, minimal warm ivory plaster and golden sand palette, 80mm still life film photography, tactile natural stone and glass refraction, refined independent beauty brand packaging. Central composition reads clearly cropped square or horizontal. No logos, typography or borders.
- [flor.webp](../../../src/assets/flor.webp) — Landscape 3:2 luxury botanical skincare editorial ingredient still life, a fresh orange blossom branch with few delicate ivory white flowers, waxy dark green leaves and water droplets on pale pistachio studio backdrop. Macro fine art photography in slanting natural light, striking silhouette, beautiful slightly grainy shadow, intentionally minimal, flower occupies center and crisp against muted background. No lettering, logo, or packaging.

</details>
