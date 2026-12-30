/* Página de um material gratuito: mede o download e ajuda a guardar o link no celular. */
(function () {
  'use strict';

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[data-material]');
    if (!link || typeof window.gtag !== 'function') return;
    window.gtag('event', 'material_download', { material: link.getAttribute('data-material'), transport_type: 'beacon' });
  });

  var button = document.querySelector('[data-share-link]');
  var status = document.querySelector('[data-share-status]');
  if (!button || !status) return;

  var canonical = document.querySelector('link[rel="canonical"]');
  var url = canonical ? canonical.href : window.location.href;
  var canShare = typeof navigator.share === 'function';
  if (canShare) button.textContent = 'Enviar o link';
  button.hidden = false;

  /* Para navegadores internos de aplicativos, que podem negar a área de transferência. */
  function copyOldWay() {
    var field = document.createElement('textarea');
    field.value = url;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
    field.remove();
    button.focus({ preventScroll: true });
    return ok;
  }

  function copy() {
    function done(ok) { status.textContent = ok ? 'Link copiado.' : url; }
    if (!navigator.clipboard) return done(copyOldWay());
    navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(copyOldWay()); });
  }

  button.addEventListener('click', function () {
    status.textContent = '';
    if (!canShare) return copy();
    navigator.share({ title: document.title, url: url }).catch(function (error) {
      if (!error || error.name !== 'AbortError') copy();
    });
  });
})();
