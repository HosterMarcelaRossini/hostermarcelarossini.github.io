# Dra. Marcela Rossini Odontologia — site

Site de apresentação do consultório da Dra. Marcela Rossini (São José do Rio Preto - SP).
Site estático em HTML, CSS e JavaScript puro, publicado pelo GitHub Pages.

**No ar em:** https://hostermarcelarossini.github.io

## Estrutura

```
index.html                    Início (apresentação e "Sobre mim")
consultorio.html              Consultório (galeria de fotos)
servicos.html                 Serviços (descrições e antes/depois de arrastar)
contato.html                  Contato (formulário, WhatsApp, endereço e mapa)
politica-de-privacidade.html  Política de privacidade (LGPD)
css/style.css                 Todo o visual (cor principal #6e8165 em --verde)
js/main.js                    Menu, galeria, antes/depois, formulário e links de WhatsApp
img/                          Logo, fotos do consultório e fotos de antes/depois
```

## Como atualizar

- **Trocar um arquivo**: no GitHub, abra o arquivo → ícone de lápis (editar) ou
  *Add file → Upload files* com o mesmo nome. Ao confirmar (*Commit changes*),
  o site se atualiza sozinho em poucos minutos.
- **WhatsApp**: `whatsapp: '5517991050060'` no topo de `js/main.js`
  (55 + DDD + número, só dígitos) e o número escrito no rodapé e na página Contato.
- **Formulário**: envia para marcelarossini.odontologia@gmail.com pelo FormSubmit.
  No primeiro envio chega um e-mail de ativação do FormSubmit (confira o spam);
  depois de confirmar, as mensagens do site passam a chegar nesse e-mail.
  Para trocar o e-mail, altere `emailFormulario` em `js/main.js` e o `action`
  do formulário em `contato.html`.
- **Mapa**: no Google Maps, Compartilhar → Incorporar um mapa; copie o `src` do
  `<iframe>` e substitua o de `contato.html` (e o link "Como chegar" logo abaixo).
- **Fotos de antes/depois**: duas fotos no mesmo enquadramento e tamanho, por exemplo
  `img/antes-clareamento.jpg` e `img/depois-clareamento.jpg`.
- **Fotos de pacientes**: ter o termo por escrito do paciente e manter nome + CRO sobre a foto
  (`<span class="credito">`).

## Testar no computador

Na pasta do site: `python -m http.server 8000` e abra `http://localhost:8000`.
