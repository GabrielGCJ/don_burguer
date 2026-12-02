# Don-Burguer

Site de uma hamburgueria artesanal criado com React e TypeScript. A página apresenta a marca, o cardápio de burgers, acompanhamentos e bebidas, além de um carrinho de compras que mantém o pedido salvo no navegador.

**Demonstração:** [don-burguer-demo.surge.sh](https://don-burguer-demo.surge.sh/)

**Repositório:** [github.com/GabrielGCJ/don_burguer](https://github.com/GabrielGCJ/don_burguer)

## Funcionalidades

- Página inicial com apresentação da casa e navegação para as seções do site.
- Cardápio com sete hambúrgueres e três acompanhamentos, com descrição, preço e imagem.
- Seção de bebidas com seis opções e ilustrações próprias.
- Adição de itens ao carrinho e agrupamento de unidades do mesmo produto.
- Ajuste de quantidades, remoção de itens ao reduzir a quantidade a zero e opção para limpar o carrinho.
- Exibição da quantidade total de itens e do subtotal em reais.
- Persistência do carrinho no `localStorage` do navegador, usando a chave `don-burguer-cart`.
- Layout responsivo para telas menores e maiores.
- Conteúdo da marca, história da casa e chamada para pedir pelo iFood.

## Cardápio

### Hambúrgueres

| Produto | Descrição | Preço |
| --- | --- | ---: |
| O Bigodudo | Blend da casa 180 g, cheddar inglês, cebola caramelizada e molho Don. | R$ 36 |
| Cheese & Charme | Smash duplo, queijo prato derretido, picles e maionese de alho. | R$ 32 |
| Madame Bacon | Burger 180 g, cheddar cremoso, bacon crocante e barbecue de café. | R$ 39 |
| Dom do Fogo | Burger 180 g, queijo pepper jack, jalapeño e maionese de páprica defumada. | R$ 40 |
| Barão Trufado | Burger 180 g, queijo suíço, cogumelos na manteiga e maionese trufada. | R$ 43 |
| Seu Veggie | Burger artesanal de grão-de-bico, queijo coalho, rúcula e molho de ervas. | R$ 35 |
| Don Duplo | Dois smash burgers, cheddar duplo, cebola na chapa e molho especial Don. | R$ 42 |

### Acompanhamentos

| Produto | Descrição | Preço |
| --- | --- | ---: |
| Batata Canoa | Cortes rústicos com casca, páprica defumada e aioli de ervas. | R$ 18 |
| Batata Chips | Lâminas finas e crocantes, temperadas com sal de parrilla. | R$ 16 |
| Batata Frita Tradicional | Palitos dourados, crocantes por fora e macios por dentro, com sal de parrilla. | R$ 16 |

### Bebidas

| Produto | Descrição | Preço |
| --- | --- | ---: |
| Água mineral | Sem gás, 500 ml. | R$ 5 |
| Água com gás | 500 ml. | R$ 6 |
| Coca-Cola KS | Garrafinha de 290 ml. | R$ 7 |
| Limonada suíça | Limão batido, cremosa e bem gelada. | R$ 14 |
| Abacaxi com hortelã | Abacaxi fresco e hortelã da casa. | R$ 15 |
| Hibisco com maracujá | Infusão floral com maracujá. | R$ 16 |

## Tecnologias

- React 19
- TypeScript 7
- Vite 8
- CSS
- Oxlint

O projeto não depende de uma API para renderizar o cardápio ou manter o carrinho. O estado do pedido fica no navegador utilizado. O botão **Continuar pedido** mostra uma mensagem para combinar a entrega; ele ainda não envia o pedido a um sistema de checkout. O botão do iFood direciona para a página geral do iFood.

## Como executar localmente

### Requisitos

- Node.js e npm instalados.
- Git, caso queira clonar o repositório.

### Instalação

```bash
git clone https://github.com/GabrielGCJ/don_burguer.git
cd don_burguer
npm install
```

### Servidor de desenvolvimento

```bash
npm run dev
```

O Vite informa no terminal o endereço local para abrir no navegador. Por padrão, costuma ser `http://localhost:5173`.

### Outros comandos

```bash
npm run build    # verifica os tipos e gera a versão de produção em dist/
npm run preview  # serve localmente a versão gerada em dist/
npm run lint     # executa o Oxlint
```

## Publicação no Surge

O site está publicado em `don-burguer-demo.surge.sh`. Para gerar os arquivos de produção e publicar usando o Surge CLI:

```bash
npm run build
npx surge dist don-burguer-demo.surge.sh
```

Na primeira publicação, o Surge pode solicitar a criação ou autenticação de uma conta. O diretório `dist/` é gerado pelo build e contém os arquivos estáticos publicados.

## Estrutura principal

```text
public/
  images/          Imagens dos burgers, acompanhamentos e banner
  favicon.svg      Ícone do site
src/
  App.tsx          Conteúdo da página, catálogo e lógica do carrinho
  App.css          Estilos dos componentes e layout responsivo
  index.css        Estilos globais e fontes
  main.tsx         Inicialização da aplicação React
index.html         Documento HTML, metadados e título
vite.config.ts     Configuração do Vite
```

## Identidade visual e conteúdo

A interface usa tons quentes, fotografias dos produtos e ilustrações próprias para as bebidas. As fontes DM Sans e Playfair Display são carregadas do Google Fonts. A página inclui uma história da marca ambientada em 2018, apresentada como parte do conteúdo visual do projeto.
     


     