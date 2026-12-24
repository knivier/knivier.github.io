(() => {
    const data = window.POPCORN_ROADMAP;
    const $ = id => document.getElementById(id);
    function element(tag, text) {
        const el = document.createElement(tag);
        el.textContent = text;
        return el;
    }
    for (const [date,title,description,release] of data.history) {
        const item = document.createElement('li');
        item.append(element('span',date),element('h3',title),element('p',description));
        if (release) item.append(element('small',release));
        $('milestones').append(item);
    }
})();
