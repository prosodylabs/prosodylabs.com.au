"""Build the publication site from pinned Git snapshots, separate from the private Desk."""
import json
import os
import re
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

site = Path(__file__).resolve().parents[1]
projects = Path(os.environ.get('DOCUMENTS', Path.home() / 'Documents')).resolve()


def read(*args, **kwargs):
    return subprocess.check_output(args, text=True, **kwargs).strip()


def export(name, dest, *paths, pin=None):
    git = ('git', '-C', projects / name)
    rev = read(*git, 'rev-parse', '--verify', (pin or 'refs/heads/main') + '^{commit}')
    print(f'{name}: {rev}', flush=True)
    dest.mkdir()
    archive = subprocess.check_output([*git, 'archive', rev, *paths])
    subprocess.run(['tar', '-x', '-C', dest], input=archive, check=True)
    return rev


def prepare_review(file):
    # Apply the same availability corrections to the PDF and HTML in the scratch copy.
    text = file.read_text()
    for old, new in (
        ('Today we are releasing', 'We are preparing to release'),
        ('The repository, issue tracker, and pull-request workflow are open at',
         'The repository and issue tracker are private during review. We plan to publish the code at'),
    ):
        if old not in text:
            raise ValueError('Release wording changed. Check the current draft before rebuilding.')
        text = text.replace(old, new)
    text = re.sub(r'\[([^\]]+)\]\(https://github\.com/prosodylabs/verse\)', r'\1', text)
    file.write_text(text)


def article(html, review, tour):
    nav = '''<nav aria-label="Publication"><a href="/">Prosody Labs</a><a href="/research/">Research</a>
    <a href="article.pdf">PDF</a><a href="Try.lean" download>Try.lean ↓</a></nav>'''
    if review:
        nav += '''<aside><strong>Private preview.</strong> The examples work here without installing Verse.
        The Lean file requires the unreleased library. <a href="mailto:jordan@prosodylabs.com.au?subject=Verse">Request access</a>.</aside>'''
    css = '<style>' + (site / 'scripts/article.css').read_text() + '</style>'
    for token in ('</head>', '<body>', 'id="stress"', 'id="printed"', '</header>'):
        if token not in html:
            raise ValueError(f'Unexpected interactive blog template: missing {token}')
    jump = '''<div class="jump">Try the examples: <a href="#breaks">Line breaks</a> · <a href="#pronunciation">Stress and rhyme</a></div>'''
    if tour:
        jump = jump.removesuffix('</div>') + ' · <a href="proof/">How to prove a reading</a></div>'
    return (html.replace('</head>', css + '</head>').replace('<body>', '<body>' + nav)
            .replace('</header>', jump + '</header>')
            .replace('<section aria-label="Line break exercise"', '<section id="breaks" aria-label="Line break exercise"')
            .replace('<section aria-label="Pronunciation exercise"', '<section id="pronunciation" aria-label="Pronunciation exercise"'))


review = os.environ.get('ARTICLE_RELEASE') != 'yes'
pin = os.environ.get('VERSE_REVIEW_REV') or None
if pin and (not review or not re.fullmatch('[a-f0-9]{40}', pin)):
    raise SystemExit('VERSE_REVIEW_REV requires a full trusted commit ID and a private review build.')
if not review:
    # The original article claims public access. Verify it *without* credentials.
    for path in ('', '/issues'):
        url = 'https://github.com/prosodylabs/verse' + path
        if read('curl', '-q', '-sS', '--max-time', '12', '-o', os.devnull, '-w', '%{http_code}', url) != '200':
            raise SystemExit('Release blocked: the repository or issue tracker is not public.')

with TemporaryDirectory() as work:
    tmp = Path(work)
    blog, core = tmp / 'blog', tmp / 'core'
    revisions = {'blog': export('verse-blog', blog), 'core': export('verse', core, 'lean', 'src', 'examples/core', 'examples/tempest_haiku.verse', pin=pin)}
    page = blog / 'what-a-checker-can-settle.md'
    if review:
        prepare_review(page)
    fields = json.loads(read('pandoc', '-t', 'json', page))['meta']
    fields = {key: ''.join(' ' if t['t'] == 'Space' else t['c'] for t in fields[key]['c'])
              for key in ('title', 'author', 'subtitle')}
    subprocess.run(['make', 'interactive', f'VERSE_ROOT={core}', f'LEAN_ROOT={core}/lean'], cwd=blog, check=True)
    # Build from the same commit and native checker as the article, never from a
    # cached page or an unreviewed copy in public/. Older main lacks this example.
    builder = core / 'examples/core/proof-tour/build.py'
    if pin and not builder.is_file():
        raise SystemExit('The requested Verse snapshot has no proof tour.')
    tour = tmp / 'proof.html'
    if builder.is_file():
        subprocess.run([sys.executable, builder, tour, '--article'], cwd=core, check=True)
    html = article((blog / 'output/verse.html').read_text(), review, tour.is_file())
    subprocess.run(['bun', 'run', 'build'], cwd=site, check=True,
                   env=dict(os.environ, ARTICLE_META=json.dumps(fields)))
    dest = site / 'out/blog/verse'
    dest.mkdir(parents=True)
    shutil.copyfile(blog / 'output/what-a-checker-can-settle.pdf', dest / 'article.pdf')
    shutil.copyfile(blog / 'output/Try.lean', dest / 'Try.lean')
    if tour.is_file():
        (dest / 'proof').mkdir()
        shutil.copyfile(tour, dest / 'proof/index.html')
    (dest / 'index.html').write_text(html)
    (dest / 'edition.json').write_text(json.dumps({**fields, 'review': review, 'proofTour': tour.is_file(), 'revisions': revisions}, indent=2))
    print('Prepared', 'private preview' if review else 'release', fields['title'])
