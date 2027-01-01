// The HTML cards are the source of truth, already sorted newest first.
(() => {
  const section = document.getElementById('projekte');
  if (!section) return;
  const cards = [...section.querySelectorAll('.project')];
  const tools = section.querySelector('.project-tools');
  const search = section.querySelector('#project-search');
  const filter = section.querySelector('.project-filter');
  const more = section.querySelector('.projects-more');
  const empty = section.querySelector('.project-empty');
  const tags = [...section.querySelectorAll('.project-tag')];
  for (const tag of tags) tag.disabled = false;
  const limit = 10;
  let shown = limit;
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
      words.every(word => normal(card.textContent).includes(word)));
    const visible = new Set(matching.slice(0, shown));
    for (const card of cards) card.hidden = !visible.has(card);
    for (const tag of tags) tag.setAttribute('aria-pressed', String(tag.dataset.tag === activeTag));
    const active = tags.find(tag => tag.dataset.tag === activeTag);
    filter.hidden = !active;
    filter.textContent = active ? active.textContent + ' ×' : '';
    more.hidden = matching.length <= shown;
    empty.hidden = matching.length !== 0;
    return matching;
  }
  function reset() { shown = limit; apply(); updateUrl(); }
  search.addEventListener('input', reset);
  for (const tag of tags) tag.addEventListener('click', () => {
    activeTag = activeTag === tag.dataset.tag ? '' : tag.dataset.tag;
    reset();
    if (tag.closest('.project').hidden) search.focus({preventScroll:true});
  });
  filter.addEventListener('click', () => { activeTag = ''; reset(); search.focus({preventScroll:true}); });
  more.addEventListener('click', () => {
    const previous = shown;
    shown += limit;
    const matching = apply();
    matching[previous]?.querySelector('.project-title')?.focus({preventScroll:true});
  });
  // Keep search and filter when switching language.
  document.querySelector('.language-switch')?.addEventListener('click', event => {
    const url = new URL(event.currentTarget.href);
    url.searchParams.delete('tag');
    url.searchParams.delete('q');
    if (activeTag) url.searchParams.set('tag', activeTag);
    if (search.value.trim()) url.searchParams.set('q', search.value.trim());
    event.currentTarget.href = url;
  });
  tools.hidden = false;
  apply();
})();
