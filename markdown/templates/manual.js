/* Interações da versão HTML do Manual PPGE-USP.
   Tudo é opcional: sem JavaScript a página continua legível. */
(function () {
  'use strict';
  var raiz = document.documentElement;

  /* ---------- tema claro/escuro ---------- */
  var botaoTema = document.querySelector('.botao-tema');
  if (botaoTema) {
    botaoTema.addEventListener('click', function () {
      var escuroAgora = raiz.dataset.tema
        ? raiz.dataset.tema === 'escuro'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
      var novo = escuroAgora ? 'claro' : 'escuro';
      raiz.dataset.tema = novo;
      try { localStorage.setItem('tema', novo); } catch (e) {}
    });
  }

  /* ---------- sumário em gaveta (telas estreitas) ---------- */
  var sumario = document.getElementById('sumario');
  var veu = document.querySelector('.veu');
  var botaoSumario = document.querySelector('.botao-sumario');
  function abrirSumario(abrir) {
    sumario.classList.toggle('aberto', abrir);
    veu.hidden = !abrir;
    botaoSumario.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  }
  botaoSumario.addEventListener('click', function () { abrirSumario(true); });
  veu.addEventListener('click', function () { abrirSumario(false); });
  sumario.querySelector('.fechar-sumario').addEventListener('click', function () { abrirSumario(false); });
  sumario.addEventListener('click', function (e) {
    if (e.target.closest('a') && window.matchMedia('(max-width: 62rem)').matches) abrirSumario(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { abrirSumario(false); fecharNota(); }
  });

  /* ---------- âncoras nos títulos ---------- */
  document.querySelectorAll('.conteudo section[id] > :is(h1,h2,h3,h4)').forEach(function (h) {
    var a = document.createElement('a');
    a.href = '#' + h.parentElement.id;
    a.className = 'ancora';
    a.setAttribute('aria-label', 'Link para esta seção');
    a.textContent = '#';
    h.appendChild(a);
  });

  /* ---------- destaque da seção atual no sumário ---------- */
  var linksSumario = Array.prototype.slice.call(sumario.querySelectorAll('a[href^="#"]'));
  var porId = {};
  linksSumario.forEach(function (a) { porId[decodeURIComponent(a.getAttribute('href').slice(1))] = a; });
  var secoes = Array.prototype.slice.call(document.querySelectorAll('.conteudo section[id]'))
    .filter(function (s) { return porId[s.id]; });

  function marcarAtual() {
    var limite = window.innerHeight * 0.25, atual = null;
    for (var i = 0; i < secoes.length; i++) {
      if (secoes[i].getBoundingClientRect().top - limite <= 0) atual = secoes[i]; else break;
    }
    linksSumario.forEach(function (a) { a.classList.remove('ativo'); });
    sumario.querySelectorAll('li.aberto').forEach(function (li) { li.classList.remove('aberto'); });
    if (!atual) return;
    var link = porId[atual.id];
    link.classList.add('ativo');
    var li = link.parentElement;
    while (li && li !== sumario) {
      if (li.tagName === 'LI') {
        li.classList.add('aberto');
        var principal = li.querySelector(':scope > a');
        if (principal) principal.classList.add('ativo');
      }
      li = li.parentElement;
    }
  }

  /* ---------- barra de progresso e botão "voltar ao topo" ---------- */
  var barra = document.getElementById('progresso');
  var voltar = document.querySelector('.voltar-topo');
  var agendado = false;
  function aoRolar() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () {
      var total = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
      voltar.classList.toggle('visivel', window.scrollY > window.innerHeight);
      marcarAtual();
      agendado = false;
    });
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', aoRolar);
  aoRolar();

  /* ---------- notas de rodapé em balão ---------- */
  var nota = null;
  function fecharNota() { if (nota) { nota.remove(); nota = null; } }
  document.addEventListener('click', function (e) {
    var ref = e.target.closest('a.footnote-ref');
    if (!ref) {
      if (nota && !nota.contains(e.target)) fecharNota();
      return;
    }
    var alvo = document.getElementById(decodeURIComponent(ref.getAttribute('href').slice(1)));
    if (!alvo) return;
    e.preventDefault();
    fecharNota();
    nota = document.createElement('div');
    nota.className = 'nota-flutuante';
    nota.setAttribute('role', 'note');
    nota.innerHTML = alvo.innerHTML;
    document.body.appendChild(nota);
    var r = ref.getBoundingClientRect();
    var largura = nota.offsetWidth;
    var esquerda = Math.min(Math.max(8, r.left + window.scrollX - largura / 2),
                            window.scrollX + document.documentElement.clientWidth - largura - 8);
    nota.style.left = esquerda + 'px';
    nota.style.top = (r.bottom + window.scrollY + 8) + 'px';
  });
})();
