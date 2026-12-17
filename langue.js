/* Sélecteur de langue (selecteur-langue.tsx de Dolly, porté sans React) · 17/12/2026 */
(function () {
  document.querySelectorAll('.sl').forEach(function (box) {
    var btn = box.querySelector('.sl-btn'), pop = box.querySelector('.sl-pop');
    function set(o) { pop.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(pop.hidden); });
    window.addEventListener('mousedown', function (e) { if (!box.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { set(false); btn.focus(); } });
    pop.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { try { localStorage.setItem('koda-lang', a.getAttribute('hreflang')); } catch (err) {} });
    });
  });
})();
