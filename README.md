# VB Pisos Laminados

Site institucional de uma página, sem catálogo de preços. Abra `index.html` no navegador ou use um servidor estático, como a extensão Live Server do VS Code.

## Adicionar fotos dos projetos

1. Salve suas fotos reais na pasta `assets/` (por exemplo, `sala-cliente.jpg`).
2. Abra `site-config.js` e preencha `image` com o nome do arquivo, `title` com o nome do projeto e `alt` com uma descrição curta da foto.
3. Para mais projetos, adicione novos itens ao array `projects` no mesmo formato.

Enquanto `image` estiver vazio, o site mostra o espaço “Sua foto aqui”. Há seis projetos preparados. O carrossel mostra três por vez no desktop, dois em telas médias e um no celular; quando não está em uso, avança a cada cinco segundos. As imagens da abertura (`assets/ambiente-ilustrativo.png`) e da seção de soluções (`assets/detalhe-piso-rodape.png`) são ilustrativas e não representam trabalhos realizados pela empresa.

## Contatos

O WhatsApp e o Instagram da loja estão configurados em `site-config.js`. Para atualizá-los, edite `whatsapp` com DDI + DDD + número, somente dígitos, e `instagram` com o nome de usuário sem `@`. Os dois links aparecem na seção de contato; o botão flutuante de WhatsApp acompanha a navegação.

## Arquivos

- `index.html`: estrutura e textos.
- `styles.css`: visual e responsividade.
- `site-config.js`: projetos e contato.
- `main.js`: montagem da galeria e menu mobile.
