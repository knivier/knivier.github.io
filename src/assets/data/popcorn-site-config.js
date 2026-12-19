// Shared navigation, release and links. The source snapshot has its own version.
window.POPCORN_SITE = {
    version: "0.7",

    /** Portfolio home (relative to each Popcorn HTML file at site root). */
    portfolioHref: "index.html",

    /** Internal Popcorn pages (filenames relative to site root). */
    pages: {
        landing: "popcorn.html",
        about: "aboutpopcorn.html",
        roadmap: "popcorn-roadmap.html",
        kernel: "popcorn-kernel.html",
        source: "popcorn-source.html",
    },

    navigation: {
        about: "About",
        roadmap: "Roadmap",
        kernel: "Kernel map",
        source: "Code",
        portfolio: "Portfolio ↗",
    },

    external: {
        repo: "https://github.com/knivier/Popcorn",
        changelog: "https://github.com/knivier/Popcorn/blob/main/CHANGELOG.md",
    },

    /**
     * If you move Popcorn under a subfolder (e.g. popcorn/index.html), set to "../"
     * and update `pages` paths accordingly so assets + nav still resolve.
     */
    pathPrefix: "",
};
