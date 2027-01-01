// The archive contains all static cards in descending Created order.
(() => {
  const section = document.querySelector('#projekte[data-view="archive"]');
  if (!section) return;
  const cards = [...section.querySelectorAll('.project')];
  const form = section.querySelector('.project-tools');
  const search = section.querySelector('#project-search');
  const filter = section.querySelector('#project-label-filter');
  const empty = section.querySelector('.project-empty');
  const picker = createLabelPicker(filter);
  // Keep the native select as the source of options and the form value.
  function createLabelPicker(select) {
    const wrapper = select.parentElement;
    const fieldLabel = wrapper.querySelector('label').textContent;
    function button(className) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = className;
      return el;
    }
    function icon(className) {
      const el = document.createElement('span');
      el.className = className;
      el.setAttribute('aria-hidden', 'true');
      return el;
    }
    const trigger = button('label-picker-trigger');
    const value = document.createElement('span');
    value.className = 'label-picker-value';
    trigger.append(value, icon('label-picker-chevron'));
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const clear = button('label-picker-clear');
    clear.setAttribute('aria-label', wrapper.dataset.clearLabel);
    clear.title = wrapper.dataset.clearLabel;
    clear.append(icon('label-picker-cross'));
    const menu = document.createElement('div');
    menu.id = select.id + '-menu';
    menu.className = 'label-picker-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', fieldLabel);
    trigger.setAttribute('aria-controls', menu.id);
    menu.hidden = true;
    const options = [...select.options].map(option => {
      const el = button('label-picker-option');
      el.textContent = option.textContent;
      el.dataset.value = option.value;
      el.setAttribute('role', 'option');
      el.tabIndex = -1;
      el.addEventListener('click', () => choose(option.value));
      menu.append(el);
      return el;
    });
    function sync() {
      const selected = options.find(option => option.dataset.value === select.value) || options[0];
      value.textContent = selected.textContent;
      trigger.setAttribute('aria-label', fieldLabel + ': ' + selected.textContent);
      clear.hidden = !select.value;
      for (const option of options) option.setAttribute('aria-selected', String(option === selected));
    }
    function close(restoreFocus = false) {
      if (menu.hidden) return;
      menu.hidden = true;
      wrapper.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({preventScroll:true});
    }
    function open() {
      menu.hidden = false;
      wrapper.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      const selected = options.find(option => option.dataset.value === select.value) || options[0];
      selected.focus({preventScroll:true});
    }
    function choose(next) {
      select.value = next;
      close(true);
      select.dispatchEvent(new Event('change', {bubbles:true}));
    }
    trigger.addEventListener('click', () => menu.hidden ? open() : close(true));
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        open();
      } else if (event.key === 'Escape') close(true);
    });
    clear.addEventListener('click', () => {
      close();
      trigger.focus({preventScroll:true});
      choose('');
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.preventDefault(); close(true); return; }
      const index = options.indexOf(document.activeElement);
      let next;
      if (event.key === 'ArrowDown') next = Math.min(index + 1, options.length - 1);
      else if (event.key === 'ArrowUp') next = Math.max(index - 1, 0);
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = options.length - 1;
      else return;
      event.preventDefault();
      options[next].focus({preventScroll:true});
    });
    document.addEventListener('pointerdown', event => {
      if (!wrapper.contains(event.target)) close();
    });
    wrapper.addEventListener('focusout', event => {
      if (!wrapper.contains(event.relatedTarget)) close();
    });
    select.hidden = true;
    wrapper.classList.add('is-enhanced');
    wrapper.append(trigger, clear, menu);
    return { sync };
  }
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
    filter.value = activeTag;
    picker.sync();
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
  filter.addEventListener('change', () => { activeTag = filter.value; update(); });
  apply();
})();
