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

// section buttons: light up the section on screen; on phones long lists fold into an "All steps" button
(() => {
  const go = () => {
    const nav = document.querySelector('.secbar'), bar = nav && nav.querySelector('.wrap'); if (!bar) return;
    const head = document.querySelector('header.top');
    const links = [...bar.querySelectorAll('a[href^="#"]')];
    const targets = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
    const phone = () => matchMedia('(max-width: 560px)').matches;
    let btn = null;
    if (links.length > 7) {
      nav.classList.add('many');
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'secbtn';
      btn.innerHTML = '<span class="now"></span><span class="all"><span class="en">All steps</span><span class="es">Todos los pasos</span></span>';
      nav.insertBefore(btn, bar);
      btn.onclick = () => { nav.classList.toggle('open'); setH(); };
      links.forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); setH(); }));
    }
    // jumps land just under the bar, whatever its height
    const setH = () => document.documentElement.style.setProperty('--hh', (nav.classList.contains('open') ? head.offsetHeight - bar.offsetHeight : head.offsetHeight) + 'px');
    let last = null;
    const update = () => {
      const line = head.offsetHeight + 24;
      let cur = 0;
      targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= line) cur = i; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = targets.length - 1;
      if (cur === last) return; last = cur;
      links.forEach((a, i) => a.classList.toggle('cur', i === cur));
      if (btn) btn.querySelector('.now').innerHTML = cur === 0 ? '<span class="en">Steps</span><span class="es">Pasos</span>' : '<b>' + cur + '.</b> ' + links[cur].innerHTML;
      if (!phone()) { const a = links[cur], l = a.offsetLeft - bar.offsetLeft;
        if (l < bar.scrollLeft || l + a.offsetWidth > bar.scrollLeft + bar.clientWidth) bar.scrollTo({ left: l - 24, behavior: 'smooth' }); }
    };
    addEventListener('scroll', update, { passive: true }); addEventListener('resize', () => { setH(); last = null; update(); });
    setH(); update();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();