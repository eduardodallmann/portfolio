# Landing pages para múltiplas marcas e países

O configurador em Vite, React e TypeScript monta uma página de exposição com conteúdo fictício. A entrada individual e a federada usam a mesma função de montagem. Cada instância abre com Forma, Brasil e as seções Programa e Visita nessa ordem.

Marca altera identidade visual, cartaz e programação. País altera idioma, cidade, data e informações locais. O título é editável por combinação de marca e país. Limpar o campo recupera o título original na prévia. Seções permite inverter os módulos ou exibir apenas o programa. Cada controle preserva as outras escolhas. A seleção acompanha a instância até a desmontagem ou recarga.

O contrato `LandingPage` em [content.ts](../../../src/content.ts) reúne nome e tema da marca, idioma, dados da exposição e a lista ordenada de seções. A prévia renderiza esse documento. Os exemplos locais produzem as quatro combinações de marca e mercado. Para integrar um CMS, um adaptador deve converter a resposta editorial nesse mesmo documento, resolvendo tema, idioma e composição antes da renderização. A demonstração funciona com dados locais.
