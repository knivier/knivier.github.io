/**
 * Site map catalog - single place to add/edit pages for help.html.
 * Search indexes title, description, href, tags, and keywords automatically.
 * Entries also merge with sitemap.xml at runtime for any URLs not listed here.
 */
window.SITE_MAP = {
    categories: [
        { id: "home", title: "Portfolio" },
        { id: "kailos", title: "Kailos", icon: "kailos-icon.png" },
        { id: "kezar", title: "Kezar", icon: "kezar-icon.png" },
        { id: "popcorn", title: "Popcorn", icon: "popcorn.svg" },
        { id: "activerse", title: "Activerse", icon: "activerse-logo.png" },
        { id: "origin", title: "Origin guides" },
        { id: "frontier", title: "Frontier guides" },
        { id: "timeline", title: "Project stories" },
        { id: "external", title: "Projects & profiles" },
        { id: "tools", title: "Tools" },
        { id: "discovered", title: "Other pages" }
    ],
    entries: [
        // Home
        {
            title: "Site Recall", href: "recall.html", category: "home",
            description: "Rewind and compare past versions of the portfolio, Popcorn and Activerse websites.",
            tags: ["history", "archive", "redesigns", "snapshots"]
        },
        {
            title: "Home",
            href: "index.html",
            description: "Primary Projects, experience, project archive, about, and contact.",
            category: "home",
            tags: ["knivier", "agniva", "portfolio", "main"]
        },
        {
            title: "Site map",
            href: "help.html",
            description: "Search the directory of pages and resources.",
            category: "home",
            tags: ["sitemap", "help", "navigation"]
        },
        {
            title: "Terms of service",
            href: "tos-ssp.html",
            description: "Software licenses, data protection and liability.",
            category: "home",
            tags: ["legal", "tos", "ssp", "terms", "license", "privacy"]
        },
        {
            title: "About me",
            href: "index.html#about",
            description: "Jump to About - University of Michigan, Computer Engineering BSE.",
            category: "home",
            tags: ["about", "umich", "ann arbor"]
        },
        {
            title: "Experience",
            href: "index.html#experience",
            description: "Product management, engineering, and research.",
            category: "home",
            tags: ["product", "research"]
        },
        {
            title: "Technical skills",
            href: "index.html#skills",
            description: "Embedded systems, systems programming, and languages.",
            category: "home",
            tags: ["skills"]
        },
        {
            title: "Primary Projects",
            href: "index.html#projects",
            description: "Popcorn, Kailos, SkyCell, and Kezar.",
            category: "home",
            tags: ["projects", "featured"]
        },
        {
            title: "Personal Project Timeline",
            href: "timeline.html",
            description: "Explore projects by year, from Kezar back to PalBot.",
            category: "home",
            tags: ["timeline", "projects", "hackathons"]
        },
        {
            title: "Project archive",
            href: "index.html#timeline",
            description: "Projects with links to repos and external sites.",
            category: "home",
            tags: ["timeline"]
        },
        {
            title: "Contact",
            href: "index.html#contact",
            description: "Knivier email contacts, GitHub, YouTube, and SSP terms.",
            category: "home",
            tags: ["contact", "email", "bugs", "help", "enquiry", "legal"]
        },

        { title: "Kailos", href: "https://getkailos.com/", category: "kailos", description: "A closed-source student planner built around the time each task takes." },
        { title: "Download Kailos", href: "https://getkailos.com/#download", category: "kailos", description: "Choose your device and get the app." },
        { title: "Features", href: "https://getkailos.com/#features", category: "kailos", description: "An overview of the planning tools." },
        { title: "Calendar", href: "https://getkailos.com/#calendar", category: "kailos", description: "See how tasks fit into a day." },
        { title: "Import coursework", href: "https://getkailos.com/#imports", category: "kailos", description: "Bring in deadlines from a school calendar." },
        { title: "U-M Canvas guide", href: "https://getkailos.com/#umich", category: "kailos", description: "Plan University of Michigan assignments." },
        { title: "Project planning", href: "https://getkailos.com/#projects", category: "kailos", description: "Split larger projects into daily sessions." },
        { title: "Kailos on iPhone", href: "https://getkailos.com/#iphone", category: "kailos", description: "Explore the mobile app." },
        { title: "Device sync", href: "https://getkailos.com/#sync", category: "kailos", description: "Keep tasks in sync across devices." },
        { title: "Themes", href: "https://getkailos.com/#themes", category: "kailos", description: "Personalize the look of the planner." },
        { title: "Why Kailos", href: "https://getkailos.com/#why", category: "kailos", description: "What inspired the planner." },
        { title: "Made at Michigan", href: "https://getkailos.com/#made", category: "kailos", description: "How students helped test Kailos." },
        { title: "Frequently asked questions", href: "https://getkailos.com/#faq", category: "kailos", description: "Find answers about using Kailos." },
        { title: "Release notes", href: "https://getkailos.com/changelog.html", category: "kailos", description: "See what changed in each release." },
        { title: "Privacy policy", href: "https://getkailos.com/privacy.html", category: "kailos", description: "How Kailos handles your data." },
        { title: "Terms of service", href: "https://getkailos.com/terms.html", category: "kailos", description: "Terms for using Kailos." },
        { title: "Apple App Store", href: "https://apps.apple.com/us/app/kailos/id6828101731", category: "kailos", description: "Kailos for iPhone." },
        { title: "Microsoft Store", href: "https://apps.microsoft.com/store/detail/9P3S0FR7DPVJ?cid=DevShareMCLPCS", category: "kailos", description: "Kailos for Windows." },
        { title: "Kezar", href: "kezar.html", category: "kezar", description: "A closed-source adaptive keyboard for iPhone." },
        { title: "Keyboard features", href: "kezar.html#features", category: "kezar", description: "Explore typing and personalization." },
        { title: "Get support", href: "kezar.html#support", category: "kezar", description: "Ask a question or report a bug." },
        { title: "Privacy policy", href: "kezar-privacy.html", category: "kezar", description: "How Kezar handles your data." },
        { title: "On-device data", href: "kezar-privacy.html#on-iphone", category: "kezar", description: "What stays on your iPhone." },
        { title: "Account data", href: "kezar-privacy.html#account", category: "kezar", description: "What changes when you sign in." },
        { title: "Typing statistics", href: "kezar-privacy.html#percentiles", category: "kezar", description: "How typing speed comparisons work." },
        { title: "GIFs", href: "kezar-privacy.html#gifs", category: "kezar", description: "Privacy when searching for GIFs." },
        { title: "Full Access", href: "kezar-privacy.html#full-access", category: "kezar", description: "What the keyboard permission allows." },
        { title: "Delete your data", href: "kezar-privacy.html#deleting", category: "kezar", description: "Remove your account and saved data." },
        { title: "Popcorn 0.8 · The Communications Update", href: "popcorn.html#release", category: "popcorn", description: "Wi-Fi, TCP/IP, isolated programs and the PDFS file system." },
        { title: "Run Popcorn", href: "aboutpopcorn.html#build", category: "popcorn", description: "Build and launch Popcorn in QEMU." },
        { title: "Roadmap", href: "popcorn-roadmap.html", category: "popcorn", description: "Completed milestones, current work and estimated dates." },
        { title: "Release notes", href: "https://github.com/knivier/Popcorn/releases/tag/0.8", category: "popcorn", description: "Read the Popcorn 0.8 release notes." },
        { title: "Activerse Origin", href: "activerse.html#origin", category: "activerse", description: "2D game development in Java." },
        { title: "Activerse Frontier", href: "activerse.html#frontier", category: "activerse", description: "3D framework built with Rust." },
        { title: "Origin releases", href: "https://github.com/knivier/Activerse/releases", category: "activerse", description: "Downloads and version history." },
        { title: "Kezar", href: "timeline.html#kezar", category: "timeline", description: "2026 · iOS · Machine learning · Closed source" },
        { title: "Kailos", href: "timeline.html#kailos", category: "timeline", description: "2026 · Product development · Closed source" },
        { title: "Activerse Frontier", href: "timeline.html#frontier", category: "timeline", description: "2026 · Rust · 3D engine" },
        { title: "Kinera", href: "timeline.html#kinera", category: "timeline", description: "2026 · SpartaHack 11 · Computer vision" },
        { title: "SkyCell", href: "timeline.html#skycell", category: "timeline", description: "2025 · Apex Hackathon · Radio hardware" },
        { title: "WizViz", href: "timeline.html#wizviz", category: "timeline", description: "2025 · SpartaHack X · OpenCV" },
        { title: "Popcorn", href: "timeline.html#popcorn", category: "timeline", description: "2025 · x86-64 · Kernel development" },
        { title: "Gravience", href: "timeline.html#gravience", category: "timeline", description: "2025 · Cybersecurity · VBScript" },
        { title: "Activerse Origin", href: "timeline.html#origin", category: "timeline", description: "2024 · Java · 2D engine" },
        { title: "Personal portfolio", href: "timeline.html#portfolio", category: "timeline", description: "2024 · Web development" },
        { title: "Troll Game", href: "timeline.html#troll-game", category: "timeline", description: "2024 · AP Computer Science A" },
        { title: "SpartaBest", href: "timeline.html#spartabest", category: "timeline", description: "2023 · SpartaHack 8" },
        { title: "PalBot", href: "timeline.html#palbot", category: "timeline", description: "2019 · Python · Discord" },
        { title: "AI disclosure", href: "timeline.html#ai-note", category: "home", description: "How I use AI in personal projects." },
        { title: "Portfolio source", href: "https://github.com/knivier/knivier.github.io", category: "external", description: "Source code for this site." },
        { title: "Buy me a coffee", href: "https://buymeacoffee.com/knivier", category: "external", description: "Support my work." },
        // Popcorn
        {
            title: "Popcorn home",
            href: "popcorn.html",
            description: "See what Popcorn can do and explore how it works.",
            category: "popcorn",
            tags: ["kernel", "os", "qemu", "bugs", "contact"]
        },
        {
            title: "Popcorn - report bugs",
            href: "popcorn.html#contact",
            description: "Report Popcorn and other Knivier-branded bugs.",
            category: "popcorn",
            tags: ["contact", "bugs", "email"]
        },
        {
            title: "About Popcorn",
            href: "aboutpopcorn.html",
            description: "Why I built it and how to run it in a virtual machine.",
            category: "popcorn",
            tags: ["about"]
        },
        {
            title: "Kernel map",
            href: "popcorn-kernel.html",
            description: "Follow startup, keyboard input, timer ticks and system calls.",
            category: "popcorn",
            tags: ["boot", "vmm", "scheduler"]
        },
        {
            title: "Source catalog",
            href: "popcorn-source.html",
            description: "Explore an earlier snapshot of the kernel file by file.",
            category: "popcorn",
            tags: ["source", "catalog", "graph"]
        },
        {
            title: "Popcorn on GitHub",
            href: "https://github.com/knivier/Popcorn",
            description: "Kernel source repository.",
            category: "popcorn",
            tags: ["github", "repo"],
            external: true
        },

        // Activerse
        {
            title: "Activerse home",
            href: "activerse.html",
            description: "Main product / engine overview page.",
            category: "activerse",
            tags: ["java", "game engine"]
        },
        {
            title: "Activerse - report bugs",
            href: "activerse.html#contact",
            description: "Report Activerse and other Knivier-branded bugs.",
            category: "activerse",
            tags: ["contact", "bugs", "email"]
        },
        {
            title: "Version log",
            href: "actversions.html",
            description: "Release and version history for Activerse (latest: v1.4.2).",
            category: "activerse",
            tags: ["changelog", "versions"]
        },
        {
            title: "API documentation (JavaDoc)",
            href: "Activerse/index.html",
            description: "Published ActiverseEngine and ActiverseUtils API docs for v1.4.2.",
            category: "activerse",
            tags: ["javadoc", "api", "docs"]
        },
        {
            title: "Activerse Wiki home",
            href: "wiki.html",
            description: "Hub for Activerse documentation: choose Origin (2D) or Frontier (3D).",
            category: "activerse",
            tags: ["wiki"]
        },
        {
            title: "Activerse Origin Wiki",
            href: "ActiWiki/wiki.html",
            description: "Chapter 0: v1.4.2 overview, layout, and how to run Main.java.",
            category: "activerse",
            tags: ["wiki", "origin"]
        },
        {
            title: "Activerse Frontier Wiki",
            href: "AUWIKI/wiki.html",
            description: "3D engine overview: worlds, clock, input, physics, and sample games.",
            category: "activerse",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Developers Insider Release 2",
            href: "Activerse%20Developers%20Insider%20Release%202.pdf",
            description: "v1.4.2 architecture brief (PDF): monotonic clock, interpolation, packages, version lineage.",
            category: "activerse",
            tags: ["wiki", "docs", "insider"]
        },
        {
            title: "1. Your first world",
            href: "ActiWiki/chapter1.html",
            description: "Create a Player, a World, and start it from Main.",
            category: "origin",
            tags: ["wiki", "chapter", "origin"]
        },
        {
            title: "2. Settings and logs",
            href: "ActiWiki/chapter2.html",
            description: "Activerse.properties, debug overlay, and logs.log.",
            category: "origin",
            tags: ["wiki", "chapter", "origin"]
        },
        {
            title: "3. Error codes",
            href: "ActiWiki/chapter3.html",
            description: "ACEHS error codes for Engine and Utils.",
            category: "origin",
            tags: ["wiki", "chapter", "origin"]
        },
        {
            title: "4. Images and sound",
            href: "ActiWiki/chapter4.html",
            description: "Images, WAV sound, and where asset files live.",
            category: "origin",
            tags: ["wiki", "chapter", "origin"]
        },
        {
            title: "5. Collision and scoring",
            href: "ActiWiki/chapter5.html",
            description: "Other actors, collision, collecting items, and a score.",
            category: "origin",
            tags: ["wiki", "chapter", "origin"]
        },
        {
            title: "6. Camera and tools",
            href: "ActiWiki/chapter6.html",
            description: "v1.4.2 toolkit: Camera, interpolation, ResourcePaths, utils.",
            category: "origin",
            tags: ["wiki", "chapter", "origin"]
        },
        {
            title: "A world",
            href: "AUWIKI/world.html",
            description: "Subclass World and Actor in Activerse Frontier; start from cgame.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "The clock",
            href: "AUWIKI/clock.html",
            description: "Monotonic clock, frame timing, body step, and gameplay ticks.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Input",
            href: "AUWIKI/input.html",
            description: "Stamped input ring, look deltas, key edges, and InputMap bindings.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Physics",
            href: "AUWIKI/physics.html",
            description: "Player body, Java parity, and the 1 ms Rust integrator.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Drawing",
            href: "AUWIKI/drawing.html",
            description: "Chunk meshes, UI, audio, and the player avatar.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Games",
            href: "AUWIKI/games.html",
            description: "Sandbox, OptiShoot, and how sample games sit in cgame.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Native core",
            href: "AUWIKI/native.html",
            description: "activerse_core Rust library and the FFM Java bridge.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },
        {
            title: "Config",
            href: "AUWIKI/config.html",
            description: "Activerse.toml, settings.ini, and world saves.",
            category: "frontier",
            tags: ["wiki", "frontier"]
        },

        // Tools
        {
            title: "Graduation countdown",
            href: "countdown.html",
            description: "University of Michigan Class of 2030, academic breaks and final exams.",
            category: "tools",
            tags: ["countdown", "calendar"]
        },

        // External
        {
            title: "GitHub - knivier",
            href: "https://github.com/knivier",
            description: "Main profile; most projects live here.",
            category: "external",
            tags: ["github", "profile"],
            external: true
        },
        {
            title: "Kinera",
            href: "https://github.com/knivier/Kinera",
            description: "Form grading / CV project (Spartahack 11).",
            category: "external",
            tags: ["github", "cv", "hackathon"],
            external: true
        },
        {
            title: "SkyCell",
            href: "https://github.com/knivier/SkyCell",
            description: "Disaster-relief communications (Apex Hackathon).",
            category: "external",
            tags: ["github", "hackathon"],
            external: true
        },
        {
            title: "WizViz",
            href: "https://github.com/knivier/WizViz",
            description: "Computer-vision wizard game (Spartahack X).",
            category: "external",
            tags: ["github", "game", "cv"],
            external: true
        },
        {
            title: "DockyMe",
            href: "https://github.com/knivier/DockyMe",
            description: "USB device logging utility.",
            category: "external",
            tags: ["github", "usb"],
            external: true
        },
        {
            title: "PiHi CompSci",
            href: "https://pihicompsci.org",
            description: "High school coding club site.",
            category: "external",
            tags: ["external", "club"],
            external: true
        },
        {
            title: "Troll Game",
            href: "https://github.com/knivier/trollgame",
            description: "A text adventure built for my Java class.",
            category: "external",
            tags: ["github", "game"],
            external: true
        },
        {
            title: "PalBot",
            href: "https://github.com/knivier/PalBot",
            description: "My first Python Discord bot.",
            category: "external",
            tags: ["github", "discord", "bot"],
            external: true
        },
        {
            title: "EduSpire",
            href: "https://eduspire.pages.dev/",
            description: "Spartahack 8 project (hosted on Pages).",
            category: "external",
            tags: ["hackathon", "pages"],
            external: true
        },
        {
            title: "YouTube",
            href: "https://www.youtube.com/@Knivier",
            description: "Channel link from the home page.",
            category: "external",
            tags: ["youtube", "social"],
            external: true
        }
    ]
};
