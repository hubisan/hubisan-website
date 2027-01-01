// Scroll algorithm from relaxedbaby.ch: cover one third of the remaining distance per frame.
(() => {
  const SCROLL_DIVISOR = 3;
  let frame = 0;
  function cancelScroll() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(event, cancelScroll, { passive: true });
  }

  function scrollToTarget(target) {
    cancelScroll();
    const from = window.scrollY;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const to = Math.max(0, Math.min(max, from + target.getBoundingClientRect().top - padding));
    if (Math.abs(to - from) < 1) return;
    let current = from;
    function tick() {
      const remaining = to - current;
      const step = Math.max(Math.floor(Math.abs(remaining) / SCROLL_DIVISOR), 1);
      current = Math.abs(remaining) <= step ? to : current + Math.sign(remaining) * step;
      window.scrollTo(0, current);
      if (current !== to) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function sameHomeReferrer(link) {
    if (!document.referrer || history.length < 2) return false;
    const referrer = new URL(document.referrer);
    const destination = new URL(link.href);
    const normalize = path => path.replace(/index\.html$/, '');
    const allowed = [destination.pathname];
    if (link.dataset.returnIndex) allowed.push(new URL(link.dataset.returnIndex, location.href).pathname);
    return referrer.origin === destination.origin &&
      allowed.some(path => normalize(referrer.pathname) === normalize(path));
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    // Where possible, restore the actual overview from browser history instead
    // of loading a second document, avoiding a flash and restoring scroll position.
    if (link.matches('.project-back') && sameHomeReferrer(link)) {
      event.preventDefault();
      history.back();
      return;
    }
    if (!link.getAttribute('href').startsWith('#')) return;
    const hash = link.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== hash) history.pushState(null, '', hash);
    scrollToTarget(target);
  });
  window.addEventListener('popstate', cancelScroll);
  window.addEventListener('pagehide', cancelScroll);
})();
