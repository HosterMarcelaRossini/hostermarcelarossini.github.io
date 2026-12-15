/* ============================================================
   CONFIGURAÇÃO — altere aqui
   whatsapp: só números, com 55 + DDD + número. Ex.: 5517999998888
   emailFormulario: e-mail que recebe as mensagens do formulário de contato
   (enviadas pelo FormSubmit; no 1º envio chega um e-mail de ativação para confirmar)
   ============================================================ */
const CONFIG = {
  whatsapp: '5517991050060',
  emailFormulario: 'marcelarossini.odontologia@gmail.com',
  mensagemPadrao: 'Olá! Vim pelo site e gostaria de agendar uma avaliação.'
};

{
  /* ---------- Links de WhatsApp (todos os elementos com data-whatsapp) ---------- */
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    const mensagem = link.dataset.msg || CONFIG.mensagemPadrao;
    link.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;
    link.target = '_blank';
    link.rel = 'noopener';
  });

  /* ---------- Menu do celular ---------- */
  const botaoMenu = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (botaoMenu && menu) {
    const usoIcone = botaoMenu.querySelector('use');
    const definirMenu = (aberto) => {
      menu.classList.toggle('aberto', aberto);
      botaoMenu.setAttribute('aria-expanded', String(aberto));
      botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      if (usoIcone) usoIcone.setAttribute('href', aberto ? '#i-fechar' : '#i-menu');
    };
    botaoMenu.addEventListener('click', () => definirMenu(!menu.classList.contains('aberto')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) definirMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') definirMenu(false); });
    const telaGrande = window.matchMedia('(min-width: 901px)');
    const aoMudarTela = (e) => { if (e.matches) definirMenu(false); };
    if (telaGrande.addEventListener) telaGrande.addEventListener('change', aoMudarTela);
  }

  /* ---------- Sombra no topo ao rolar ---------- */
  const topo = document.querySelector('.topo');
  const aoRolar = () => { if (topo) topo.classList.toggle('rolou', window.scrollY > 8); };
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* ---------- Entrada suave dos blocos ---------- */
  const blocos = document.querySelectorAll('.revela');
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !semMovimento) {
    const observadorRevela = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observadorRevela.unobserve(entrada.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    blocos.forEach((bloco) => observadorRevela.observe(bloco));
  } else {
    blocos.forEach((bloco) => bloco.classList.add('visivel'));
  }

  /* ---------- Comparador antes/depois ---------- */
  // O arraste é feito aqui (mouse, dedo ou caneta), em qualquer ponto da foto.
  // O controle deslizante escondido continua servindo para quem usa o teclado.
  document.querySelectorAll('.ad').forEach((comparador) => {
    const controle = comparador.querySelector('input[type="range"]');
    if (!controle) return;
    const definir = (valor) => {
      const v = Math.max(0, Math.min(100, valor));
      comparador.style.setProperty('--pos', `${v}%`);
      controle.value = String(Math.round(v));
    };
    controle.addEventListener('input', () => definir(Number(controle.value)));
    definir(Number(controle.value));

    const posicao = (e) => {
      const r = comparador.getBoundingClientRect();
      return ((e.clientX - r.left) / r.width) * 100;
    };
    let ativo = null; // { id, x, y, moveu }
    comparador.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      ativo = { id: e.pointerId, x: e.clientX, y: e.clientY, moveu: false };
      try { comparador.setPointerCapture(e.pointerId); } catch (erro) { /* sem captura, segue normal */ }
      if (e.pointerType === 'mouse') { e.preventDefault(); definir(posicao(e)); }
      comparador.classList.add('arrastando');
    });
    comparador.addEventListener('pointermove', (e) => {
      if (!ativo || e.pointerId !== ativo.id) return;
      if (Math.abs(e.clientX - ativo.x) > 3) ativo.moveu = true;
      if (ativo.moveu || e.pointerType === 'mouse') definir(posicao(e));
    });
    const soltar = (e, cancelado) => {
      if (!ativo || e.pointerId !== ativo.id) return;
      // toque rápido sem arrastar: leva a linha até o ponto tocado
      if (!cancelado && !ativo.moveu && Math.abs(e.clientY - ativo.y) < 8) definir(posicao(e));
      ativo = null;
      comparador.classList.remove('arrastando');
    };
    comparador.addEventListener('pointerup', (e) => soltar(e, false));
    comparador.addEventListener('pointercancel', (e) => soltar(e, true));
    comparador.addEventListener('lostpointercapture', (e) => soltar(e, true));
  });

  /* ---------- Casos de antes/depois (botões Caso 1, Caso 2…) ---------- */
  document.querySelectorAll('.casos').forEach((grupo) => {
    const abas = Array.from(grupo.querySelectorAll('.casos__aba'));
    abas.forEach((aba) => aba.addEventListener('click', () => {
      abas.forEach((outra) => outra.setAttribute('aria-pressed', String(outra === aba)));
      grupo.querySelectorAll('.caso').forEach((painel) => painel.classList.toggle('ativo', painel.id === aba.dataset.alvo));
    }));
  });

  /* ---------- Galeria do consultório (ampliar fotos) ---------- */
  const lightbox = document.getElementById('lightbox');
  const itensGaleria = Array.from(document.querySelectorAll('.galeria__item'));
  if (lightbox && itensGaleria.length) {
    const imagem = lightbox.querySelector('img');
    const legenda = lightbox.querySelector('figcaption');
    const botaoFechar = lightbox.querySelector('.lb-fechar');
    let atual = 0;
    let focoAnterior = null;

    const mostrar = (indice) => {
      atual = (indice + itensGaleria.length) % itensGaleria.length;
      const item = itensGaleria[atual];
      const fonte = item.querySelector('img');
      imagem.src = fonte.currentSrc || fonte.src;
      imagem.alt = fonte.alt;
      legenda.textContent = item.dataset.legenda || fonte.alt;
    };
    const abrir = (indice) => {
      focoAnterior = document.activeElement;
      mostrar(indice);
      lightbox.classList.add('aberto');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      botaoFechar.focus();
    };
    const fechar = () => {
      lightbox.classList.remove('aberto');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (focoAnterior) focoAnterior.focus();
    };

    itensGaleria.forEach((item, i) => item.addEventListener('click', () => abrir(i)));
    botaoFechar.addEventListener('click', fechar);
    lightbox.querySelector('.lb-ant').addEventListener('click', () => mostrar(atual - 1));
    lightbox.querySelector('.lb-prox').addEventListener('click', () => mostrar(atual + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) fechar(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('aberto')) return;
      if (e.key === 'Escape') fechar();
      if (e.key === 'ArrowLeft') mostrar(atual - 1);
      if (e.key === 'ArrowRight') mostrar(atual + 1);
    });
  }

  /* ---------- Formulário de contato ---------- */
  const formulario = document.getElementById('form-contato');
  if (formulario) {
    const telefone = formulario.querySelector('#telefone');
    const corpo = formulario.querySelector('.form__corpo');
    const sucesso = formulario.querySelector('.form__ok');
    const status = formulario.querySelector('.form__status');
    const botaoEnviar = formulario.querySelector('button[type="submit"]');
    const textoBotao = botaoEnviar.innerHTML;

    // Máscara (00) 00000-0000
    telefone.addEventListener('input', () => {
      const d = telefone.value.replace(/\D/g, '').slice(0, 11);
      let f = d;
      if (d.length > 2) f = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      if (d.length > 6) f = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
      telefone.value = f;
    });

    const validar = (campo) => {
      let ok = campo.checkValidity();
      if (campo === telefone) ok = telefone.value.replace(/\D/g, '').length >= 10;
      const caixa = campo.closest('.campo, .campo-aceite');
      if (caixa) caixa.classList.toggle('erro', !ok);
      return ok;
    };

    formulario.querySelectorAll('input, select, textarea').forEach((campo) => {
      campo.addEventListener('blur', () => { if (campo.value && campo.type !== 'checkbox' && campo.type !== 'radio') validar(campo); });
      campo.addEventListener('input', () => {
        const caixa = campo.closest('.campo, .campo-aceite');
        if (caixa && caixa.classList.contains('erro')) validar(campo);
      });
      campo.addEventListener('change', () => { if (campo.type === 'checkbox') validar(campo); });
    });

    const mostrarSucesso = (demonstracao) => {
      corpo.hidden = true;
      sucesso.hidden = false;
      const aviso = sucesso.querySelector('[data-demo]');
      if (aviso) aviso.hidden = !demonstracao;
      sucesso.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'center' });
    };

    formulario.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.hidden = true;
      const obrigatorios = Array.from(formulario.querySelectorAll('[required]'));
      const invalidos = obrigatorios.filter((campo) => !validar(campo));
      const email = formulario.querySelector('#email');
      if (email.value && !validar(email)) invalidos.push(email);
      if (invalidos.length) { invalidos[0].focus(); return; }

      // Sem e-mail configurado, ou dentro da prévia do Claude (que bloqueia envios), nada é enviado.
      const destino = (CONFIG.emailFormulario || '').trim();
      const naPrevia = window.self !== window.top;
      if (!destino || naPrevia) {
        const aviso = sucesso.querySelector('[data-demo]');
        if (aviso) aviso.textContent = !destino
          ? 'Modo demonstração: o formulário ainda não tem um e-mail de destino configurado.'
          : 'Esta é a prévia do site: nada foi enviado. No site publicado, a mensagem chega por e-mail.';
        mostrarSucesso(true);
        return;
      }

      botaoEnviar.disabled = true;
      botaoEnviar.textContent = 'Enviando…';
      try {
        const dados = Object.fromEntries(new FormData(formulario).entries());
        const resposta = await fetch(`https://formsubmit.co/ajax/${destino}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(dados)
        });
        const retorno = await resposta.json().catch(() => ({}));
        if (!resposta.ok || String(retorno.success) !== 'true') throw new Error('falha no envio');
        formulario.reset();
        mostrarSucesso(false);
      } catch (erro) {
        status.textContent = 'Não foi possível enviar agora. Tente novamente ou fale com a gente pelo WhatsApp.';
        status.hidden = false;
      } finally {
        botaoEnviar.disabled = false;
        botaoEnviar.innerHTML = textoBotao;
      }
    });
  }

  /* ---------- Mapa ---------- */
  // Quando a página é aberta dentro de outra (como na prévia do Claude), mapas de outros sites
  // são bloqueados; nesse caso mostra um mapa ilustrativo e mantém o botão "Como chegar".
  const mapa = document.querySelector('.mapa iframe');
  if (mapa && window.self !== window.top) {
    const fundo = document.createElement('div');
    fundo.className = 'mapa__fundo';
    fundo.setAttribute('role', 'img');
    fundo.setAttribute('aria-label', 'Mapa ilustrativo; use o botão Como chegar para abrir no Google Maps');
    mapa.replaceWith(fundo);
  }

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
}
