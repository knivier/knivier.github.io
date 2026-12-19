const stories = document.querySelector('#stories');
const entries = [...stories.querySelectorAll('article')];
const years = [...document.querySelectorAll('.years a')];
const filters = document.querySelector('.filters');
const step = document.querySelector('.step');
const [previous, next] = step.querySelectorAll('button');
const mobile = matchMedia('(max-width: 740px), (max-height: 620px)');
let visible = entries;
let current;

const map = document.querySelector('.map');
const routes = map.querySelector('.routes');
const drawing = routes.querySelector('svg');
const tracks = [...map.querySelectorAll('.legend span')];
const stops = new Map();
const yearOf = item => item.querySelector('time').dateTime.slice(0,4);
for (const item of entries) {
  const link = document.createElement('a');
  link.href = '#' + item.id;
  link.dataset.track = item.dataset.track;
  link.textContent = item.querySelector('h2').textContent;
  const name = tracks.find(t => t.dataset.track === item.dataset.track).textContent;
  const status = item.querySelector('.when span').textContent;
  link.classList.toggle('ongoing', item.classList.contains('active'));
  const label = [link.textContent, name, yearOf(item), status];
  if (item.querySelector('.ai-mark')) label.push('See AI disclosure below');
  link.setAttribute('aria-label', label.join(', '));
  const badge = document.createElement('span');
  badge.textContent = status;
  link.append(badge);
  routes.append(link);
  stops.set(item, link);
}

// Each ongoing project gets a separate lane up to the present.
// Older projects travel farther left so their lines never cross newer ones.
function drawMap() {
  drawing.replaceChildren();
  drawing.setAttribute('viewBox', '0 0 120 ' + visible.length * 40);
  const active = visible.filter(item => item.classList.contains('active'));
  map.querySelector('.key strong').hidden = !active.length;
  for (const label of tracks) {
    label.hidden = !visible.some(item => item.dataset.track === label.dataset.track);
  }
  active.forEach((item, index) => {
    const x = 100 - (index + 1) * 92 / active.length;
    const y = visible.indexOf(item) * 40 + 20;
    const path = document.createElementNS(drawing.namespaceURI, 'path');
    path.dataset.track = item.dataset.track;
    path.setAttribute('d', [
      'M100', y, 'H', x+10, 'Q', x, y, x, y-10, 'V3',
      'M', x-5, 9, 'L', x, 2, 'L', x+5, 9
    ].join(' '));
    drawing.append(path);
  });
  let lastYear;
  for (const [item, link] of stops) {
    link.hidden = item.hidden;
    if (item.hidden) continue;
    const year = yearOf(item);
    link.dataset.year = year === lastYear ? '' : year;
    lastYear = year;
  }
}
function refresh() {
  const line = mobile.matches ? 145 : Math.max(145, innerHeight * .24);
  let selected = visible[0];
  for (const item of visible) {
    if (item.getBoundingClientRect().top <= line) selected = item;
  }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) selected = visible.at(-1);
  stories.style.setProperty('--progress', selected.offsetTop + 'px');
  if (selected === current) return;
  current?.classList.remove('current');
  current = selected;
  current.classList.add('current');
  const year = yearOf(current);
  for (const [item, link] of stops) {
    if (item === current) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
  for (const link of years) {
    if (link.textContent === year) link.setAttribute('aria-current','date');
    else link.removeAttribute('aria-current');
  }
  const i = visible.indexOf(current);
  previous.disabled = i === 0;
  next.disabled = i === visible.length - 1;
  document.querySelector('#position').textContent = (i+1) + ' / ' + visible.length + ' projects';
}
function filter(button) {
  const type = button.dataset.filter;
  for (const b of filters.children) b.setAttribute('aria-pressed', b === button);
  visible = entries.filter(item => {
    item.hidden = type !== 'all' && !item.classList.contains(type);
    return !item.hidden;
  });
  document.querySelector('.interlude').hidden = type !== 'all';
  for (const link of years) {
    const target = visible.find(item => item.querySelector('time').dateTime.startsWith(link.textContent));
    link.hidden = !target;
    if (target) link.href = '#' + target.id;
  }
  current?.classList.remove('current');
  current = null;
  drawMap();
  refresh();
}
filters.hidden = step.hidden = map.hidden = false;
drawMap();
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (location.hash) history.replaceState(null,'',location.pathname + location.search);
  filter(button);
});
function move(delta) {
  visible[visible.indexOf(current) + delta]?.scrollIntoView({block:'start'});
}
previous.onclick = () => move(-1);
next.onclick = () => move(1);
function restoreTarget() {
  const item = entries.find(entry => '#' + entry.id === location.hash);
  if (item?.hidden) {
    filter(filters.firstElementChild);
    item.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', restoreTarget);
window.addEventListener('resize', refresh);
window.addEventListener('scroll', refresh, {passive:true});
restoreTarget();
refresh();
