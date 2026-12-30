(() => {
  const canvas = document.querySelector('#logo-art');
  const ctx = canvas.getContext('2d');
  const W=640,H=700,S=420,x0=88,y0=16,L=S*166/128;
  const source=document.createElement('canvas');source.width=W;source.height=H;
  const c=source.getContext('2d');
  c.save();c.translate(x0,y0);c.scale(S/128,S/128);c.fillStyle='#e5a371';
  c.fill(new Path2D('M0 0 45 80H65L68 86H4L48 166H0Z'));
  c.fill(new Path2D('M128 166 83 86H68L65 80H124L80 0H128Z'));
  c.restore();
  const data=c.getImageData(0,0,W,H).data;
  const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
  const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
  const sample=(x,y)=>{
    if(x<0||y<0||x>=W-1||y>=H-1)return 0;
    const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,at=(a,b)=>data[(b*W+a)*4+3]/255;
    return (at(a,b)*(1-u)+at(a+1,b)*u)*(1-v)+(at(a,b+1)*(1-u)+at(a+1,b+1)*u)*v;
  };
  function render(){
    const out=ctx.createImageData(W,H), pixels=out.data;
    for(let y=0;y<H;y++){
      const p=clamp((y-y0)/L,0,1.3);
      const baseOpacity=.46*(1-smooth(.12,1.13,p));
      for(let x=0;x<W;x++){
        let sx=x,sy=y,light=1,secondary=0,secondX=0,secondY=0,shine=0;
          // Angled facets produce a split outline and a narrow highlight.
          const g=.08+.92*smooth(.10,.83,p);
          const u=(x+y*.065)/14, f=u-Math.floor(u);
          const facet=f<.5?f*4-1:3-f*4;
          const step=Math.floor(u);
          sx+=g*(facet*17+(step%2?4:-4));
          sy+=g*(facet*15+7*Math.sin(y*.036));
          const seam=Math.exp(-Math.pow((f-.13)/.085,2));
          light=1-g*(.22+.61*Math.pow((1+Math.sin(f*Math.PI*2))/2,2.1));
          shine=g*seam*.75;
          secondary=.20*g;secondX=8*g;secondY=-3*g;
        const coverage=secondary===0?sample(sx,sy):(1-secondary)*sample(sx,sy)+secondary*sample(sx+secondX,sy+secondY);
        const a=coverage*baseOpacity*clamp(light+shine*.23,.08,1);
        const i=(y*W+x)*4;pixels[i]=229+Math.round(17*shine);pixels[i+1]=163+Math.round(35*shine);pixels[i+2]=113+Math.round(45*shine);pixels[i+3]=Math.round(a*255);
      }
    }
    ctx.putImageData(out,0,0);
  }
  render();
})();

// The canvas is drawn once; scrolling adjusts only the decorative H.
(() => {
  const header = document.querySelector('header');
  if (!header) return;
  const compact = window.matchMedia('(max-width: 760px)');
  let frame = null;

  function update() {
    frame = null;
    const scroll = Math.max(0, window.scrollY);
    const logo = scroll * (compact.matches ? 0.09 : 0.15);
    header.style.setProperty('--logo-parallax', logo.toFixed(2) + 'px');
  }

  function schedule() {
    if (frame === null) frame = window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('pageshow', schedule);
  compact.addEventListener('change', schedule);
  update();
})();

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

// Native details semantics, with a 300 ms height animation in browsers with WAAPI.
(() => {
  document.querySelectorAll('details').forEach(detail => {
    const summary = detail.querySelector('summary');
    const content = detail.querySelector('.project-description');
    if (!summary || !content || typeof content.animate !== 'function') return;
    let active = null;

    summary.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0) return;
      event.preventDefault();
      const opening = active ? !active.opening : !detail.open;
      const start = detail.open ? content.getBoundingClientRect().height : 0;
      if (active) {
        active.animation.cancel();
        active = null;
      }
      if (opening) detail.open = true;
      const end = opening ? content.getBoundingClientRect().height : 0;
      content.style.overflow = 'hidden';
      const animation = content.animate(
        [{height: start + 'px'}, {height: end + 'px'}],
        {duration:300, easing:'ease-out', fill:'both'}
      );
      active = {animation, opening};
      animation.onfinish = () => {
        if (active?.animation !== animation) return;
        detail.open = opening;
        active = null;
        animation.cancel();
        content.style.removeProperty('overflow');
      };
    });
  });
})();
