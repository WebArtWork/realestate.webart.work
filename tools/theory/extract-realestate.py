"""Preserve the supplied Real Estate Markdown and record archive provenance."""
from pathlib import Path
import hashlib
import json
import re
import zipfile

root = Path(__file__).resolve().parents[2]
source = Path.home() / 'Documents' / 'Downloads'
destination = root / 'content' / 'realestate-theories'
destination.mkdir(parents=True, exist_ok=True)
archives, files, ids = [], [], set()
for start, end in [(1,30),(31,60),(61,90),(91,120),(121,150),(151,180),(181,210),(211,240),(241,270),(271,283)]:
    archive = source / f'real_estate_theories_{start:03}-{end:03}.zip'
    archives.append({'file': archive.name, 'sha256': hashlib.sha256(archive.read_bytes()).hexdigest()})
    with zipfile.ZipFile(archive) as bundle:
        for entry in bundle.infolist():
            if entry.is_dir():
                continue
            assert re.fullmatch(r'\d{3}\.md', entry.filename), entry.filename
            number = int(entry.filename[:3])
            assert start <= number <= end and number not in ids, entry.filename
            ids.add(number)
            raw = bundle.read(entry)
            target = destination / entry.filename
            if target.exists():
                assert target.read_bytes() == raw, f'Original changed: {target}'
            else:
                target.write_bytes(raw)
            files.append({'id': number, 'file': entry.filename, 'archive': archive.name, 'sha256': hashlib.sha256(raw).hexdigest()})
assert ids == set(range(1,284)), 'Missing or duplicate theories'
(root / 'content' / 'realestate-import.json').write_text(json.dumps({'archives': archives, 'files': sorted(files,key=lambda f:f['id'])},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('Preserved 283 original Markdown files from 10 archives, with SHA-256 provenance.')
