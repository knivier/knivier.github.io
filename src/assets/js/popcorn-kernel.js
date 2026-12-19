(() => {
    const routes = window.POPCORN_MAP;
    const icons = {
        build: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10',
        pc: 'M2 4h20v13H2z M12 17v4 M7 21h10',
        load: 'M12 2v13m-5-5 5 5 5-5 M4 15v6h16v-6',
        chip: 'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
        terminal: 'M2 4h20v16H2z M6 9l3 3-3 3m6 0h5',
        keys: 'M2 5h20v14H2z M6 9h1m4 0h1m4 0h1M6 12h1m4 0h1m4 0h1M8 15h8',
        queue: 'M3 4h18v5H3z M3 15h18v5H3z M7 6.5h1M7 17.5h1',
        clock: 'M12 2a10 10 0 1 1-.01 0 M12 6v6l4 2'
    };
    const map = document.querySelector('.diagram');
    const paths = map.querySelector('.paths');
    const steps = map.querySelector('#steps');
    const previous = map.querySelector('#previous');
    const next = map.querySelector('#next');
    let route, index;

    function show(i) {
        index = i;
        const [, label, description, technical] = route.steps[i];
        [...steps.children].forEach((li, n) => {
            li.classList.toggle('passed', n < i);
            li.firstElementChild.setAttribute('aria-current', n === i ? 'step' : 'false');
        });
        map.querySelector('#step-name').textContent = (i+1) + ' / ' + route.steps.length + ' · ' + label;
        map.querySelector('#step-description').textContent = description;
        map.querySelector('#technical p').textContent = technical;
        previous.disabled = i === 0;
        next.textContent = i === route.steps.length-1 ? 'Restart ↺' : 'Next →';
    }

    function choose(selected) {
        route = selected;
        [...paths.children].forEach((button, i) => button.setAttribute('aria-pressed', routes[i] === route));
        map.querySelector('#flow-heading').textContent = route.title;
        steps.replaceChildren();
        route.steps.forEach(([icon, label], n) => {
            const li = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[icon] + '"/></svg>';
            button.append(label);
            button.onclick = () => show(n);
            li.append(button);
            steps.append(li);
        });
        show(0);
    }
    routes.forEach(route => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = route.name;
        button.onclick = () => choose(route);
        paths.append(button);
    });
    previous.onclick = () => show(Math.max(index-1, 0));
    next.onclick = () => show((index+1) % route.steps.length);
    choose(routes[0]);
    map.hidden = false;
})();
