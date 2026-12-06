# Bioo Finanças

Aplicação de finanças pessoais para organizar receitas, despesas e compras parceladas em reais.

![Visão geral do Bioo Finanças v2.3 com resumo mensal, evolução financeira e gastos por categoria](./bioo-financas-visao-geral.webp)

## O problema

Uma compra parcelada em dezembro compromete parte do orçamento do ano seguinte.
O Bioo Finanças ajuda a acompanhar os lançamentos de cada mês e a visualizar
quando cada parcela vence.

## Como funciona

- Organiza lançamentos e vencimentos por mês.
- Salva os dados no navegador e permite exportar e restaurar um backup em JSON.
- Exporta os lançamentos filtrados do mês em CSV.

## Como o app trata parcelas no fim do mês

Para três parcelas mensais de R$ 1,00 com início em 31/01/2027, o teste
verifica os vencimentos em 31/01, 28/02 e 31/03. A parcela de fevereiro
cai no último dia disponível, e a de março volta ao dia 31.

O teste também confirma que a segunda parcela fica pendente e que as
três somam R$ 3,00.

[Ver o teste automatizado no GitHub](https://github.com/Eliseu-Oliveira/bioohubs/blob/main/tests/finance.test.js)

## Tecnologias e testes

Projeto desenvolvido com React e Vite. O README documenta testes para
cálculos em centavos, parcelas, virada de ano e backup.

[Código-fonte e instruções de execução](https://github.com/Eliseu-Oliveira/bioohubs)
