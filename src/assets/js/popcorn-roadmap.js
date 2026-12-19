(() => {
    const data = window.POPCORN_ROADMAP;
    const $ = id => document.getElementById(id);
    const key = 'popcorn:roadmap:' + data.updated;
    let tracking = false;
    let edits = {};
    let persistent = true;
    try {
        edits = JSON.parse(localStorage.getItem(key)) || {};
        tracking = Object.keys(edits).length > 0;
    } catch { persistent = false; }

    function element(tag, text) {
        const el = document.createElement(tag);
        el.textContent = text;
        return el;
    }
    function save() {
        try { localStorage.setItem(key, JSON.stringify(edits)); }
        catch { persistent = false; }
    }
    const stages = data.stages.map((stage, i) => {
        const panel = document.createElement('details');
        panel.id = stage.id;
        const summary = document.createElement('summary');
        const count = element('small', '');
        const bar = document.createElement('progress');
        bar.max = stage.tasks.length;
        bar.setAttribute('aria-label', stage.title);
        summary.append(element('span',stage.date),element('strong',stage.title),count,bar);
        panel.append(summary);
        const checks = stage.tasks.map(([id, title, published]) => {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.onchange = () => {
                if (input.checked === published) delete edits[id];
                else edits[id] = input.checked;
                save();
                update();
            };
            label.append(input,element('span',title));
            panel.append(label);
            return {input,id,published};
        });
        $('stages').append(panel);
        panel.open = location.hash === '#' + panel.id;
        return {panel,checks,count,bar};
    });
    function update() {
        $('edit').textContent = tracking ? 'View published status' : 'Track locally';
        $('edit').setAttribute('aria-pressed',tracking);
        $('export').hidden = $('reset').hidden = !tracking;
        $('notice').textContent = tracking
            ? 'Local checklist · ' + (persistent ? 'Changes stay in this browser.' : 'Changes last for this session only.')
            : 'Published status · ' + data.updated;
        let found = false;
        for (const {panel,checks,count,bar} of stages) {
            for (const {input,id,published} of checks) {
                input.checked = tracking ? (edits[id] ?? published) : published;
                input.disabled = !tracking;
            }
            const done = checks.filter(c => c.input.checked).length;
            const complete = done === checks.length;
            const current = !found && !complete;
            if (current) found = true;
            panel.classList.toggle('current',current);
            count.textContent = (complete ? 'Done' : current ? 'In progress' : 'Planned') + ' · ' + done + '/' + checks.length;
            bar.value = done;
        }
    }
    $('edit').onclick = () => { tracking = !tracking; update(); };
    $('reset').onclick = () => {
        if (!confirm('Replace your local checkmarks with the published status?')) return;
        edits = {};
        save();
        update();
    };
    $('export').onclick = () => {
        const copy = JSON.parse(JSON.stringify(data));
        for (const stage of copy.stages) {
            for (const task of stage.tasks) task[2] = edits[task[0]] ?? task[2];
        }
        const file = new Blob(['window.POPCORN_ROADMAP = ',JSON.stringify(copy,null,2),';\n'],{type:'text/javascript'});
        const a = document.createElement('a');
        a.href = URL.createObjectURL(file);
        a.download = 'popcorn-roadmap.js';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    update();
    if (!stages.some(s => s.panel.open)) {
        (stages.find(s => s.panel.classList.contains('current')) || stages[0]).panel.open = true;
    }
    for (const [date,title,description,release] of data.history) {
        const item = document.createElement('li');
        item.append(element('span',date),element('h3',title),element('p',description));
        if (release) item.append(element('small',release));
        $('milestones').append(item);
    }
})();
