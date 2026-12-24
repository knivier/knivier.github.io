(() => {
  const board = document.querySelector('.processor');
  const toggle = document.querySelector('.board-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const projects = [
    ['', 'Kezar', 'iOS keyboard'],
    ['', 'Kailos', 'Day planner'],
    ['Activerse', 'Frontier', 'Rust / 3D'],
    ['Activerse', 'Origin', 'Java / 2D'],
    ['Personal', 'Portfolio', 'Web'],
    ['', 'AvalonOS', 'Operating system']
  ];
  let queue = [];
  let last = projects.at(-1);
  function pick() {
    if (!queue.length) {
      queue = [...projects];
      for (let i = queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [queue[i], queue[j]] = [queue[j], queue[i]];
      }
      if (queue.at(-1) === last) {
        [queue[0], queue[queue.length - 1]] = [last, queue[0]];
      }
    }
    last = queue.pop();
    return last;
  }

  const part = selector => board.querySelector('.' + selector);
  const traces = part('traces'), substrate = part('substrate'), lid = part('lid');
  const left = part('wall-left'), right = part('wall-right');
  // Project the three planes and their connecting edges at the same angle.
  function pose(t) {
    const tilt = (1 - t) * Math.acos(.68);
    const yaw = (1 - t) * 35;
    const depth = Math.sin(tilt) / Math.sin(Math.acos(.68));
    const plane = ' scale(1 ' + Math.cos(tilt) + ') rotate(' + yaw + ')';
    for (const [layer, height] of [[traces,32],[substrate,22],[lid,-20]]) {
      layer.setAttribute('transform', 'translate(0 ' + height * depth + ')' + plane);
    }
    const a = yaw * Math.PI / 180;
    const point = (x,y,z) => [
      x*Math.cos(a) - y*Math.sin(a),
      (x*Math.sin(a) + y*Math.cos(a))*Math.cos(tilt) + z*depth
    ].join(',');
    function wall(path, x, y) {
      path.setAttribute('d', 'M' + [point(x,y,-20),point(106,106,-20),
        point(106,106,22),point(x,y,22)].join('L') + 'Z');
    }
    wall(left,-106,106);
    wall(right,106,-106);
  }

  function pulse() {
    const [family, name, type] = pick();
    part('family').textContent = family;
    part('project-name').textContent = name;
    part('project-type').textContent = type;
    part('readout').animate([{opacity:0}, {opacity:1}], 350);
    part('signals').animate([
      {strokeDashoffset:'32', opacity:0},
      {strokeDashoffset:'0', opacity:1, offset:.12},
      {strokeDashoffset:'-205', opacity:1, offset:.72},
      {strokeDashoffset:'-405', opacity:0}
    ], 1750);
    part('boot').animate([{strokeDasharray:'0 160'}, {strokeDasharray:'160 160'}], 900);
    lid.animate([{filter:'drop-shadow(0 0 15px #ff976baa)'}, {}], 1150);
  }

  let paused = false, onscreen = true, frame, timer, start;
  function turn(now) {
    start ??= now;
    const t = Math.min(1, (now - start) / 1300);
    pose(t * t * (3 - 2*t));
    if (t < 1) frame = requestAnimationFrame(turn);
    else cycle();
  }
  function cycle() {
    pulse();
    timer = setTimeout(cycle, 4000);
  }
  function update() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    for (const animation of board.getAnimations({subtree:true})) animation.cancel();
    toggle.hidden = reduced.matches;
    if (reduced.matches || paused || document.hidden || !onscreen) {
      pose(1);
      return;
    }
    if (start === undefined) {
      pose(0);
      board.animate([{opacity:0}, {opacity:1}], 500);
      frame = requestAnimationFrame(turn);
    } else {
      pose(1);
      timer = setTimeout(cycle, 900);
    }
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-label', (paused ? 'Resume' : 'Pause') + ' project animation');
    toggle.querySelector('path').setAttribute('d', paused ? 'M3 2L14 8L3 14Z' : 'M4 2h3v12H4zM9 2h3v12H9z');
    update();
  });
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (onscreen === entry.isIntersecting) return;
      onscreen = entry.isIntersecting;
      update();
    }).observe(board);
  }
  update();
})();
