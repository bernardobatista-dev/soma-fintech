# Soma · Projeto Fintech FIAP

Painel de finanças pessoais construído a partir do protótipo do Figma. A visão geral reúne o saldo de quatro contas bancárias e as transações recentes em uma única página. Os valores, estabelecimentos e movimentações são fictícios.

## Abrir o projeto

1. Baixe e extraia o ZIP inteiro em uma pasta.
2. Abra o arquivo **index.html** no navegador. As fontes, a gravura e o CSS compilado acompanham o projeto. A página funciona offline.

## Experimentar o painel

- Use o ícone de olho ao lado do saldo para ocultar ou mostrar os valores em toda a página.
- Digite um nome, um banco ou uma data no campo de busca. A palavra `cafe` também encontra “Café da Praça”.
- Combine a busca com uma categoria. Se o resultado estiver vazio, use **Limpar filtros**.
- Selecione **Exportar CSV** para baixar as linhas visíveis, com valores em reais. O arquivo usa UTF-8 e ponto e vírgula como separador.
- No celular, cada transação mantém o nome, o banco, a categoria, a data e o valor em um bloco de leitura vertical.

## Como o painel foi montado

- As contas e as transações de exemplo ficam no index.html. O JavaScript em js/painel.js cuida da busca, dos filtros, do botão de ocultar valores e da exportação do extrato em CSV.

- O painel usa Tailwind CSS e estilos personalizados em src/estilos.css. O navegador carrega o CSS já compilado de css/estilos.css. Se você mudar o visual, use npm run build:css para atualizar esse arquivo. Na primeira compilação, instale as dependências com npm ci.

- As licenças de distribuição do Tailwind CSS e da fonte Inter acompanham os respectivos arquivos em css/ e assets/fonts/.