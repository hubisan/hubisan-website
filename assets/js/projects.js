// The archive contains all static cards in descending Created order.
(() => {
  const section = document.querySelector('#projekte[data-view="archive"]');
  if (!section) return;
  const cards = [...section.querySelectorAll('.project')];
  const form = section.querySelector('.project-tools');
  const search = section.querySelector('#project-search');
  const filter = section.querySelector('.project-filter');
  const empty = section.querySelector('.project-empty');
  const tags = [...section.querySelectorAll('.project-tag')];
  const params = new URL(location.href).searchParams;
  let activeTag = params.get('tag') || '';
  search.value = params.get('q') || '';
  if (!tags.some(tag => tag.dataset.tag === activeTag)) activeTag = '';
  const normal = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  function updateUrl() {
    const url = new URL(location.href);
    for (const [key, value] of [['tag', activeTag], ['q', search.value.trim()]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, '', url);
  }
  function apply() {
    const words = normal(search.value).split(/\s+/).filter(Boolean);
    const matching = cards.filter(card =>
      (!activeTag || card.dataset.category === activeTag) &&
      words.every(word => normal(card.textContent + ' ' + card.dataset.created).includes(word)));
    const visible = new Set(matching);
    for (const card of cards) card.hidden = !visible.has(card);
    for (const tag of tags) {
      if (tag.dataset.tag === activeTag) tag.setAttribute('aria-current', 'true');
      else tag.removeAttribute('aria-current');
    }
    const active = tags.find(tag => tag.dataset.tag === activeTag);
    filter.hidden = !active;
    filter.textContent = active ? active.textContent + ' ×' : '';
    empty.hidden = matching.length !== 0;
  }
  function update() { apply(); updateUrl(); }
  search.addEventListener('input', update);
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  for (const tag of tags) tag.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    activeTag = activeTag === tag.dataset.tag ? '' : tag.dataset.tag;
    update();
    if (tag.closest('.project').hidden) search.focus({preventScroll:true});
  });
  filter.addEventListener('click', () => { activeTag = ''; update(); search.focus({preventScroll:true}); });
  apply();
})();
