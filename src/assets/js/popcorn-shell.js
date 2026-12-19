(() => {
    const site = window.POPCORN_SITE;
    const shell = document.querySelector('#site-shell');
    const current = shell.dataset.popcornPage;
    const local = key => site.pathPrefix + site.pages[key];
    function openReference() {
        const target = document.getElementById(location.hash.slice(1));
        if (target?.matches('details')) target.open = true;
    }
    window.addEventListener('hashchange', openReference);
    openReference();

    const home = shell.querySelector('.pop-home');
    home.href = local('landing');
    if (current === 'landing') home.setAttribute('aria-current', 'page');

    const nav = shell.querySelector('nav');
    nav.replaceChildren();
    for (const [key, label] of Object.entries(site.navigation)) {
        const link = document.createElement('a');
        link.textContent = label;
        link.href = key === 'portfolio' ? site.pathPrefix + site.portfolioHref : local(key);
        if (current === key) link.setAttribute('aria-current', 'page');
        nav.append(link);
    }
    document.querySelectorAll('[data-version]').forEach(el => {
        el.textContent = 'v' + site.version;
    });
    document.querySelectorAll('[data-external]').forEach(el => {
        el.href = site.external[el.dataset.external];
    });
    document.querySelectorAll('[data-popcorn-page-href]').forEach(el => {
        el.href = local(el.dataset.popcornPageHref);
    });
})();
