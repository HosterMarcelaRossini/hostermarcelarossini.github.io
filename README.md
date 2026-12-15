# Site da clínica odontológica (versão 1 do layout)

Site estático em HTML, CSS e JavaScript puro, pronto para o GitHub Pages.

## Estrutura

```
index.html          Início (apresentação)
consultorio.html    Consultório (galeria de fotos)
servicos.html       Serviços (descrição, fotos e antes/depois)
contato.html        Contato (formulário, WhatsApp, endereço e mapa)
politica-de-privacidade.html  Política de privacidade (LGPD), ligada ao formulário e ao rodapé
css/style.css       Todo o visual (cor principal #6e8165 em --verde)
js/main.js          Menu, galeria, antes/depois, formulário e links de WhatsApp
img/                Imagens. Os .svg atuais são marcadores para trocar por fotos reais
```

## O que trocar antes de publicar

1. **Número do WhatsApp**: já configurado como (17) 99105-0060. Para trocar, altere
   `whatsapp: '5517991050060'` em `js/main.js` (55 + DDD + número, só dígitos) e o número
   escrito no rodapé e na página Contato.
2. **Nome da clínica, telefone, e-mail, endereço, horários e CRO**: use
   "Localizar e substituir em todos os arquivos" no VS Code (Ctrl+Shift+H) para
   trocar `Nome da Clínica`, `(00) 0000-0000`, `contato@nomedaclinica.com.br`,
   `Rua Exemplo, 123`, `Dr(a). Nome Sobrenome` e `CRO-UF 00000`.
3. **Fotos**: coloque as fotos em `img/` (de preferência .jpg ou .webp, até ~300 KB cada)
   e troque o `src` correspondente no HTML. Exemplo:
   `img/consultorio-recepcao.svg` → `img/consultorio-recepcao.jpg`.
   Antes/depois (comparador de arrastar): duas fotos separadas, recortadas no mesmo
   enquadramento, com o mesmo tamanho. Ex.: `img/antes-profilaxia.jpg` e
   `img/depois-profilaxia.jpg`. Se as fotos não forem 4:3, ajuste o
   `style="aspect-ratio: ..."` do `<div class="ad">` correspondente.
   Mais de um caso no mesmo serviço: use o bloco `<div class="casos">` com um
   `<div class="caso" id="...">` por caso
   e um botão `<button class="casos__aba" data-alvo="...">` com o mesmo id.
   Montagem única (antes e depois na mesma imagem): use
   `<figure class="par par--horizontal">` (antes à esquerda) ou `par--vertical` (antes em cima).
4. **Formulário**: já configurado para enviar as mensagens para marcelarossini.odontologia@gmail.com, pelo FormSubmit
   (gratuito, sem cadastro). Depois de publicar o site, faça um envio de teste: chega um e-mail
   de ativação do FormSubmit nessa caixa (confira também o spam); clique para confirmar e, a partir
   daí, cada mensagem do site chega nesse e-mail. Para trocar o e-mail, altere `emailFormulario`
   no topo de `js/main.js` e o `action` do formulário em `contato.html`.
5. **Mapa**: já configurado com o Plaza Capital. Para trocar, no Google Maps use Compartilhar →
   Incorporar um mapa, copie o endereço que está em `src="..."` e substitua o `src` do `<iframe>`
   em `contato.html`. Ajuste também o link "Como chegar" logo abaixo dele.
6. **Conteúdo**: todo o conteúdo do site já é o real (fotos, textos, contatos, endereço e mapa).

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub e envie estes arquivos para a branch `main`.
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Em alguns minutos o site fica no ar em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Testar no computador

Na pasta do site: `python -m http.server 8000` e abra `http://localhost:8000`.
