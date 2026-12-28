"""Builds ../index.html from base.html, the files in mod/, and patches.py.

Run it with: python3 source/build.py
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent
s = (HERE / 'base.html').read_text(encoding='utf-8')


def r(old, new, n=1):
    """Replace old with new, and stop if old is not found exactly n times."""
    global s
    assert s.count(old) == n, (old[:110], s.count(old))
    s = s.replace(old, new)


def M(name):
    return (HERE / 'mod' / name).read_text(encoding='utf-8')


def before(anchor, text):
    r(anchor, text + '\n' + anchor)


exec((HERE / 'patches.py').read_text(encoding='utf-8'))
(HERE.parent / 'index.html').write_text(s, encoding='utf-8')
print('built index.html')
