# Don-Burguer

Site de uma hamburgueria artesanal criado com React e TypeScript. A página apresenta a marca, o cardápio de burgers, acompanhamentos e bebidas, além de um carrinho de compras que mantém o pedido salvo no navegador.

**Demonstração:** [don-burguer-demo.surge.sh](https://don-burguer-demo.surge.sh/)

**Repositório:** [github.com/GabrielGCJ/don_burguer](https://github.com/GabrielGCJ/don_burguer)

## Funcionalidades

- Página inicial com apresentação da casa e navegação para as seções do site.

<img width="1898" height="913" alt="image" src="https://github.com/user-attachments/assets/1de795fc-ed4c-41c2-ace4-98005af1b1fa" />

- Cardápio com sete hambúrgueres e três acompanhamentos, com descrição, preço e imagem.

<img width="1897" height="913" alt="image" src="https://github.com/user-attachments/assets/f3b510cf-2ab3-4d6c-bb8f-57f78143f8d1" />

<img width="1890" height="845" alt="image" src="https://github.com/user-attachments/assets/ccd9516b-1a02-4d87-aafe-77f3583deda1" />


- Seção de bebidas com seis opções e ilustrações próprias.

<img width="1872" height="911" alt="image" src="https://github.com/user-attachments/assets/1c498cc4-1517-44c7-a1ce-c2f2ec5a1479" />

- Adição de itens ao carrinho e agrupamento de unidades do mesmo produto.

<img width="1886" height="907" alt="image" src="https://github.com/user-attachments/assets/88168ebf-b628-401f-ba3f-eed91e0f30db" />


<img width="519" height="784" alt="image" src="https://github.com/user-attachments/assets/298e9c0c-7803-4f23-b344-c6b62c5604d8" />

- Conteúdo da marca, história da casa e chamada para pedir pelo iFood.

<img width="1274" height="526" alt="image" src="https://github.com/user-attachments/assets/92905344-82f0-4bcc-9f99-2feaf37a2dbd" />

- Ajuste de quantidades, remoção de itens ao reduzir a quantidade a zero e opção para limpar o carrinho.
- Exibição da quantidade total de itens e do subtotal em reais.
- Persistência do carrinho no `localStorage` do navegador, usando a chave `don-burguer-cart`.
- Layout responsivo para telas menores e maiores.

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
     


     
