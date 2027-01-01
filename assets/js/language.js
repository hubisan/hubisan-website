// Only the overview offers a language choice. An explicit route stays accessible.
(() => {
  const url = new URL(location.href);
  const selected = url.searchParams.get('lang');
  let preferred;
  try { preferred = localStorage.getItem('hubisan-language'); } catch {}
  if (selected === 'en' || selected === 'de') {
    preferred = selected;
    try { localStorage.setItem('hubisan-language', selected); } catch {}
    url.searchParams.delete('lang');
    history.replaceState(history.state, '', url);
  }
  const browser = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
  const wanted = preferred === 'de' || preferred === 'en' ? preferred : browser.startsWith('de') ? 'de' : 'en';
  const alternate = document.currentScript.dataset.deUrl;
  if (alternate && wanted === 'de') {
    const destination = new URL(alternate, location.href);
    destination.search = url.search;
    destination.hash = url.hash;
    location.replace(destination);
  }
})();
