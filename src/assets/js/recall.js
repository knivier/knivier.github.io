(() => {
  const archives = window.SITE_RECALL;
  const sites = document.querySelectorAll('.sites a');
  let site, editions, cards, last;
  const $ = selector => document.querySelector(selector);
  const rail = $('#rail input');
  const historyView = $('#strip');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compare = $('#compare');
  const picker = $('select');
  const play = $('#play');

  const colors = {
    portfolio: ['#586983', '#594568', '#424456', '#433695', '#203e83', '#743c34'],
    popcorn: ['#125041', '#176159', '#145341'],
    activerse: ['#514473', '#472482', '#364b97', '#50358d']
  };
  const date = (edition, day = true, short = false) => new Date(edition.date + 'T12:00:00').toLocaleDateString('en-US', {
    day: day ? 'numeric' : undefined, month: day && !short ? 'long' : 'short', year: 'numeric'
  });
  const label = edition => date(edition, false) + ' · ' + edition.title;
  let current;
  let timer;

  function fit(screen) {
    if (!screen.clientWidth) return;
    const phone = document.body.classList.contains('phone') && screen.closest('.pane');
    const width = phone ? 390 : 1280;
    const scale = screen.clientWidth / width;
    for (const frame of screen.children) {
      frame.width = width;
      frame.height = Math.ceil(screen.clientHeight / scale);
      frame.style.transform = 'scale(' + scale + ')';
    }
  }

  const observer = new ResizeObserver(entries => entries.forEach(entry => fit(entry.target)));
  function mount(screen, edition, miniature = false, direction = 1) {
    // Keep visited pages mounted so returning to a date preserves its scroll position.
    if (!miniature) {
      screen.dataset.commit = edition.commit;
      const cached = Array.from(screen.children).find(item => item.dataset.commit === edition.commit);
      if (cached) {
        if (cached.className !== 'pending') reveal(screen, cached, direction);
        return;
      }
    }
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', '');
    frame.title = label(edition);
    if (miniature) {
      frame.tabIndex = -1;
      frame.setAttribute('aria-hidden', 'true');
      frame.setAttribute('scrolling', 'no');
    } else {
      frame.dataset.commit = edition.commit;
      frame.inert = true;
      frame.className = 'pending';
      frame.onload = () => {
        frame.className = 'parked';
        if (frame.isConnected && screen.dataset.commit === edition.commit) {
          reveal(screen, frame, direction);
        }
      };
    }
    frame.srcdoc = edition.html.replace(/recall-image:([a-f0-9]+)/g,
      (_, blob) => window.SITE_RECALL_IMAGES[blob]);
    screen.append(frame);
    fit(screen);
    observer.observe(screen);
  }

  function reveal(screen, active, direction) {
    for (const frame of screen.children) {
      if (frame.className === 'pending') continue;
      frame.inert = frame !== active;
      frame.className = frame === active ? 'arriving' : 'parked';
    }
    active.style.setProperty('--offset', direction * 28 + 'px');
  }

  function switchSite(link) {
    stop();
    observer.disconnect();
    site = link.dataset.site;
    editions = archives[site];
    last = editions.length - 1;
    current = undefined;
    document.body.dataset.site = site;
    for (const item of sites) {
      if (item === link) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
    $('.back').href = site === 'portfolio' ? 'index.html' : site + '.html';
    $('.back').setAttribute('aria-label', 'Visit the live ' + link.textContent + ' site');
    document.title = 'Site Recall | ' + link.textContent;
    $('.history').style.setProperty('--count', editions.length);
    rail.max = last;
    $('#film').replaceChildren();
    picker.replaceChildren();
    // Never compare a project against a different website, even for shared commits.
    $('#selected .screen').replaceChildren();
    const reference = $('#reference .screen');
    reference.replaceChildren();
    delete reference.dataset.commit;
    cards = editions.map(makeCard);
  }

  function makeCard(edition, i) {
    const card = document.createElement('button');
    card.className = 'frame';
    card.title = label(edition);
    card.setAttribute('aria-label', date(edition) + ', ' + edition.title);
    const screen = document.createElement('span');
    screen.className = 'screen';
    const sameMonth = editions.some(other => other !== edition && other.date.slice(0, 7) === edition.date.slice(0, 7));
    card.append(screen, date(edition, sameMonth, true));
    $('#film').append(card);
    mount(screen, edition, true);
    card.onclick = () => choose(i);
    picker.add(new Option(label(edition), i));
    return card;
  }

  function center(smooth = false, index = current) {
    const box = cards[index].getBoundingClientRect();
    const left = historyView.scrollLeft + box.left + box.width / 2
      - historyView.getBoundingClientRect().left - historyView.clientWidth / 2;
    historyView.scrollTo({ left, behavior: smooth === true && !reduced.matches ? 'smooth' : 'auto' });
  }

  function showReference() {
    if ($('#reference').hidden) return;
    if (+picker.value === current) picker.value = current === 0 ? last : 0;
    const edition = editions[picker.value];
    const screen = $('#reference .screen');
    if (screen.dataset.commit !== edition.commit) mount(screen, edition);
  }

  function indicate(index) {
    const edition = editions[index];
    rail.setAttribute('aria-valuetext', date(edition) + ', ' + edition.title);
    cards.forEach((card, i) => {
      if (i === index) card.setAttribute('aria-current', 'true');
      else card.removeAttribute('aria-current');
    });
    $('time').textContent = date(edition);
    $('time').dateTime = edition.date;
    $('h2').textContent = edition.title;
  }

  function show(index, scroll = true) {
    if (index < 0 || index > last || index === current) return;
    const initial = current === undefined;
    const direction = index < current ? -1 : 1;
    current = index;
    const edition = editions[index];
    rail.value = index;
    indicate(index);
    Array.from(picker.options).forEach((option, i) => { option.disabled = i === index; });
    $('#story').textContent = edition.caption;
    $('#current-label').textContent = label(edition);
    $('#source').href = 'https://github.com/knivier/knivier.github.io/commit/' + edition.commit;
    $('#source').textContent = 'GitHub · ' + edition.commit.slice(0, 7) + ' ↗';
    $('#prev').disabled = index === 0;
    $('#next').disabled = index === last;
    document.body.style.setProperty('--glow', colors[site][index % colors[site].length]);
    mount($('#selected .screen'), edition, false, direction);
    showReference();
    if (!initial && !reduced.matches) {
      for (const node of [$('.selection'), $('#story')]) {
        node.getAnimations().forEach(animation => animation.cancel());
        node.animate([{ opacity: 0.35, transform: 'translateX(' + direction * 10 + 'px)' },
          { opacity: 1, transform: 'translateX(0)' }], { duration: 280, easing: 'ease-out' });
      }
    }
    if (scroll) center(!initial);
    const hash = '#' + site + '/' + edition.commit.slice(0, 7);
    // Returning to a menu resumes the last edition viewed in that archive.
    $('.sites [aria-current]').href = hash;
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
    play.classList.remove('playing');
    play.setAttribute('aria-label', play.title = 'Play history');
  }
  function choose(index, scroll) {
    stop();
    show(index, scroll);
  }
  play.onclick = () => {
    if (timer) return stop();
    if (current === last) show(0);
    play.classList.add('playing');
    play.setAttribute('aria-label', play.title = 'Pause history');
    timer = setInterval(() => {
      show(current + 1);
      if (current === last) stop();
    }, 4500);
  };
  // Input tracks the thumb. Only a committed change can touch the URL or either preview.
  rail.onpointerdown = stop;
  rail.oninput = () => {
    stop();
    const index = +rail.value;
    indicate(index);
    center(false, index);
  };
  rail.onchange = () => choose(+rail.value);
  rail.onpointercancel = () => {
    rail.value = current;
    indicate(current);
    center();
  };
  $('#prev').onclick = () => choose(current - 1);
  $('#next').onclick = () => choose(current + 1);
  picker.onchange = showReference;
  compare.onclick = () => {
    stop();
    const active = $('#reference').hidden;
    $('#reference').hidden = $('#current-label').hidden = !active;
    compare.setAttribute('aria-pressed', active);
    showReference();
  };
  const mobile = $('#mobile');
  function setPhone(active) {
    document.body.classList.toggle('phone', active);
    mobile.setAttribute('aria-pressed', active);
    document.querySelectorAll('.pane .screen').forEach(fit);
  }
  const compact = matchMedia('(max-width: 760px)');
  setPhone(compact.matches);
  compact.addEventListener('change', event => setPhone(event.matches));
  mobile.onclick = () => setPhone(!document.body.classList.contains('phone'));
  const expand = $('#expand');
  expand.onclick = () => {
    const expanded = document.body.classList.toggle('expanded');
    expand.setAttribute('aria-label', expand.title = expanded ? 'Exit expanded view' : 'Expand preview');
    if (!expanded) center();
  };
  document.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'Escape' && document.body.classList.contains('expanded')) expand.click();
    if (event.target === picker || event.target === rail) return;
    const keys = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last };
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      choose(keys[event.key]);
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('blur', stop);
  window.addEventListener('resize', center);
  function restore() {
    const [name, revision] = location.hash.slice(1).split('/');
    const link = Array.from(sites).find(item => item.dataset.site === name) || sites[0];
    if (site !== link.dataset.site) switchSite(link);
    // Original portfolio bookmarks used only the short commit hash.
    const index = editions.findIndex(item => item.commit.slice(0, 7) === (revision || name));
    choose(index < 0 ? last : index);
  }
  window.addEventListener('hashchange', restore);
  restore();
})();
