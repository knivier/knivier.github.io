(() => {
    const list = document.querySelector('#capabilities');
    for (const item of window.POPCORN_LANDING) {
        const row = document.createElement('li');
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        const title = document.createElement('strong');
        const text = document.createElement('span');
        const detail = document.createElement('p');
        title.textContent = item.title;
        text.textContent = item.summary;
        detail.textContent = item.detail;
        summary.append(title, text);
        details.append(summary, detail);
        row.append(details);
        list.append(row);
    }
})();
