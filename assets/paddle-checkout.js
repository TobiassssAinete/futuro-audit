// Abre el checkout de Paddle (default payment link). Sin scripts en línea: los datos vienen del HTML.
(function () {
  var el = document.getElementById('paddle-checkout');
  if (!el || !window.Paddle) return;
  if (el.dataset.env === 'sandbox') window.Paddle.Environment.set('sandbox');
  window.Paddle.Initialize({
    token: el.dataset.token,
    checkout: { settings: { successUrl: el.dataset.success, locale: el.dataset.locale, displayMode: 'overlay' } },
  });
})();
