"""Rebuild the static homepage archive from reviewed Git commits."""
from base64 import b64encode
from hashlib import sha256
from html import escape
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IMAGE_TYPES = {'.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml'}
# Revision, edition name, caption, rendering compatibility mode
PORTFOLIO = [
    ('d181a87', 'The first homepage', 'I started with Dimension by HTML5 UP. Four tabs held the whole site.', 'main'),
    ('d54ee7a', 'Making it mine', 'I kept the template and gave it a new backdrop and custom section artwork.', 'template'),
    ('1c1edc0', 'Built from scratch', 'The tabs gave way to a scrolling page, a skill tree and a coding journey written like source code.', 'utilities'),
    ('3109cc4', 'A change of direction', 'Embedded systems and OS development took over the headline. I added a portrait and stats.', 'utilities'),
    ('5b178d8', 'A shorter tour', 'I trimmed the coding section and put Popcorn 0.6 in the announcement bar.', 'utilities'),
    ('8f46321', 'Inside the processor', 'I led with my name and a custom processor illustration, then put four primary projects front and center.', 'native'),
]

EDITIONS = {
    'portfolio': PORTFOLIO,
    'popcorn': [
        ('8f7436e', 'The terminal', 'A single terminal introduced Popcorn and typed out the project story.', 'terminal'),
        ('554ce0a', 'A kernel you could explore', 'The 0.5 homepage paired a boot overview with two terminal views for building and running Popcorn.', 'shell'),
        ('8f46321', 'The new P', 'I replaced the terminal with the mint logo and a plain-language introduction.', 'native'),
    ],
    'activerse': [
        ('d54ee7a', 'The Java years', 'One page held the game engine, the wiki and a download for Activerse 1.1.2.', 'original'),
        ('f94fab4', 'A new look for 1.3.2', 'The logo and tagline took center stage above the Breakout update.', 'legacy'),
        ('ab421e0', 'Glass and gradients', 'The redesign gave downloads, documentation and version history a shared navigation bar.', 'legacy'),
        ('8f46321', 'Two frameworks', 'Origin and Frontier now share a homepage for the 2D and 3D engines.', 'native'),
    ],
}

def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)

def snapshot(images, site, rev, title, caption, mode):
    commit = git('rev-parse', '--verify', rev + '^{commit}').decode().strip()
    date = git('show', '-s', '--format=%as', commit).decode().strip()

    def read(path):
        return git('show', commit + ':' + path).decode().replace('\r', '')

    def image(match):
        path = 'src/images/' + match[1]
        blob = git('rev-parse', commit + ':' + path).decode().strip()
        if blob not in images:
            mime = IMAGE_TYPES[Path(path).suffix]
            payload = b64encode(git('cat-file', 'blob', blob)).decode('ascii')
            images[blob] = f'data:{mime};base64,{payload}'
        return images[blob]

    page = 'index' if site == 'portfolio' else site
    if mode in ('original', 'legacy'):
        page = 'activerseinfo'
    html = read(page + '.html')
    styles = {'main': 'main', 'original': 'activerse-main-styling', 'legacy': 'activerse'}
    css = read('src/assets/css/' + styles.get(mode, page) + '.css')
    if 'popcorn-shared.css' in css:
        css = read('src/assets/css/popcorn-shared.css') + css
    # Freeze the initial terminal output without running historical scripts.
    if mode == 'terminal':
        welcome = re.search(r'const messages = \[\s*"([^"]+)"', html)[1]
        html = html.replace('id="terminal"></div>', 'id="terminal">' + welcome + '</div>')
    if mode == 'shell':
        nav = ''.join(f'<a class="nav-pill">{name}</a>' for name in
                      ('Popcorn', 'About', 'Operation map', 'Source', 'Repository', 'Roadmap'))
        html = html.replace('class="site-nav-pills"></nav>', f'class="site-nav-pills">{nav}</nav>')
        html = html.replace('class="site-breadcrumb"></nav>',
                            'class="site-breadcrumb">Portfolio / Popcorn</nav>')
        sequence = html.split('const shellSequence = [')[1].split('];')[0]
        lines = re.findall(r'(?:cmd|text): "([^"]+)"', sequence)[:4]
        html = html.replace('aria-labelledby="tab-shell"></div>',
                            'aria-labelledby="tab-shell">' + '<br>'.join(lines) + '</div>')
    if site == 'popcorn' and 'data-version' in html:
        version = re.search(r'version: "([^"]+)"', read('src/assets/data/popcorn-site-config.js'))[1]
        html = html.replace('<span data-version></span>', '<span>v' + version + '</span>')
    if site == 'popcorn' and 'id="capabilities"' in html:
        content = read('src/assets/data/popcorn-landing-data.js')
        rows = []
        for title_text, summary, detail in re.findall(
                r'title: "([^"]+)",\s+summary: "([^"]+)",\s+detail: "([^"]+)"', content):
            rows.append(f'<li><details><summary><strong>{escape(title_text)}</strong>'
                        f'<span>{escape(summary)}</span></summary><p>{escape(detail)}</p></details></li>')
        html = html.replace('<ul id="capabilities"></ul>', '<ul id="capabilities">' + ''.join(rows) + '</ul>')
        html = re.sub(r'<noscript>.*?</noscript>', '', html, flags=re.S)
    css = re.sub(r'@import\s+[^;]+;', '', css)
    if mode == 'utilities':
        css = Path(__file__).with_name('recall-utilities.css').read_text() + css
    # Some announcements were between </head> and <body>.
    html = re.sub(r'<!--.*?-->|<script\b.*?</script\s*>', '', html, flags=re.I | re.S)
    html = re.sub(r'<div class="nav-timer".*?</div>', '', html, flags=re.S)
    html = re.sub(r'<iframe\b.*?</iframe>', '<p>Video unavailable in Recall</p>', html, flags=re.S)
    html = re.sub(r'<img\b[^>]*src="(?:https?://|/api/placeholder/)[^>]*>', '', html)
    html = html.split('</head>')[1].split('</body>')[0]
    body = re.search(r'<body\b[^>]*>', html)[0].replace('is-preload', '')
    html = re.sub(r'<body\b[^>]*>', '', html)
    html = re.sub(r'<(article|section)\b[^>]*id="contact".*?</\1>', '', html, flags=re.S)
    # Keep local SVG references such as <use href="#side"> in the processor.
    html = re.sub(r'\s(?:data-popcorn-page-href|href(?!="#)|target|download|on\w+|tabindex)="[^"]*"', '', html)
    html = re.sub(r'(<a\b[^>]*?)\shref="[^"]*"', r'\1', html)
    html = re.sub(r'data-target="(\d+)">0', r'>\1', html)
    html = re.sub(r'[\w.+-]+@[\w.-]+\.\w+', '[hidden]', html)
    if mode in ('main', 'template'):
        # The original JS switched modal panels. Stack them below the landing view.
        start, end = html.index('<div id="main">'), html.index('<footer id="footer">')
        html = html[:start] + html[end:] + html[start:end]
        css += """
        #main { position:relative; display:block!important; z-index:4; padding:2rem 0; }
        #main article { display:block!important; opacity:1!important; transform:none!important; margin:0 auto 2rem; }
        .fa-sun:before { content:"\\2600"; font: 3rem/1.8 sans-serif; }
        """
    css += """
    *,*::before,*::after {animation:none!important;transition:none!important;cursor:auto!important}
    .tagline,.fade-in-up,.animate-slide-in,.stagger-animation>*,.reveal,.code-line {opacity:1!important;transform:none!important}
    .cursor-trail,.custom-cursor,.dynamic-island,.skip-nav,#close-banner,.board-toggle {display:none!important}
    a,button {pointer-events:none}
    @media (max-width:760px), (pointer:coarse) {
        *,*::before,*::after {filter:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
    }
    """
    doc = '<!doctype html><html lang="en"><head><meta charset="utf-8">' + (
        '<meta name="robots" content="noindex,nofollow"><title>' + escape(title) + '</title>' +
        """<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">"""
    ) + '<style>' + css + '</style></head>' + body + html + '</body></html>'
    doc = re.sub(r'(?:src|\.\./\.\.)/images/([\w.-]+)(?:\?v=[\w.-]+)?', image, doc)
    if re.search(r'<(?:script|iframe|form|object|embed|base|link)\b|\s(?:on\w+|action|srcset)=|<a\b[^>]*\shref=|(?:src=|url\()["\']?(?:https?:|//)', doc, re.I):
        raise ValueError('Review active content in ' + rev)
    # A separate document keeps local SVG fragment references inside the snapshot.
    # The parent timeline never parses or retains the HTML and images.
    target = ROOT / 'src/assets/recall' / f'{site}-{rev}.html'
    if site == 'popcorn' and rev == '8f46321':
        # Keep withdrawn material out of regenerated archives.
        doc = re.sub(r'    <section class="preview".*?</section>\n', '', doc, flags=re.S)
        doc = re.sub(r'        <a>Explore the [^<]+<span>.*?</span></a>\n', '', doc)
    target.write_text(doc, encoding='utf-8')
    version = sha256(doc.encode()).hexdigest()[:10]
    url = target.relative_to(ROOT).as_posix() + '?v=' + version
    return dict(commit=commit, date=date, title=title, caption=caption, url=url)

if __name__ == '__main__':
    (ROOT / 'src/assets/recall').mkdir(exist_ok=True)
    images = {}
    data = {site: [snapshot(images, site, *edition) for edition in entries]
            for site, entries in EDITIONS.items()}
    output = ROOT / 'src/assets/data/recall.js'
    output.write_text('// Generated by tools/build_recall.py\nwindow.SITE_RECALL = ' +
                      json.dumps(data, ensure_ascii=False, indent=2) + ';\n')
