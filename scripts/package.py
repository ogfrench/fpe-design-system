"""Package the FPE source and standalone Claude/ChatGPT skills plugins."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json
import os

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'out'
OUT.mkdir(exist_ok=True)
EXCLUDE = {'dist', 'out', '__pycache__', '.git', 'node_modules', '.next', '.next-export', 'public'}

def source_files():
    for path in sorted(ROOT.rglob('*')):
        if any(part in EXCLUDE for part in path.relative_to(ROOT).parts):
            continue
        if path.is_symlink():
            raise ValueError(f'Symlinked package entry is not permitted: {path}')
        if not path.is_file():
            continue
        if path.suffix in {'.zip', '.pyc'} or (path.suffix == '.png' and path.parent != ROOT / 'assets/materials'):
            continue
        yield path


def pack(name, entries):
    dest = OUT / name
    with ZipFile(dest, 'w', ZIP_DEFLATED) as archive:
        for arcname, data in entries:
            archive.writestr(arcname, data)
    with ZipFile(dest) as archive:
        bad = archive.testzip()
        assert bad is None, f'Invalid ZIP entry {bad}'
    print(f'{dest.name}: {dest.stat().st_size} bytes, {len(entries)} files')
    return dest

version = json.loads((ROOT / 'package.json').read_text())['version']
source = [(path.relative_to(ROOT).as_posix(), path.read_bytes()) for path in source_files()]
pack(f'fpe-design-system-source-v{version}.zip', source)
claude_root = ROOT / 'plugins/claude'
manifest = json.loads((claude_root / '.claude-plugin/plugin.json').read_text())
manifest.pop('icon', None)
claude = [
    ('.claude-plugin/plugin.json', (json.dumps(manifest, indent=2) + '\n').encode()),
    ('skills/fpe-design/SKILL.md', (claude_root / 'skills/fpe-design/SKILL.md').read_bytes()),
]
for name, data in source:
    if name == 'tokens/fpe.tokens.json' or (name.startswith('docs/') and name.endswith('.md')):
        claude.append(('skills/fpe-design/references/' + name, data))
    elif name.startswith('css/') or (name.startswith('assets/brand/') and name.endswith('.svg')):
        claude.append(('skills/fpe-design/references/' + name + '.txt', data))
pack(f'fpe-design-system-v{version}.zip', sorted(claude))
chatgpt = []
for path in (ROOT / 'plugins/chatgpt').rglob('*'):
    if path.is_symlink():
        raise ValueError(f'Symlinked ChatGPT plugin entry: {path}')
    if path.suffix == '.png':
        continue
    if path.is_file():
        chatgpt.append((path.relative_to(ROOT / 'plugins/chatgpt').as_posix(), path.read_bytes()))
for name, data in source:
    if name.startswith(('plugins/', 'app/', 'assets/materials/')) or name in {'package-lock.json', 'next.config.mjs'}:
        continue
    chatgpt.append(('skills/fpe-design/references/source/' + name, data))
pack(f'fpe-chatgpt-v{version}.zip', sorted(chatgpt))

from hashlib import sha256
artifacts = [OUT / f'fpe-design-system-source-v{version}.zip', OUT / f'fpe-design-system-v{version}.zip', OUT / f'fpe-chatgpt-v{version}.zip']
checksum_path = OUT / f'SHA256SUMS-{version}.txt'
checksum_path.write_text(''.join(f'{sha256(item.read_bytes()).hexdigest()}  {item.name}\n' for item in artifacts))
print(f'{checksum_path.name}: SHA256 for {len(artifacts)} release assets')
