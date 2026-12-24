// Navigation for the Popcorn archive.
window.POPCORN_SITE = {
    /** Portfolio home (relative to each Popcorn HTML file at site root). */
    portfolioHref: "index.html",

    /** Internal Popcorn pages (filenames relative to site root). */
    pages: {
        landing: "popcorn.html",
        about: "aboutpopcorn.html",
        roadmap: "popcorn-roadmap.html",
        kernel: "popcorn-kernel.html",
        avalon: "avalonos.html",
    },

    navigation: {
        about: "About",
        roadmap: "History",
        kernel: "Kernel map",
        avalon: "AvalonOS",
        portfolio: "Portfolio ↗",
    },

    external: {
        repo: "https://github.com/knivier/Popcorn",
    },

    /**
     * If you move Popcorn under a subfolder (e.g. popcorn/index.html), set to "../"
     * and update `pages` paths accordingly so assets + nav still resolve.
     */
    pathPrefix: "",
};
