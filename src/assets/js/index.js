const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button === selected);
  }
  for (const item of document.querySelectorAll('.project')) {
    item.hidden = selected.textContent !== 'All' && !item.dataset.type.includes(selected.textContent);
  }
});

function showArchive() {
  if (location.hash === '#timeline') document.querySelector('#timeline').open = true;
}
showArchive();
window.addEventListener('hashchange', showArchive);

// Draw irregular elevation contours around two peaks.
const terrain = document.querySelector('#terrain');
for (const [x,y] of [[45,260],[550,40]]) {
  for (let r=12; r<328; r+=10) {
    const points = [];
    for (let i=0; i<120; i++) {
      const a = i*Math.PI/60;
      const d = r*(1+.13*Math.cos(3*a+r/80)+.05*Math.sin(6*a)+.03*Math.cos(9*a+r/36));
      points.push([x+d*Math.cos(a), y+d*Math.sin(a)-.4*d*Math.cos(a)]);
    }
    const line = document.createElementNS(terrain.namespaceURI,'polygon');
    line.setAttribute('points', points.join(' '));
    line.setAttribute('fill','none');
    line.setAttribute('stroke','#ffffff50');
    terrain.append(line);
  }
}

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.project, #experience .row, #about, #contact')
    .forEach(item => observer.observe(item));
}
