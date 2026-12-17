"""Build a checked edition from three Git snapshots without modifying Editor."""
from datetime import datetime, timezone
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import os
import re
import shutil
import subprocess


site = Path(__file__).resolve().parents[1]
projects = Path(os.environ.get('DOCUMENTS', Path.home() / 'Documents')).resolve()


def read(*args, **kwargs):
    return subprocess.check_output(args, text=True, **kwargs).strip()


def export(name, dest, *paths):
    repo = projects / name
    git = ('git', '-C', repo)
    rev = read(*git, 'rev-parse', '--verify', 'refs/heads/main')
    print(f'{name}: {rev}', flush=True)
    dest.mkdir()
    archive = subprocess.check_output([*git, 'archive', rev, *paths])
    subprocess.run(['tar', '-x', '-C', dest], input=archive, check=True)
    return rev


def abstract(tex):
    body = tex.split(r'\begin{abstract}')[1].split(r'\end{abstract}')[0]
    # The three tier macros have no meaning outside the manuscript preamble.
    for macro in ('Tformal', 'Temp', 'Tjudged'):
        body = body.replace('$\\' + macro + '$', macro)
    return read('pandoc', '-f', 'latex', '-t', 'plain', '--wrap=none', input=body)


def article(html):
    # Use the blog's own controls and verified results, including its licence.
    # In private review, route release links to the access notice, not a 404.
    nav = '''<nav aria-label="Publication"><a href="/">Prosody Labs</a> · <a href="/verse/">Verse</a> · <a href="/research/verse/">Paper</a> · <a href="/editions/verse/blog.pdf">Print PDF</a> · <a href="/editions/verse/Try.lean" download>Try.lean</a></nav>
    <aside id="access"><b>Draft for review.</b> This announcement precedes release. The repository is still private. The exercises work here without a checkout. <a href="mailto:jordan@prosodylabs.com.au">Request access</a>.</aside>'''
    css = '<style>' + (site / 'scripts/article.css').read_text() + '</style>'
    for token in ('</head>', '<body>', 'id="stress"', 'id="printed"'):
        if token not in html:
            raise ValueError(f'Unexpected interactive blog template: missing {token}')
    html = html.replace('href="https://github.com/prosodylabs/verse"', 'href="#access"')
    return html.replace('</head>', css + '</head>').replace('<body>', '<body>' + nav)


with TemporaryDirectory() as work:
    tmp = Path(work)
    paper, blog, core = tmp / 'paper', tmp / 'blog', tmp / 'core'
    revisions = {
        'paper': export('verse-paper', paper),
        'blog': export('verse-blog', blog),
        'core': export('verse', core, 'lean', 'src', 'lab/speech'),
    }
    epoch = read('git', '-C', projects / 'verse-paper', 'show', '-s', '--format=%ct', revisions['paper'])
    for cwd, target in [(paper, 'check'), (blog, 'interactive')]:
        subprocess.run(['make', target, f'VERSE_ROOT={core}', f'LEAN_ROOT={core}/lean'], cwd=cwd, check=True)

    edition = tmp / 'verse'
    edition.mkdir()
    shutil.copyfile(paper / 'output/main.pdf', edition / 'paper.pdf')
    shutil.copyfile(blog / 'output/what-a-checker-can-settle.pdf', edition / 'blog.pdf')
    shutil.copyfile(blog / 'output/Try.lean', edition / 'Try.lean')
    shutil.copyfile(blog / 'prospective-spec.verse', edition / 'prospective-spec.verse')
    (edition / 'article.html').write_text(article((blog / 'output/verse.html').read_text()))
    info = read('pdfinfo', edition / 'paper.pdf')
    metadata = {
        'title': re.search(r'^Title:\s+(.+)$', info, re.M)[1],
        'abstract': abstract((paper / 'main.tex').read_text()),
        'date': datetime.fromtimestamp(int(epoch), timezone.utc).strftime('%Y-%m'),
        'revisions': revisions,
    }
    (edition / 'index.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2))
    dest = site / 'public/editions/verse'
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(edition, dest)
    print('Prepared', metadata['title'])
