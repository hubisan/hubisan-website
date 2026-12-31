// Fix the gradient's geometry to the height of the collapsed layout.
// Opening a project extends the background but never rescales its colours.
(() => {
  function updateBackdrop() {
    const pieces = ['header','main','footer','.horizon']
      .map(selector => document.querySelector(selector))
      .filter(Boolean);
    const layoutHeight = pieces.reduce((sum, element) => sum + element.getBoundingClientRect().height, 0);
    let expandedHeight = 0;
    document.querySelectorAll('details').forEach(detail => {
      const summary = detail.querySelector('summary');
      const style = getComputedStyle(detail);
      const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      if (summary) expandedHeight += Math.max(0, detail.getBoundingClientRect().height - summary.getBoundingClientRect().height - borders);
    });
    const baseline = Math.max(window.innerHeight, layoutHeight - expandedHeight);
    document.body.style.setProperty('--backdrop-height', baseline.toFixed(2) + 'px');
  }
  window.addEventListener('resize', updateBackdrop, {passive:true});
  window.addEventListener('pageshow', updateBackdrop);
  document.fonts?.ready.then(updateBackdrop);
  updateBackdrop();
})();
