# ADR 0001 · Montagem federada por elemento DOM

**Estado** Aceita.

O portfólio reúne demonstrações que precisam abrir isoladamente e também dentro de uma página React. Cada remote expõe uma função assíncrona de montagem via Module Federation para Vite. O DOM oferece a fronteira comum. Cada framework controla seu ciclo de vida dentro do elemento recebido.

O host precisa conhecer a URL da entrada e o contrato de montagem. Cada remote distribui seu próprio runtime, o que permite builds separados e pode duplicar dependências no navegador. O componente visual comum usa Custom Elements e adaptadores tipados para preservar a ergonomia de cada framework.
