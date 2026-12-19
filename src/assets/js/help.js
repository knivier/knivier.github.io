(function () {
    const catalog = window.SITE_MAP;
    if (!catalog) {
        console.warn("SITE_MAP catalog missing");
        return;
    }

    const grid = document.getElementById("navigation-grid");
    const searchInput = document.getElementById("searchInput");
    const resultMeta = document.getElementById("search-meta");
    const filters = document.querySelector("#categories");
    const reset = document.querySelector("#reset");

    const entries = [...catalog.entries];
    const categories = catalog.categories;
    const params = new URLSearchParams(location.search);
    let active = categories.some(c => c.id === params.get("group")) ? params.get("group") : "all";
    searchInput.value = params.get("q") || "";

    function normalize(text) {
        return String(text || "")
            .toLowerCase()
            .normalize("NFKD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9/#.\s_-]+/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function tokenize(query) {
        return normalize(query).split(" ").filter(Boolean);
    }

    function haystack(entry) {
        return normalize([
            entry.title,
            entry.description,
            entry.href,
            entry.category,
            categories.find(c => c.id === entry.category)?.title,
            ["origin","frontier"].includes(entry.category) ? "Activerse wiki" : "",
            ...(entry.tags || []),
            entry.keywords || ""
        ].join(" "));
    }

    function scoreEntry(entry, tokens) {
        if (!tokens.length) return 1;
        const hay = haystack(entry);
        const title = normalize(entry.title);
        let score = 0;

        for (const token of tokens) {
            if (!hay.includes(token)) return 0;
            score += 1;
            if (title.startsWith(token)) score += 3;
            else if (title.includes(token)) score += 2;
            if ((entry.tags || []).some((tag) => normalize(tag).includes(token))) score += 1.5;
            if (normalize(entry.href).includes(token)) score += 1;
        }

        return score;
    }

    function pathToTitle(pathname) {
        const file = pathname.split("/").filter(Boolean).pop() || "Home";
        return file
            .replace(/\.html?$/i, "")
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    }

    function sitePathFromLoc(loc) {
        try {
            const url = new URL(loc);
            if (url.hostname !== "knivier.com") return null;
            let path = url.pathname.replace(/^\//, "");
            if (!path || path.endsWith("/")) path = path + "index.html";
            if (!path.endsWith(".html") && !path.includes(".")) path = path.replace(/\/?$/, "/index.html");
            return path.replace(/^\/+/, "");
        } catch {
            return null;
        }
    }

    function knownPaths() {
        return new Set(
            entries
                .filter((e) => !e.external && !/^https?:/i.test(e.href))
                .map((e) => e.href.split("#")[0].replace(/^\.\//, ""))
        );
    }

    async function mergeSitemapDiscoveries() {
        try {
            const res = await fetch("sitemap.xml", { cache: "no-store" });
            if (!res.ok) return;
            const xml = await res.text();
            const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
            const known = knownPaths();
            let added = 0;

            for (const loc of locs) {
                const path = sitePathFromLoc(loc);
                if (!path || known.has(path) || path === "index.html") continue;
                // index is already covered; skip roots mapped to index
                if (path === "" || path === "/") continue;
                known.add(path);
                entries.push({
                    title: pathToTitle(path),
                    href: path,
                    description: path,
                    category: "discovered",
                    tags: ["sitemap", "auto"]
                });
                added += 1;
            }

            if (added > 0) render();
        } catch {
            // Offline / file:// - catalog-only is fine
        }
    }

    const buttons = new Map();
    function node(tag, text) {
        const element = document.createElement(tag);
        if (text !== undefined) element.textContent = text;
        return element;
    }

    for (const category of [{id:"all", title:"All links"}, ...categories]) {
        const button = node("button", category.title);
        const count = node("span");
        button.append(count);
        button.onclick = () => {
            active = category.id;
            render();
            if (grid.getBoundingClientRect().top < 0) {
                document.querySelector(".heading").scrollIntoView();
            }
        };
        filters.append(button);
        buttons.set(category.id, {button,count});
    }

    function linkRow(entry) {
        const row = node("li");
        const link = node("a");
        const external = /^https?:/i.test(entry.href);
        link.href = entry.href;
        if (external) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
        const arrow = node("span",external ? "↗" : "→");
        arrow.setAttribute("aria-hidden","true");
        link.append(node("b",entry.title), arrow, node("p",entry.description));
        row.append(link);
        return row;
    }

    function render() {
        const query = searchInput.value.trim();
        const tokens = tokenize(query);
        const groups = new Map(categories.map(c => [c.id, []]));
        const matches = entries.map(entry => ({entry,score:scoreEntry(entry,tokens)}))
            .filter(row => row.score).sort((a,b) => b.score-a.score);
        for (const {entry} of matches) groups.get(entry.category).push(entry);
        for (const [id,{button,count}] of buttons) {
            button.hidden = id === "discovered" && !entries.some(e => e.category === id);
            button.setAttribute("aria-pressed",id === active);
            count.textContent = id === "all" ? matches.length : groups.get(id).length;
        }
        const total = active === "all" ? matches.length : groups.get(active).length;
        resultMeta.textContent = total ? total + (total === 1 ? " link" : " links") : "No links match this search.";
        reset.hidden = total > 0;
        grid.replaceChildren();
        const order = categories.filter(c => groups.get(c.id).length && (active === "all" || c.id === active));
        if (tokens.length) order.sort((a,b) => matches.findIndex(m => m.entry.category === a.id) - matches.findIndex(m => m.entry.category === b.id));
        for (const category of order) {
            const section = node("section");
            const heading = node("h2");
            if (category.icon) {
                const icon = node("img");
                icon.src = "src/images/" + category.icon;
                icon.width = icon.height = 34;
                icon.alt = "";
                heading.append(icon);
            }
            heading.append(category.title);
            const list = node("ul");
            for (const entry of groups.get(category.id)) list.append(linkRow(entry));
            section.append(heading, list);
            grid.append(section);
        }
        if (location.protocol !== "file:") {
            const url = new URL(location.href);
            if (query) url.searchParams.set("q",query);
            else url.searchParams.delete("q");
            if (active !== "all") url.searchParams.set("group",active);
            else url.searchParams.delete("group");
            history.replaceState(null,"",url);
        }
    }

    reset.onclick = () => {
        active = "all";
        searchInput.value = "";
        render();
        searchInput.focus();
    };
    searchInput.addEventListener("input",render);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") reset.click();
        if (event.key === "/" && !event.metaKey && !event.ctrlKey && document.activeElement !== searchInput) {
            event.preventDefault();
            searchInput.focus();
        }
    });
    render();
    mergeSitemapDiscoveries();
})();
