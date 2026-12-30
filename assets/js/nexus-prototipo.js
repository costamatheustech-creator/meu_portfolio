(function () {
  'use strict';
  /* Protótipo do Nexus: só as abas funcionam. */
  document.querySelectorAll('.nexus-proto').forEach(function (caixa) {
    var raiz = caixa.shadowRoot;
    if (!raiz) { /* navegador que não monta a moldura sozinho */
      var modelo = caixa.querySelector('template');
      if (!modelo || !caixa.attachShadow) return;
      raiz = caixa.attachShadow({ mode: 'open' });
      raiz.appendChild(modelo.content);
    }
    raiz.addEventListener('click', function (evento) {
      var aba = evento.target.closest('[data-aba]');
      if (!aba) return;
      var destino = aba.dataset.aba, divisao = aba.closest('.secoes');
      raiz.querySelectorAll('.barra [data-aba]').forEach(function (b) {
        if (b.dataset.aba === destino.split('-')[0]) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      raiz.querySelectorAll('[data-tela]').forEach(function (t) {
        t.hidden = t.dataset.tela !== destino;
        if (t.hidden) return;
        t.scrollTop = 0;
        /* cada divisão tem a sua tela: o foco acompanha */
        if (divisao) t.querySelector('.secoes [data-aba="' + destino + '"]').focus({ preventScroll: true });
      });
    });
  });
})();
