"""Package the FPE source and standalone Claude/ChatGPT skills plugins."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'out'
OUT.mkdir(exist_ok=True)
EXCLUDE = {'dist', 'out', '__pycache__', '.git', 'node_modules'}

def source_files():
    for path in sorted(ROOT.rglob('*')):
        if any(part in EXCLUDE for part in path.relative_to(ROOT).parts):
            continue
        if path.is_symlink():
            raise ValueError(f'Symlinked package entry is not permitted: {path}')
        if not path.is_file():
            continue
        if path.suffix in {'.zip', '.pyc'} or (path.suffix == '.png' and 'assets/materials' not in path.relative_to(ROOT).as_posix()):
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

# Only reviewed design resources belong in the installed instruction bundle.
SKILL_RESOURCES = (
    'LICENSE', 'LICENSES/BRAND-ASSETS.md', 'LICENSES/DOCUMENTATION.md',
    'THIRD_PARTY_NOTICES.md',
    'tokens/fpe.tokens.json', 'css/fpe-theme.css', 'css/fpe-motion.css',
    'docs/accessibility.md', 'docs/architecture.md', 'docs/motion.md',
    'docs/typography.md',
    'assets/brand/README.md', 'assets/brand/fpe-mark.svg',
    'assets/brand/fpe-mark-black.svg', 'assets/brand/fpe-mark-white.svg',
    'assets/brand/fpe-mark-gradient.svg',
    'assets/materials/README.md', 'assets/materials/manifest.json',
    'registry.json', 'registry/fpe-hero.tsx', 'registry/fpe-logo.tsx',
    'implementations/README.md',
    'implementations/ai-first-design-guide/README.md',
    'implementations/ai-first-design-guide/index.html',
)

def skill_resources(source):
    files = dict(source)
    missing = set(SKILL_RESOURCES) - files.keys()
    if missing:
        raise ValueError(f'Missing bundled skill resources: {sorted(missing)}')
    return [(name, files[name]) for name in SKILL_RESOURCES]

version = json.loads((ROOT / 'package.json').read_text())['version']
source = [(str(path.relative_to(ROOT)), path.read_bytes()) for path in source_files()]
pack(f'fpe-design-system-source-v{version}.zip', source)
claude_root = ROOT / 'plugins/claude'
manifest = json.loads((claude_root / '.claude-plugin/plugin.json').read_text())
manifest.pop('icon', None)
claude = [
    ('.claude-plugin/plugin.json', (json.dumps(manifest, indent=2) + '\n').encode()),
    ('skills/fpe-design/SKILL.md', (claude_root / 'skills/fpe-design/SKILL.md').read_bytes()),
]
resources = skill_resources(source)
for name, data in resources:
    suffix = '' if name.endswith(('.md', '.json', '.txt')) else '.txt'
    claude.append(('skills/fpe-design/references/' + name + suffix, data))
pack(f'fpe-design-system-v{version}.zip', sorted(claude))
chatgpt = []
chatgpt_root = ROOT / 'plugins/chatgpt'
for name in (
    'plugin.json', 'README.md', 'assets/fpe-icon-dark.svg',
    'assets/fpe-icon-light.svg', 'skills/fpe-design/SKILL.md',
):
    path = chatgpt_root / name
    if path.is_symlink():
        raise ValueError(f'Symlinked ChatGPT plugin entry: {path}')
    chatgpt.append((name, path.read_bytes()))
for name, data in resources:
    chatgpt.append(('skills/fpe-design/references/source/' + name, data))
pack(f'fpe-chatgpt-v{version}.zip', sorted(chatgpt))

from hashlib import sha256
artifacts = [OUT / f'fpe-design-system-source-v{version}.zip', OUT / f'fpe-design-system-v{version}.zip', OUT / f'fpe-chatgpt-v{version}.zip']
checksum_path = OUT / f'SHA256SUMS-{version}.txt'
checksum_path.write_text(''.join(f'{sha256(item.read_bytes()).hexdigest()}  {item.name}\n' for item in artifacts))
print(f'{checksum_path.name}: SHA256 for {len(artifacts)} release assets')
