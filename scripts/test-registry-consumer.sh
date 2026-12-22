#!/usr/bin/env bash
set -euo pipefail

framework="${1:?expected vite or next}"
base="${2:?expected radix or base}"
case "$framework" in vite|next) ;; *) exit 2 ;; esac
case "$base" in radix|base) ;; *) exit 2 ;; esac

revision="$(git rev-parse HEAD)"
registry="ogfrench/fpe-design-system"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cd "$work"
export CI=true NEXT_TELEMETRY_DISABLED=1
cli=(npx --yes shadcn@4.24.1)
"${cli[@]}" init --name fixture --template "$framework" --base "$base" --preset nova --no-monorepo --yes
cd fixture
"${cli[@]}" add button input label dialog select checkbox tabs table sonner navigation-menu skeleton --yes
"${cli[@]}" add "$registry/fpe-theme#$revision" --yes
"${cli[@]}" add "$registry/fpe-hero#$revision" --yes
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const config = JSON.parse(readFileSync('components.json', 'utf8'));
const css = readFileSync(config.tailwind.css, 'utf8');
assert.match(css, /--fpe-gradient-brand\s*:/, 'FPE gradient was not installed');
assert.match(css, /--primary\s*:\s*#000000\b/i, 'FPE light primary role was not installed');
assert.match(css, /--primary\s*:\s*#ffffff\b/i, 'FPE dark primary role was not installed');

const entry = ['src/App.tsx', 'src/app/page.tsx', 'app/page.tsx'].find(existsSync);
assert.ok(entry, 'No supported consumer entrypoint found');
writeFileSync(entry, `import { Button } from "${config.aliases.ui}/button"
import { Input } from "${config.aliases.ui}/input"
import { FpeLogo } from "${config.aliases.ui}/fpe-logo"
import { FpeHero } from "${config.aliases.components}/fpe-hero"

export default function App() {
  return (
    <main>
      <FpeLogo variant="gradient" />
      <FpeHero title="Registry smoke test" href="#controls" />
      <div id="controls">
        <Input aria-label="Example input" />
        <Button type="button">Example action</Button>
      </div>
    </main>
  )
}
`);
JS
npm run build
npm ls --depth=0
printf 'Consumer build passed: %s / %s / %s\n' "$framework" "$base" "$revision"
