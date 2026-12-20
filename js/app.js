/* ==========================================================================
   Arquivo F. F. Papini · comportamento
   Lê o conteúdo de js/conteudo.js e js/galerias.js e monta o site.
   Não é preciso mexer aqui para trocar textos ou imagens.
   ========================================================================== */
(function () {
  'use strict';

  const G = window.GAVETAS || [];
  const C = window.CASES || [];
  const S = window.SITE || {};
  const SOBRE = window.SOBRE || {};
  const GAL = window.GALERIAS || {};
  const CORES = ['#d9452f', '#e8862a', '#d9a520', '#5f9f45', '#2f9c95', '#3a78c2', '#8156b8'];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const menosMov = window.matchMedia('(prefers-reduced-motion: reduce)');
  const largo = () => window.matchMedia('(min-width: 900px)').matches;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dois = (n) => String(n).padStart(2, '0');
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const anima = (el, quadros, opcoes) => (el && el.animate ? el.animate(quadros, Object.assign({ fill: 'both' }, opcoes)).finished.catch(() => {}) : Promise.resolve());

  G.forEach((g, i) => { g.n = i + 1; g.cor = g.cor || CORES[i % CORES.length]; });
  const porSlug = Object.fromEntries(G.map((g) => [g.slug, g]));
  const casePorSlug = Object.fromEntries(C.map((c) => [c.slug, c]));

  /* ------------------------------------------------------------------------
     O móvel
     ------------------------------------------------------------------------ */
  function etiquetaHTML(g) {
    return (g.etiqueta || g.titulo).split('|').map(esc).join('<br>');
  }

  function montarMovel() {
    const box = $('#gavetas');
    box.setAttribute('role', 'group');
    box.innerHTML = G.map((g) => `
      <button class="gaveta" type="button" data-slug="${g.slug}" style="--cor:${g.cor}"
        aria-label="Gaveta ${dois(g.n)}: ${esc(g.titulo)}">
        <span class="caixa" aria-hidden="true">
          <span class="topo-int"></span><span class="lado lado-e"></span><span class="lado lado-d"></span>
          <span class="aba">${esc(g.categoria || 'Abrir')}</span>
          <span class="frente">
            <span class="porta-etiqueta"><span class="etiqueta">${etiquetaHTML(g)}</span></span>
            <span class="puxador"></span>
            <span class="numero">Nº ${dois(g.n)}</span>
          </span>
        </span>
      </button>`).join('');
    posicionarGavetas();

    $$('.gaveta', box).forEach((el) => {
      const g = porSlug[el.dataset.slug];
      el.addEventListener('pointerenter', () => legenda(g));
      el.addEventListener('pointerleave', () => legenda(null));
      el.addEventListener('focus', () => legenda(g));
      el.addEventListener('blur', () => legenda(null));
      el.addEventListener('click', () => { origem = el; ir('#/gaveta/' + g.slug); });
    });

    // setas do teclado andam pelas gavetas
    box.addEventListener('keydown', (e) => {
      const lista = $$('.gaveta', box);
      const i = lista.indexOf(document.activeElement);
      if (i < 0) return;
      const cols = colunas();
      const passo = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (!passo) return;
      const j = i + passo;
      if (j >= 0 && j < lista.length) { e.preventDefault(); lista[j].focus(); }
    });
  }

  function colunas() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cols'), 10) || 7;
  }

  function posicionarGavetas() {
    const cols = colunas();
    $$('.gaveta').forEach((el, i) => {
      el.style.setProperty('--c', i % cols);
      el.style.setProperty('--r', Math.floor(i / cols));
    });
  }

  // em tela de toque não existe "passar o mouse"
  if (window.matchMedia('(hover: none)').matches && $('.legenda-padrao')) $('.legenda-padrao').textContent = 'Cada gaveta é um projeto. Toque para abrir.';
  const legendaPadrao = $('#legenda') ? $('#legenda').innerHTML : '';
  function legenda(g) {
    const el = $('#legenda');
    if (!el) return;
    el.innerHTML = g
      ? `<b>Nº ${dois(g.n)}</b> · ${esc(g.titulo)}${g.periodo ? ' · ' + esc(g.periodo) : ''}`
      : legendaPadrao;
  }

  function gavetaEl(slug) { return $(`.gaveta[data-slug="${slug}"]`); }

  /* onda de abertura (mostra que as gavetas abrem) e respiros quando a sala fica parada */
  function onda() {
    if (menosMov.matches) return;
    const lista = $$('.gaveta');
    const cols = colunas();
    lista.forEach((el, i) => {
      const atraso = ((i % cols) + Math.floor(i / cols)) * 70;
      setTimeout(() => {
        if (!visivel(el)) return;
        el.classList.add('respira');
        setTimeout(() => el.classList.remove('respira'), 520);
      }, atraso);
    });
  }
  let relogioOcioso = 0;
  function agendarRespiro() {
    clearTimeout(relogioOcioso);
    relogioOcioso = setTimeout(respiro, 6000 + Math.random() * 4000);
  }
  function respiro() {
    if (!atual && !document.hidden && !menosMov.matches) {
      const lista = $$('.gaveta').filter((el) => visivel(el) && !el.matches(':hover'));
      const el = lista[Math.floor(Math.random() * lista.length)];
      if (el) { el.classList.add('respira'); setTimeout(() => el.classList.remove('respira'), 1100); }
    }
    agendarRespiro();
  }

  function visivel(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  }

  /* ------------------------------------------------------------------------
     Índice (fichário)
     ------------------------------------------------------------------------ */
  function montarIndice() {
    $('#fichas').innerHTML = G.map((g) => `
      <li><a class="ficha-link" href="#/gaveta/${g.slug}" data-n="Nº ${dois(g.n)}" style="--cor:${g.cor}">
        <span class="ficha-cat">${esc(g.categoria || '')}</span>
        <span class="ficha-tit">${esc(g.titulo)}</span>
        <span class="ficha-meta">${esc([g.papel, g.periodo].filter(Boolean).join(' · '))}</span>
        ${g.apuracao ? '<span class="ficha-carimbo">Em apuração</span>' : ''}
      </a></li>`).join('');
    $('#lista-cases').innerHTML = C.map((c) => `<li><a href="#/cases/${c.slug}" style="--cor:${c.cor}">${esc(c.titulo)}</a></li>`).join('');
    if (S.email) { const a = $('#rodape-email'); if (a) a.textContent = S.email; }
  }

  /* ------------------------------------------------------------------------
     Rotas: #/gaveta/<nome>, #/quem-sou-eu, #/curiosidades, #/contato, #/cases/<nome>
     ------------------------------------------------------------------------ */
  let origem = null;   // elemento clicado (de onde a animação parte)
  let atual = null;    // camada aberta

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ir], a[href^="#/"]');
    if (!a || a.classList.contains('gaveta')) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0) return;
    e.preventDefault();
    origem = a;
    const destino = a.dataset.ir || a.getAttribute('href');
    if (a.classList.contains('obj-camera')) { flash(); setTimeout(() => ir(destino), 220); return; }
    ir(destino);
  });

  function ir(hash, substituir) {
    if (hash === '#/' || hash === '#') hash = '';
    const alvo = location.pathname + location.search + hash;
    if (substituir || location.hash === hash) history.replaceState(history.state, '', alvo);
    else history.pushState({ arquivo: true }, '', alvo);
    rota();
  }
  window.addEventListener('popstate', rota);
  window.addEventListener('hashchange', rota);

  function voltar() {
    if (history.state && history.state.arquivo) history.back();
    else ir('', true);
  }

  function rota() {
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    const tipo = partes[0], slug = partes[1];
    if (tipo === 'gaveta' && porSlug[slug]) return abrir('dossie', slug);
    if (tipo === 'quem-sou-eu') return abrir('perfil');
    if (tipo === 'curiosidades') return abrir('gazeta');
    if (tipo === 'contato') return abrir('contato');
    if (tipo === 'cases') return abrir('cases', casePorSlug[slug] ? slug : null);
    if (atual) fecharCamada();
  }

  function retanguloOrigem() {
    const el = origem;
    if (!el || !document.contains(el) || !visivel(el)) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }

  const fundoInerte = () => [$('.topo'), $('#sala'), $('#indice'), $('.rodape')].filter(Boolean);

  async function abrir(tipo, slug) {
    if (atual && atual.tipo === tipo) {
      if (atual.slug === slug) return;
      if (atual.trocar) { atual.slug = slug; atual.trocar(slug); return; }
    }
    const rect = retanguloOrigem();
    const elOrigem = origem;
    origem = null;
    if (atual) await fecharCamada(true);

    const camada = $('#camada');
    camada.hidden = false;
    document.body.classList.add('travado');
    fundoInerte().forEach((el) => { el.inert = true; });
    const foco = document.activeElement;

    const criar = { dossie: criarDossie, perfil: criarPerfil, gazeta: criarGazeta, contato: criarContato, cases: criarCases }[tipo];
    atual = { tipo, slug, origemEl: elOrigem, foco };
    Object.assign(atual, criar(slug, rect, camada, atual));
    marcarMenu();
    const fechar = $('.botao-fechar', camada);
    if (fechar) fechar.focus({ preventScroll: true });
  }

  async function fecharCamada(rapido) {
    if (!atual) return;
    const sai = atual;
    atual = null;
    marcarMenu();
    if (!rapido && sai.fechar && !menosMov.matches) await sai.fechar();
    if (sai.depois) sai.depois();
    if (atual) return; // outra camada abriu enquanto esta fechava
    const camada = $('#camada');
    camada.innerHTML = '';
    camada.hidden = true;
    document.body.classList.remove('travado');
    fundoInerte().forEach((el) => { el.inert = false; });
    const voltaFoco = sai.origemEl && document.contains(sai.origemEl) ? sai.origemEl : sai.foco;
    if (!rapido && voltaFoco && voltaFoco.focus) voltaFoco.focus({ preventScroll: true });
  }

  function marcarMenu() {
    const h = location.hash;
    $$('.menu a').forEach((a) => a.setAttribute('aria-current', atual && h.startsWith(a.getAttribute('href')) ? 'true' : 'false'));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if ($('.luz')) return;
    if (atual) { e.preventDefault(); voltar(); }
  });

  /* liga o botão de fechar e o clique no fundo */
  function ligarFechar(camada) {
    $$('.botao-fechar', camada).forEach((b) => b.addEventListener('click', voltar));
    const fundo = $('.camada-fundo', camada);
    if (fundo) fundo.addEventListener('click', voltar);
  }

  /* voo: faz "el" sair do retângulo de origem e chegar no lugar dele */
  function transformeDe(el, rect, ref) {
    const r = (ref || el).getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const s = Math.max(0.04, Math.min(rect.width / r.width, rect.height / r.height));
    const cx = r.left - b.left + r.width / 2, cy = r.top - b.top + r.height / 2;
    const tx = rect.left + rect.width / 2 - b.left - s * cx;
    const ty = rect.top + rect.height / 2 - b.top - s * cy;
    return `translate(${tx}px, ${ty}px) scale(${s})`;
  }

  function vooSimples(el, rect, dur) {
    el.style.transformOrigin = '0 0';
    if (!rect || menosMov.matches) return anima(el, [{ opacity: 0, transform: 'translateY(16px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
    return anima(el, [
      { transform: transformeDe(el, rect), opacity: 0 },
      { opacity: 1, offset: 0.25 },
      { transform: 'none', opacity: 1 },
    ], { duration: dur || 620, easing: 'cubic-bezier(.2,.85,.25,1)' });
  }

  function vooDeVolta(el, rect) {
    el.style.transformOrigin = '0 0';
    if (!rect) return anima(el, [{ opacity: 1 }, { opacity: 0, transform: 'scale(.97)' }], { duration: 220, easing: 'ease-in' });
    return anima(el, [
      { transform: 'none', opacity: 1 },
      { opacity: 1, offset: 0.7 },
      { transform: transformeDe(el, rect), opacity: 0 },
    ], { duration: 420, easing: 'cubic-bezier(.55,0,.8,.2)' });
  }

  /* ------------------------------------------------------------------------
     Dossiê (a pasta de cada gaveta)
     ------------------------------------------------------------------------ */
  function htmlEsquerda(g) {
    const ficha = [['Papel', g.papel], ['Onde', g.onde], ['Quando', g.periodo]].filter((x) => x[1]);
    const caseLigado = g.case && casePorSlug[g.case];
    const rel = (g.relacionadas || []).map((s) => porSlug[s]).filter(Boolean);
    const ant = G[(g.n - 2 + G.length) % G.length], prox = G[g.n % G.length];
    return `
      <p class="cat">${esc(g.categoria || 'Projeto')}</p>
      <h2 id="dossie-titulo">${esc(g.titulo)}</h2>
      ${g.resumo ? `<p class="resumo">${esc(g.resumo)}</p>` : ''}
      ${g.apuracao ? '<span class="carimbo-apuracao">Em apuração</span>' : ''}
      ${ficha.length ? `<div class="ficha-tecnica"><dl>${ficha.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>` : ''}
      ${(g.numeros || []).length ? `<div class="numeros">${g.numeros.map((n) => `<div class="numero-destaque"><b>${esc(n.valor)}</b><span>${esc(n.legenda)}</span></div>`).join('')}</div>` : ''}
      ${caseLigado || rel.length ? `<div class="relacionadas">
        ${caseLigado ? `<a class="botao-gaveta" href="#/cases/${caseLigado.slug}" style="--cor:${caseLigado.cor}"><i></i>Ver o case</a>` : ''}
        ${rel.map((r) => `<a class="botao-gaveta" href="#/gaveta/${r.slug}" style="--cor:${r.cor}"><i></i>Gaveta Nº ${dois(r.n)} · ${esc((r.etiqueta || r.titulo).replace('|', ' '))}</a>`).join('')}
      </div>` : ''}
      <nav class="nav-gavetas" aria-label="Outras gavetas">
        <button type="button" data-vai="${ant.slug}"><small>← Nº ${dois(ant.n)}</small>${esc((ant.etiqueta || ant.titulo).replace('|', ' '))}</button>
        <button type="button" data-vai="${prox.slug}"><small>Nº ${dois(prox.n)} →</small>${esc((prox.etiqueta || prox.titulo).replace('|', ' '))}</button>
      </nav>`;
  }

  function htmlDireita(g) {
    const partes = [];
    const texto = (g.texto || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const cit = g.citacao ? `<blockquote class="citacao"><p>“${esc(g.citacao.texto)}”</p><cite>${esc(g.citacao.autor)}</cite></blockquote>` : '';
    const apur = g.apuracao ? '<p class="nota-apuracao">O material completo desta gaveta chega em breve.</p>' : '';
    partes.push(`<div class="folha">${cit}${texto || ''}${apur}${linksHTML(g)}</div>`);
    if (g.video) partes.push(`<div class="folha"><h3>Vídeo</h3>${videoHTML(g.video)}</div>`);
    if (g.audio) partes.push(`<div class="folha"><h3>Rádio</h3>${audioHTML(g.audio)}</div>`);
    if (g.jornal && GAL[g.jornal]) partes.push(`<div class="folha"><h3>Jornal Metrô BH</h3>${jornalHTML(GAL[g.jornal])}</div>`);
    if (g.pautas && g.pautas.length) partes.push(`<div class="folha"><h3>${g.slug === 'cbtu' ? 'Algumas pautas' : 'Matérias'}</h3><ul class="pautas">${g.pautas.map((p) => `<li><time>${esc(p.data)}</time><span>${esc(p.titulo)}</span></li>`).join('')}</ul></div>`);
    if (g.galeria && GAL[g.galeria] && GAL[g.galeria].length) partes.push(`<div class="folha"><h3>${GAL[g.galeria].length} ${GAL[g.galeria].length === 1 ? 'imagem' : 'imagens'}</h3>${galeriaHTML(g.galeria, 12)}</div>`);
    return partes.join('');
  }

  function linksHTML(x) {
    const l = (x.links || []).filter((k) => k && k.url);
    return l.length ? `<div class="links">${l.map((k) => `<a href="${esc(k.url)}" target="_blank" rel="noopener">${esc(k.texto || 'Abrir')} ↗</a>`).join('')}</div>` : '';
  }
  function videoHTML(v) {
    return `<figure class="midia-video"><video controls preload="none" playsinline ${v.poster ? `poster="${esc(v.poster)}"` : ''} src="${esc(v.src)}"></video>${v.legenda ? `<figcaption>${esc(v.legenda)}</figcaption>` : ''}</figure>`;
  }
  function audioHTML(a) {
    return `<figure class="midia-audio"><span class="radio-icone" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg></span>
      <strong>${esc(a.titulo || 'Áudio')}</strong><audio controls preload="none" src="${esc(a.src)}"></audio>${a.legenda ? `<figcaption>${esc(a.legenda)}</figcaption>` : ''}</figure>`;
  }
  function jornalHTML(edicoes) {
    return `<div class="jornal-capas">${edicoes.map((ed, i) => ed.paginas.length ? `
      <button type="button" class="jornal-capa" data-edicao="${i}">
        <img src="${esc(ed.paginas[0].mini)}" alt="Capa da edição ${ed.edicao}" loading="lazy">
        <span>Edição ${ed.edicao}</span><small>${esc(ed.mes)} · ${ed.paginas.length} pág.</small>
      </button>` : '').join('')}</div>`;
  }
  function galeriaHTML(nome, limite) {
    const lista = GAL[nome] || [];
    const mostra = lista.slice(0, limite || lista.length);
    return `<div class="galeria" data-galeria="${esc(nome)}">${mostra.map((it, i) => galeriaItem(it, i)).join('')}</div>
      ${lista.length > mostra.length ? `<button type="button" class="ver-todos" data-galeria="${esc(nome)}">Ver todas as ${lista.length}</button>` : ''}`;
  }
  function galeriaItem(it, i) {
    return `<button type="button" class="galeria-item" data-i="${i}"><img src="${esc(it.mini)}" alt="" loading="lazy" width="480" height="360"><span>${esc(it.legenda)}</span></button>`;
  }

  function ligarMidias(raiz) {
    raiz.addEventListener('click', (e) => {
      const item = e.target.closest('.galeria-item');
      if (item) {
        const nome = item.closest('.galeria').dataset.galeria;
        abrirLuz(GAL[nome], +item.dataset.i);
        return;
      }
      const todos = e.target.closest('.ver-todos');
      if (todos) {
        const nome = todos.dataset.galeria;
        const grade = todos.previousElementSibling;
        grade.innerHTML = GAL[nome].map((it, i) => galeriaItem(it, i)).join('');
        todos.remove();
        return;
      }
      const capa = e.target.closest('.jornal-capa');
      if (capa) {
        const g = atual && porSlug[atual.slug];
        const ed = GAL[(g && g.jornal) || 'cbtu-jornal'][+capa.dataset.edicao];
        abrirLuz(ed.paginas.map((p) => ({ src: p.src, w: p.w, h: p.h, legenda: `Jornal Metrô BH nº ${ed.edicao} · ${ed.mes} · página ${p.pagina}` })), 0);
      }
    });
  }

  function criarDossie(slug, rect, camada, estado) {
    const g = porSlug[slug];
    camada.innerHTML = `
      <div class="camada-fundo"></div>
      <div class="dossie fechada" role="dialog" aria-modal="true" aria-labelledby="dossie-titulo">
        <div class="pasta" style="--cor:${g.cor}">
          <div class="pasta-lado pasta-esq"><div class="conteudo-esq">${htmlEsquerda(g)}</div></div>
          <div class="pasta-lado pasta-dir">${htmlDireita(g)}</div>
          <div class="pasta-aba"><i></i><span class="pasta-aba-txt">Nº ${dois(g.n)} · ${esc((g.etiqueta || g.titulo).replace('|', ' '))}</span></div>
          <div class="pasta-capa">
            <div class="capa-face capa-frente">
              <div class="capa-rotulo"><small>Arquivo · Nº ${dois(g.n)}</small><strong>${esc(g.titulo)}</strong></div>
              <span class="capa-carimbo">${g.apuracao ? 'Em apuração' : 'Arquivado'}</span>
            </div>
            <div class="capa-face capa-verso"></div>
          </div>
        </div>
        <button type="button" class="botao-fechar"><span aria-hidden="true">×</span> Fechar gaveta</button>
      </div>`;
    ligarFechar(camada);
    const dossie = $('.dossie', camada), pasta = $('.pasta', camada), capa = $('.pasta-capa', camada), fundo = $('.camada-fundo', camada);
    ligarMidias(pasta);
    pasta.addEventListener('click', (e) => {
      const b = e.target.closest('[data-vai]');
      if (b) ir('#/gaveta/' + b.dataset.vai, true);
    });

    let gav = gavetaEl(slug);
    if (gav) gav.classList.add('aberta');

    (async () => {
      anima(fundo, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: rect ? 160 : 0 });
      if (!rect || menosMov.matches) {
        capa.remove();
        dossie.classList.remove('fechada');
        await anima(pasta, [{ opacity: 0, transform: 'translateY(18px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'ease-out' });
        return;
      }
      pasta.style.transformOrigin = '0 0';
      const desloc = largo() ? -capa.getBoundingClientRect().width / 2 : 0;
      const de = transformeDe(pasta, rect, capa);
      await anima(pasta, [
        { transform: de + ' rotate(-3deg)', opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${desloc}px, 0px) scale(1) rotate(0deg)`, opacity: 1 },
      ], { duration: 640, delay: 160, easing: 'cubic-bezier(.2,.85,.25,1)' });
      if (!estado || atual !== estado) return;
      const giro = largo() ? 'rotateY(-180deg)' : 'rotateY(-100deg)';
      await Promise.all([
        anima(pasta, [{ transform: `translate(${desloc}px, 0px)` }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.45,.05,.25,1)' }),
        anima(capa, largo()
          ? [{ transform: 'rotateY(0deg)' }, { transform: giro }]
          : [{ transform: 'rotateY(0deg)', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: giro, opacity: 0 }],
          { duration: 760, easing: 'cubic-bezier(.45,.05,.25,1)' }),
      ]);
      dossie.classList.remove('fechada');
      await espera(30);
      capa.remove();
    })();

    return {
      trocar(novo) {
        const ng = porSlug[novo];
        if (gav) gav.classList.remove('aberta');
        gav = gavetaEl(novo);
        if (gav) gav.classList.add('aberta');
        const esq = $('.pasta-esq', camada), dir = $('.pasta-dir', camada);
        const sai = [anima(esq, [{ opacity: 1 }, { opacity: 0, transform: 'translateX(-14px)' }], { duration: 160 }), anima(dir, [{ opacity: 1 }, { opacity: 0, transform: 'translateX(14px)' }], { duration: 160 })];
        Promise.all(sai).then(() => {
          pasta.style.setProperty('--cor', ng.cor);
          $('.conteudo-esq', camada).innerHTML = htmlEsquerda(ng);
          dir.innerHTML = htmlDireita(ng);
          $('.pasta-aba-txt', camada).textContent = `Nº ${dois(ng.n)} · ${(ng.etiqueta || ng.titulo).replace('|', ' ')}`;
          esq.scrollTop = 0; dir.scrollTop = 0; pasta.scrollTop = 0;
          anima(esq, [{ opacity: 0, transform: 'translateX(14px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
          anima(dir, [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
          estado.origemEl = gav;
        });
      },
      async fechar() {
        const r = visivel(estado.origemEl) ? estado.origemEl.getBoundingClientRect() : null;
        await Promise.all([
          anima(fundo, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-in' }),
          vooDeVolta(pasta, r),
        ]);
      },
      depois() { if (gav) gav.classList.remove('aberta'); },
    };
  }

  /* ------------------------------------------------------------------------
     Quem sou eu (perfil)
     ------------------------------------------------------------------------ */
  function criarPerfil(_, rect, camada) {
    const q = SOBRE.quemSou || {};
    camada.innerHTML = `
      <div class="camada-fundo"></div>
      <div class="perfil" role="dialog" aria-modal="true" aria-labelledby="perfil-titulo">
        <article class="folha-perfil">
          <div class="perfil-foto">
            <div class="foto" style="background-image:url('${esc(S.foto)}')"></div>
            <p class="sobretitulo">Quem sou eu</p>
            <h2 id="perfil-titulo">${esc(S.nome)}</h2>
            <p>${esc(S.funcao)}<br>${esc(S.cidade || '')}</p>
          </div>
          <div class="perfil-texto">
            ${q.chamada ? `<p class="chamada">${esc(q.chamada)}</p>` : ''}
            ${(q.paragrafos || []).map((p) => `<p>${esc(p)}</p>`).join('')}
            <div class="folha" style="padding:0;border:0;box-shadow:none;background:none">
              <h3>Por onde passei</h3>
            </div>
            <ul class="crachas-lista">
              ${(q.crachas || []).map((c) => { const g = porSlug[c.gaveta]; return `<li><button type="button" class="cracha-item" ${g ? `data-ir="#/gaveta/${g.slug}"` : ''} style="--cor:${g ? g.cor : '#8a6a27'}"><strong>${esc(c.nome)}</strong><span>${esc(c.papel)}</span></button></li>`; }).join('')}
            </ul>
            <p style="margin-top:26px"><a class="botao-gaveta" href="#/contato" style="--cor:#2fae5a"><i></i>Falar comigo</a>
            <a class="botao-gaveta" href="#/curiosidades" style="--cor:#e9c53a"><i></i>Curiosidades</a></p>
          </div>
        </article>
        <button type="button" class="botao-fechar"><span aria-hidden="true">×</span> Fechar</button>
      </div>`;
    ligarFechar(camada);
    const folha = $('.folha-perfil', camada), fundo = $('.camada-fundo', camada);
    anima(fundo, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    vooSimples(folha, rect, 680);
    return {
      async fechar() {
        const r = visivel($('.obj-retrato')) ? $('.obj-retrato').getBoundingClientRect() : null;
        await Promise.all([anima(fundo, [{ opacity: 1 }, { opacity: 0 }], { duration: 380 }), vooDeVolta(folha, r)]);
      },
    };
  }

  /* ------------------------------------------------------------------------
     Curiosidades (A Gazeta do Didi)
     ------------------------------------------------------------------------ */
  function criarGazeta(_, rect, camada) {
    const hoje = new Date();
    const data = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(hoje);
    const cur = SOBRE.curiosidades || [];
    camada.innerHTML = `
      <div class="camada-fundo"></div>
      <div class="gazeta" role="dialog" aria-modal="true" aria-labelledby="gazeta-manchete">
        <article class="pagina">
          <header class="gazeta-cabeca">
            <div class="gazeta-linha"><span>${esc(S.cidade || 'Belo Horizonte')}, ${esc(data)}</span><span>Edição extra</span><span>Grátis</span></div>
            <p class="gazeta-titulo">A Gazeta do ${esc(S.apelido || 'Didi')}</p>
            <p class="gazeta-sub">Curiosidades sobre ${esc(S.nome)} · tiragem: uma pessoa curiosa de cada vez</p>
          </header>
          <h2 class="gazeta-manchete" id="gazeta-manchete">Quem é o ${esc(S.apelido || 'Didi')}? ${cur.length} curiosidades</h2>
          <p class="gazeta-linha-fina">Jornalista, fotógrafo, torcedor do Lyon e colecionador de camisas, segundo apurou esta redação.</p>
          <div class="gazeta-grade">
            ${cur.map((c) => `<section class="noticia">
              <span class="chapeu">${esc(c.chapeu || '')}</span>
              <h3>${esc(c.titulo)}</h3>
              ${c.foto ? `<figure style="margin:0"><img src="${esc(c.foto)}" alt="" loading="lazy"><figcaption>${esc(c.credito || 'Arquivo pessoal')}</figcaption></figure>` : ''}
              <p>${esc(c.texto)}</p>
            </section>`).join('')}
          </div>
        </article>
        <button type="button" class="botao-fechar"><span aria-hidden="true">×</span> Fechar jornal</button>
      </div>`;
    ligarFechar(camada);
    const pagina = $('.pagina', camada), fundo = $('.camada-fundo', camada);
    anima(fundo, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    if (menosMov.matches) anima(pagina, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    else anima(pagina, [
      { transform: 'scale(.04) rotate(-900deg)', opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { transform: 'scale(1.04) rotate(4deg)', offset: 0.82 },
      { transform: 'scale(1) rotate(0deg)', opacity: 1 },
    ], { duration: 1050, easing: 'cubic-bezier(.25,.75,.35,1)' });
    return {
      async fechar() {
        await Promise.all([
          anima(fundo, [{ opacity: 1 }, { opacity: 0 }], { duration: 360 }),
          anima(pagina, [{ transform: 'none', opacity: 1 }, { transform: 'scale(.9) rotate(-6deg) translateY(40px)', opacity: 0 }], { duration: 360, easing: 'ease-in' }),
        ]);
      },
    };
  }

  /* ------------------------------------------------------------------------
     Contato (o celular)
     ------------------------------------------------------------------------ */
  function criarContato(_, rect, camada) {
    const agora = new Date();
    const hora = `${dois(agora.getHours())}:${dois(agora.getMinutes())}`;
    const redes = (S.redes || []).filter((r) => r && r.url);
    camada.innerHTML = `
      <div class="camada-fundo"></div>
      <div class="contato" role="dialog" aria-modal="true" aria-labelledby="contato-titulo">
        <div class="fone">
          <div class="fone-tela">
            <span class="fone-hora">${hora}</span><span class="fone-sinal">5G ▮▮▮</span>
            <div class="fone-foto" style="background-image:url('${esc(S.foto)}')" role="img" aria-label="Foto de ${esc(S.nome)}"></div>
            <h2 id="contato-titulo">${esc(S.nome)}</h2>
            <p class="funcao">${esc(S.funcao)}</p>
            <p class="funcao">${esc(S.cidade || '')}</p>
            <div class="balao">Tem um projeto, uma vaga ou uma pauta? Me chama que eu respondo.<small>agora</small></div>
            <div class="fone-acoes">
              ${S.email ? `<a href="mailto:${esc(S.email)}">✉ Mandar e-mail</a>
              <button type="button" class="secundario" data-copiar="${esc(S.email)}">Copiar e-mail</button>` : ''}
              ${S.whatsapp ? `<a class="zap" href="https://wa.me/${esc(String(S.whatsapp).replace(/\D/g, ''))}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
              ${redes.map((r) => `<a class="secundario" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nome)} ↗</a>`).join('')}
            </div>
            ${S.email ? `<p class="fone-email">${esc(S.email)}</p>` : ''}
          </div>
        </div>
        <button type="button" class="botao-fechar"><span aria-hidden="true">×</span> Desligar</button>
      </div>`;
    ligarFechar(camada);
    const fone = $('.fone', camada), fundo = $('.camada-fundo', camada);
    const copiar = $('[data-copiar]', camada);
    if (copiar) copiar.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copiar.dataset.copiar); copiar.textContent = 'E-mail copiado!'; }
      catch (e) { copiar.textContent = copiar.dataset.copiar; }
      setTimeout(() => { copiar.textContent = 'Copiar e-mail'; }, 2200);
    });
    anima(fundo, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    if (!menosMov.matches) {
      anima(fone, [
        { transform: 'translateY(110vh) rotate(-12deg)' },
        { transform: 'translateY(-10px) rotate(2deg)', offset: 0.75 },
        { transform: 'none' },
      ], { duration: 720, easing: 'cubic-bezier(.2,.8,.3,1)' }).then(() => anima(fone, [
        { transform: 'rotate(0)' }, { transform: 'rotate(-2.5deg)' }, { transform: 'rotate(2.5deg)' }, { transform: 'rotate(-1.5deg)' }, { transform: 'rotate(0)' },
      ], { duration: 420, fill: 'none' }));
    }
    return {
      async fechar() {
        await Promise.all([
          anima(fundo, [{ opacity: 1 }, { opacity: 0 }], { duration: 380 }),
          anima(fone, [{ transform: 'none' }, { transform: 'translateY(110vh) rotate(8deg)' }], { duration: 420, easing: 'cubic-bezier(.6,0,.8,.3)' }),
        ]);
      },
    };
  }

  /* ------------------------------------------------------------------------
     Cases (a pasta sanfonada)
     ------------------------------------------------------------------------ */
  function htmlCase(c, i) {
    const partes = [['O desafio', c.desafio], ['O que eu fiz', c.feito], ['O resultado', c.resultado]].filter((x) => x[1]);
    const ligadas = (c.gavetas || []).map((s) => porSlug[s]).filter(Boolean);
    const gal = c.galeria && GAL[c.galeria] ? c.galeria : null;
    return `
      <span class="case-num">Case ${dois(i + 1)} de ${dois(C.length)}</span>
      <div class="case-topo">
        <div>
          <h2 id="case-titulo">${esc(c.titulo)}</h2>
          ${c.onde || c.papel ? `<p class="case-onde">${esc([c.onde, c.papel].filter(Boolean).join(' · '))}</p>` : ''}
        </div>
        ${c.numero ? `<div class="case-numero"><b>${esc(c.numero.valor)}</b><span>${esc(c.numero.legenda)}</span></div>` : ''}
      </div>
      ${c.resumo ? `<p class="resumo">${esc(c.resumo)}</p>` : ''}
      ${partes.length ? `<div class="case-partes">${partes.map(([t, p]) => `<section><h3>${t}</h3><p>${esc(p)}</p></section>`).join('')}</div>` : ''}
      ${c.apuracao ? '<span class="carimbo-apuracao">Em apuração</span><p class="nota-apuracao">Os números e as peças deste case chegam em breve.</p>' : ''}
      ${c.video ? `<div class="folha" style="padding:0;border:0;box-shadow:none;background:none;margin-top:22px">${videoHTML(c.video)}</div>` : ''}
      ${gal ? `<div class="folha" style="padding:0;border:0;box-shadow:none;background:none;margin-top:24px"><h3>Do arquivo</h3>${galeriaHTML(gal, 8)}</div>` : ''}
      ${ligadas.length ? `<div class="relacionadas" style="margin-top:24px">${ligadas.map((g) => `<a class="botao-gaveta" href="#/gaveta/${g.slug}" style="--cor:${g.cor}"><i></i>Abrir a gaveta Nº ${dois(g.n)} · ${esc((g.etiqueta || g.titulo).replace('|', ' '))}</a>`).join('')}</div>` : ''}`;
  }

  function criarCases(slug, rect, camada, estado) {
    let i = Math.max(0, C.findIndex((c) => c.slug === slug));
    camada.innerHTML = `
      <div class="camada-fundo"></div>
      <div class="sanfonada" role="dialog" aria-modal="true" aria-label="Cases">
        <div class="mesa">
          <div class="sanf-folha" role="tabpanel" aria-labelledby="case-titulo" style="--cor:${C[i].cor}"><div class="sanf-rolagem"></div></div>
          <div class="sanf-abas" role="tablist" aria-label="Escolha um case">
            ${C.map((c, k) => `<button type="button" class="sanf-aba" role="tab" id="aba-${c.slug}" aria-selected="${k === i}" tabindex="${k === i ? 0 : -1}" data-case="${c.slug}" style="--cor:${c.cor}">${esc(c.aba)}</button>`).join('')}
          </div>
          <div class="sanf-corpo"><span class="sanf-alca"></span><div class="sanf-rotulo">CASES<small>puxe uma aba</small></div></div>
        </div>
        <button type="button" class="botao-fechar"><span aria-hidden="true">×</span> Fechar pasta</button>
      </div>`;
    ligarFechar(camada);
    const mesa = $('.mesa', camada), folha = $('.sanf-folha', camada), rolagem = $('.sanf-rolagem', camada), fundo = $('.camada-fundo', camada);
    ligarMidias(folha);
    const abas = $$('.sanf-aba', camada);

    function mostrar(k, foco) {
      i = k;
      const c = C[k];
      abas.forEach((a, n) => { a.setAttribute('aria-selected', n === k); a.tabIndex = n === k ? 0 : -1; });
      if (foco) abas[k].focus();
      abas[k].scrollIntoView({ block: 'nearest', inline: 'center' });
      const preencher = () => {
        folha.style.setProperty('--cor', c.cor);
        rolagem.innerHTML = htmlCase(c, k);
        rolagem.scrollTop = 0;
        requestAnimationFrame(() => folha.classList.add('puxada'));
      };
      if (folha.classList.contains('puxada') && !menosMov.matches) {
        folha.classList.remove('puxada');
        setTimeout(preencher, 330);
      } else preencher();
    }

    abas.forEach((a, k) => a.addEventListener('click', () => {
      if (k === i && folha.classList.contains('puxada')) return;
      estado.slug = C[k].slug;
      history.replaceState(history.state, '', location.pathname + location.search + '#/cases/' + C[k].slug);
      mostrar(k);
    }));
    $('.sanf-abas', camada).addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const k = (i + d + C.length) % C.length;
      abas[k].click();
      abas[k].focus();
    });

    anima(fundo, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    vooSimples(mesa, rect, 620).then(() => mostrar(i));

    return {
      trocar(novo) { const k = C.findIndex((c) => c.slug === novo); mostrar(k < 0 ? 0 : k); },
      async fechar() {
        folha.classList.remove('puxada');
        await espera(menosMov.matches ? 0 : 200);
        const r = visivel($('.obj-sanfona')) ? $('.obj-sanfona').getBoundingClientRect() : null;
        await Promise.all([anima(fundo, [{ opacity: 1 }, { opacity: 0 }], { duration: 380 }), vooDeVolta(mesa, r)]);
      },
    };
  }

  /* ------------------------------------------------------------------------
     Imagem ampliada
     ------------------------------------------------------------------------ */
  function abrirLuz(lista, inicio) {
    if (!lista || !lista.length) return;
    const anterior = document.activeElement;
    const el = document.createElement('div');
    el.className = 'luz';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Imagem ampliada');
    el.innerHTML = `
      <div class="luz-topo"><span class="luz-cont"></span><button type="button" class="botao-fechar"><span aria-hidden="true">×</span> Fechar</button></div>
      <div class="luz-palco"><img alt=""></div>
      <p class="luz-legenda"></p>
      ${lista.length > 1 ? '<button type="button" class="luz-seta luz-ant" aria-label="Anterior">‹</button><button type="button" class="luz-seta luz-prox" aria-label="Próxima">›</button>' : ''}`;
    document.body.appendChild(el);
    const camada = $('#camada');
    camada.inert = true;
    const palco = $('.luz-palco', el), img = $('img', el);
    let i = inicio || 0;
    function mostrar(n) {
      i = (n + lista.length) % lista.length;
      const it = lista[i];
      palco.classList.toggle('alta', it.h && it.w && it.h / it.w > 1.45);
      img.src = it.src;
      img.alt = it.legenda || '';
      palco.scrollTop = 0;
      $('.luz-cont', el).textContent = lista.length > 1 ? `${i + 1} de ${lista.length}` : '';
      $('.luz-legenda', el).textContent = it.legenda || '';
      [lista[i + 1], lista[i - 1]].forEach((p) => { if (p) { const pre = new Image(); pre.src = p.src; } });
    }
    function fechar() {
      document.removeEventListener('keydown', teclas, true);
      el.remove();
      camada.inert = false;
      if (anterior && anterior.focus) anterior.focus({ preventScroll: true });
    }
    function teclas(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(i + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(i - 1); }
    }
    document.addEventListener('keydown', teclas, true);
    $('.botao-fechar', el).addEventListener('click', fechar);
    if (lista.length > 1) {
      $('.luz-ant', el).addEventListener('click', () => mostrar(i - 1));
      $('.luz-prox', el).addEventListener('click', () => mostrar(i + 1));
    }
    palco.addEventListener('click', (e) => { if (e.target === palco) fechar(); });
    let x0 = null, y0 = null;
    palco.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    palco.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    mostrar(i);
    anima(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'none' });
    $('.botao-fechar', el).focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------------
     Detalhes da sala
     ------------------------------------------------------------------------ */
  function relogio() {
    const d = new Date();
    const s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    const gira = (sel, graus) => { const el = $(sel); if (el) el.style.transform = `rotate(${graus}deg)`; };
    gira('.ponteiro-h', h * 30);
    gira('.ponteiro-m', m * 6);
    gira('.ponteiro-s', s * 6);
    const t = $('.obj-celular text');
    if (t) t.textContent = `${dois(d.getHours())}:${dois(d.getMinutes())}`;
  }

  function flash() {
    if (menosMov.matches) return;
    const f = $('#flash');
    f.classList.remove('ativo');
    void f.offsetWidth;
    f.classList.add('ativo');
  }

  /* ------------------------------------------------------------------------
     Começo
     ------------------------------------------------------------------------ */
  montarMovel();
  montarIndice();
  relogio();
  setInterval(relogio, 1000);
  window.matchMedia('(max-width: 760px), (max-aspect-ratio: 11/10)').addEventListener('change', posicionarGavetas);
  ['pointermove', 'keydown', 'scroll', 'touchstart'].forEach((ev) => window.addEventListener(ev, agendarRespiro, { passive: true }));
  setTimeout(onda, 900);
  agendarRespiro();
  rota();
})();
