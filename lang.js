// Language switch: English (US flag) / Español (Costa Rica flag). Remembers the choice on this device.
(function () {
  const root = document.documentElement;
  const tEn = document.title, tEs = root.dataset.titleEs || tEn;
  function set(l) {
    l = l === 'es' ? 'es' : 'en';
    root.lang = l;
    try { localStorage.setItem('mk_lang', l); } catch (e) {}
    document.title = l === 'es' ? tEs : tEn;
    document.querySelectorAll('.langsw button').forEach(b => { const on = b.dataset.l === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    document.querySelectorAll('[data-ph-es]').forEach(i => { if (!i.dataset.phEn) i.dataset.phEn = i.placeholder; i.placeholder = l === 'es' ? i.dataset.phEs : i.dataset.phEn; });
    document.dispatchEvent(new CustomEvent('mklang', { detail: l }));
  }
  window.mkLang = () => (root.lang === 'es' ? 'es' : 'en');
  document.addEventListener('click', e => { const b = e.target.closest('.langsw button'); if (b) set(b.dataset.l); });
  set(root.lang);
})();
