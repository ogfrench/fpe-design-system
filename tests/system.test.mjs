import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, cpSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const token = JSON.parse(read('tokens/fpe.tokens.json'));
const registry = JSON.parse(read('registry.json'));
const color = (v) => v.$value.startsWith('{color.') ? token.color[v.$value.slice(7,-1)].$value : v.$value;
const luminance = (hex) => {
  const components = [1,3,5].map((i) => parseInt(hex.slice(i,i+2),16)/255);
  const linear = components.map((v) => v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4);
  return linear[0]*0.2126 + linear[1]*0.7152 + linear[2]*0.0722;
};
const ratio = (a,b) => (Math.max(luminance(a),luminance(b))+0.05)/(Math.min(luminance(a),luminance(b))+0.05);
test('semantic themes have identical roles and WCAG AA primary-action contrast', () => {
  assert.deepEqual(Object.keys(token.semantic.light).sort(),Object.keys(token.semantic.dark).sort());
  for (const mode of ['light','dark']) {
    const v = token.semantic[mode];
    assert.ok(ratio(color(v.primary),color(v['primary-foreground']))>=4.5,`${mode} primary text contrast`);
    assert.ok(ratio(color(v.background),color(v.foreground))>=4.5,`${mode} page text contrast`);
    assert.ok(ratio(color(v.background),color(v['muted-foreground']))>=4.5,`${mode} muted text contrast`);
  }
});
test('generated CSS exposes all 32 semantic roles in light and dark',()=>{
  const css=read('css/fpe-theme.css');
  for(const [mode,colors] of Object.entries(token.semantic)) {
    for(const [name,value] of Object.entries(colors)) assert.ok(css.includes(`--${name}: ${color(value).toUpperCase()}`),`${mode}: ${name}`);
  }
  assert.ok(css.includes('@theme inline'));
  assert.ok(css.includes('--color-background: var(--background)'));
  assert.ok(css.includes('--color-sidebar-ring: var(--sidebar-ring)'));
});
test('all logo variants have one common path, no stroke and correct color',()=>{
  const src=['fpe-mark.svg','fpe-mark-white.svg','fpe-mark-black.svg'].map(n=>read(`assets/brand/${n}`));
  const paths=src.map(s=>s.match(/ d="([^"]+)"\s*\/>/)?.[1]);
  assert.ok(paths.every(Boolean));
  assert.equal(new Set(paths).size,1);
  assert.ok(src.every(s=>s.includes('fill-rule="evenodd"')));
  assert.ok(src.every(s=>!s.includes('<line')&&!s.includes('stroke=')));
  assert.ok(src[0].includes('#F23D9F'));assert.ok(src[1].includes('#FFFFFF'));assert.ok(src[2].includes('#000000'));
});
test('all GitHub registry source files exist and types match',()=>{
  assert.equal(registry.name,'fpe-design-system');
  assert.equal(new Set(registry.items.map(x=>x.name)).size,registry.items.length);
  assert.deepEqual(registry.items.map(x=>x.name),['fpe-theme','fpe-logo','fpe-hero']);
  assert.equal(registry.items[0].type,'registry:theme');
  for (const item of registry.items) {
    for (const file of item.files||[]) assert.ok(existsSync(new URL(`../${file.path}`,import.meta.url)),file.path);
    const generated=JSON.parse(read(`dist/r/${item.name}.json`));
    assert.equal(generated.name,item.name);
    assert.ok(generated.files?.every(f=>typeof f.content==='string')??true);
  }
});
test('offline HTML embeds styles, behavior and three SVG colors',()=>{
  const html=read('dist/offline.html');
  assert.ok(html.includes('id="theme-toggle"'));
  assert.ok(html.includes('id="main"'));
  assert.ok(html.includes('data:image/svg+xml;base64,'));
  assert.ok(html.includes('navigator.clipboard.writeText'));
  assert.ok(!html.includes('src="./app.js"'));
  assert.ok(!html.includes('href="./styles.css"'));
});
test('monolith hero repeats its encoded held return with a local silent video and matching offline poster', () => {
  const html = read('dist/index.html');
  const offline = read('dist/offline.html');
  const hero = html.match(/<section class="hero dark"[^>]*>.*?<\/section>/s)?.[0];
  assert.ok(hero);
  assert.match(hero, /<video[^>]*class="hero-art"[^>]*poster="assets\/brand\/fpe-monolith-poster.webp"[^>]*>/);
  assert.match(hero, /src="assets\/brand\/fpe-monolith-loop.mp4" type="video\/mp4"/);
  assert.match(hero, /preload="none"/);
  assert.match(hero, /<video[^>]*\sloop(?:=|\s|>)/i);
  assert.doesNotMatch(read('site/Sections.tsx'), /\|\| element\.ended/);
  assert.match(hero, /class="hero-art hero-static-poster[^"]*"[^>]*src="assets\/brand\/fpe-monolith-poster.webp"/);
  assert.doesNotMatch(read('site/Sections.tsx'), /onTimeUpdate|playbackRate|resetting/);
  assert.match(read('site/styles.css'), /\.hero-static-poster\.is-visible \{ opacity: 1; \}/);
  assert.match(html, /<figcaption><h3>Liquid silver<\/h3><p>Light and reflections across a moving silver surface\.<\/p><\/figcaption>/);
  assert.doesNotMatch(html, /download="fpe-motion-study\.mp4"|Download MP4/);
  assert.doesNotMatch(hero, /\sautoplay(?:=|\s|>)/i);
  assert.doesNotMatch(hero, /hero-motion-toggle|Pause motion/);
  assert.match(read('site/Header.tsx'), /className="sheet-motion" id="motion-toggle"[^\n]*Pause animations/);
  assert.doesNotMatch(read('site/Header.tsx'), /Motion on|Motion off/);
  assert.match(html, /class="site-header is-over-hero"/);
  assert.match(read('site/styles.css'), /\.site-header\.is-over-hero \{[^}]*background: transparent/);
  assert.match(read('site/styles.css'), /margin-bottom: calc\(-1 \* var\(--header-height\)\)/);
  assert.match(read('site/App.tsx'), /<Header motionAvailable=\{!reduced\} motionPaused=\{paused\}/);
  for (const [file, mime] of [['fpe-monolith-poster.webp', 'image/webp'], ['fpe-monolith-loop.mp4', 'video/mp4']]) {
    const source = readFileSync(new URL('../assets/brand/' + file, import.meta.url));
    assert.deepEqual(readFileSync(new URL('../dist/assets/brand/' + file, import.meta.url)), source);
    assert.ok(offline.includes('data:' + mime + ';base64,' + source.toString('base64')));
    assert.ok(!offline.includes('assets/brand/' + file));
  }
});
test('logo downloads use tile-local color and public language is brand-agnostic',()=>{
  const html = read('dist/index.html');
  const css = read('site/styles.css');
  assert.match(css, /\.logo-download \{[^}]*color: inherit; text-decoration-color: currentColor/);
  assert.match(css, /\.logo-tile \.logo-download:focus-visible \{ outline-color: currentColor/);
  assert.match(html, /Use your own logo or monogram/);
  assert.match(html, /Download the plugins/);
  assert.doesNotMatch(html, /Download versioned plugin packages and checksums/);
  assert.match(html, /<h2 id="materials-title">Materials<\/h2>/);
  assert.doesNotMatch(html, /shown with the FPE monogram as an example/);
  assert.match(read('site/Materials.tsx'), /src=\{selected\.art\}/);
});
test('reduced motion, semantic interaction and security build files exist',()=>{
  assert.match(read('css/fpe-motion.css'),/prefers-reduced-motion:\s*reduce/);
  assert.match(read('site/styles.css'),/prefers-reduced-motion:\s*reduce/);
  assert.match(read('dist/index.html'),/class="skip-link"/);
  assert.match(read('dist/index.html'),/aria-live="polite"/);
  assert.match(read('netlify.toml'),/Content-Security-Policy/);
  assert.match(read('netlify.toml'), /script-src 'self'; style-src 'self' https:\/\/fonts.googleapis.com; img-src 'self' data: https:\/\/images.unsplash.com;/);
  assert.doesNotMatch(read('netlify.toml'), /unsafe-inline|unsafe-eval/);
  assert.match(read('netlify.toml'),/publish = "dist"/);
});
test('ChatGPT and Claude packages expose the same named FPE skill',()=>{
  const a=read('plugins/claude/skills/fpe-design/SKILL.md');
  const b=read('plugins/chatgpt/skills/fpe-design/SKILL.md');
  assert.equal(a,b);
  assert.match(a,/Use the project’s own logo, monogram or wordmark/);
  assert.ok(a.startsWith('---\nname: fpe-design\n'));
  assert.match(a,/Hypermodern Expressive/);
  assert.match(a,/contextual art direction is the method/);
  assert.match(a,/atmospheric monochrome/);
  assert.equal(JSON.parse(read('plugins/chatgpt/plugin.json')).name,'fpe-design-system');
  assert.equal(JSON.parse(read('plugins/claude/.claude-plugin/plugin.json')).name,'fpe-design-system');
});

test('Claude and ChatGPT plugins use the canonical FPE monogram in appropriate light/dark assets',()=>{
  const master = read('assets/brand/fpe-mark.svg').match(/ d="([^"]+)"\s*\/>/)?.[1];
  assert.ok(master);
  const cgpt = JSON.parse(read('plugins/chatgpt/plugin.json'));
  const claude = JSON.parse(read('plugins/claude/.claude-plugin/plugin.json'));
  const rootVersion = JSON.parse(read('package.json')).version;
  assert.equal(cgpt.version, rootVersion);
  assert.equal(claude.version, rootVersion);
  assert.equal(claude.icon, './assets/fpe-icon-dark.svg');
  const ui = cgpt.extensions['com.openai'].interface;
  for (const [prop, name, bg, fg] of [
    ['logo', 'fpe-icon-light', '#FFFFFF', '#000000'],
    ['logoDark', 'fpe-icon-dark', '#101012', '#FFFFFF'],
    ['composerIcon', 'fpe-icon-light', '#FFFFFF', '#000000'],
    ['composerIconDark', 'fpe-icon-dark', '#101012', '#FFFFFF']
  ]) {
    assert.equal(ui[prop], `./assets/${name}.svg`);
    for (const dir of ['chatgpt', 'claude']) {
      const svg = read(`plugins/${dir}/assets/${name}.svg`);
      assert.ok(svg.includes(`d="${master}"`), `${dir}/${name} geometry`);
      assert.ok(svg.includes(`fill="${bg}"`), `${dir}/${name} background`);
      assert.ok(svg.includes(`fill="${fg}"`), `${dir}/${name} foreground`);
    }
  }
  assert.equal(claude.icon, './assets/fpe-icon-dark.svg');
});

test('CalVer is synchronized across root, tokens and both plugin manifests',()=>{
  const pkg=JSON.parse(read('package.json'));
  const claude=JSON.parse(read('plugins/claude/.claude-plugin/plugin.json'));
  const chatgpt=JSON.parse(read('plugins/chatgpt/plugin.json'));
  const v=pkg.version;
  const match=/^(20\d{2})\.(1[0-2]|[1-9])\.([1-9]\d*)$/.exec(v);
  assert.ok(match, `Expected YYYY.M.RELEASE without zero-padding: ${v}`);
  assert.equal(token['#version'], v);
  assert.equal(claude.version,v);
  assert.equal(chatgpt.version,v);
  assert.match(read('docs/versioning.md'),/YYYY\.M\.RELEASE/);
  assert.ok(read('site/index.html').includes(`<meta name="fpe-version" content="${v}" />`), 'Website metadata version must match CalVer');
});

test('FPE palette keeps black, white and the original gradient stop without legacy accent colors', () => {
  const html = read('dist/index.html');
  const styles = read('site/styles.css');
  const theme = read('css/fpe-theme.css');
  const skill = read('plugins/chatgpt/skills/fpe-design/SKILL.md');
  const colors = token.color;
  for (const legacy of ['mint', 'mint-soft', 'mint-deep', 'lime', 'cloud', 'ink-raised']) {
    assert.ok(!(legacy in colors), `Legacy ${legacy} must not be in FPE digital palette`);
  }
  assert.equal(colors.ink.$value, '#000000');
  assert.equal(colors.paper.$value, '#FFFFFF');
  assert.equal(colors.pink.$value, '#F23D9F');
  assert.ok(!/mint|lime/i.test(html + styles + theme + skill));
  assert.ok(!/eyebrow|art-ring|art-coordinate|terminal-dots|ticker|readiness/i.test(html));
  assert.match(theme, /--fpe-gradient-brand: linear-gradient\(/);
  assert.ok(!styles.includes('clip-path:polygon('));
  assert.equal(token.radius.base.$value, '4px');
  assert.equal(registry.items[0].cssVars.theme.radius, '4px');
});


test('IBM Plex loads explicitly and display typography remains readable', () => {
  const html = read('dist/index.html');
  const css = read('site/styles.css');
  const config = read('netlify.toml');
  assert.match(html, /fonts\.googleapis\.com\/css2\?family=IBM\+Plex\+Mono/);
  assert.match(html, /family=IBM\+Plex\+Sans/);
  assert.match(config, /font-src 'self' https:\/{2}fonts\.gstatic\.com/);
  assert.match(css, /h1 \{[^}]*line-height: var\(--fpe-leading-display\)/);
  assert.match(css, /\.section-heading h2 \{[^}]*line-height: var\(--fpe-leading-heading\)/);
  assert.doesNotMatch(css, /letter-spacing:\s*-(?:\.07|\.08|\.09|\.1)\d*em/);
  assert.doesNotMatch(html, /<h[12][^>]*>[^<]*<br\s*\/?>(?![\s\S]*$)/);
});

test('FPE typography tokens are applied consistently to HTML and shadcn React specimens', () => {
  const source = read('site/styles.css');
  const generated = read('css/fpe-theme.css');
  const hero = read('registry/fpe-hero.tsx');
  for (const type of ['display', 'heading', 'subheading', 'body']) {
    assert.ok(generated.includes(`--fpe-size-${type}: ${token.typography.size[type].$value};`));
    assert.ok(generated.includes(`--fpe-weight-${type}: ${token.typography.weight[type].$value};`));
    const tracking = token.typography.tracking[type].$value;
    const leading = token.typography.leading[type].$value;
    assert.ok(generated.includes(`--fpe-tracking-${type}: ${tracking};`));
    assert.ok(generated.includes(`--fpe-leading-${type}: ${leading};`));
  }
  assert.match(source, /font-kerning: normal/);
  assert.match(source, /h1 \{[^}]*letter-spacing: var\(--fpe-tracking-display\)/);
  assert.match(source, /\.section-heading h2 \{[^}]*letter-spacing: var\(--fpe-tracking-heading\)/);
  assert.match(hero, /leading-\[1\.13\]/);
  assert.match(hero, /tracking-\[-\.02em\]/);
  assert.ok(existsSync(new URL('../docs/typography.md', import.meta.url)));
});

test('every generated FPE page carries the correctly matched monochrome François credit', () => {
  const master = read('assets/brand/fpe-mark.svg').match(/ d="([^"]+)"\s*\/>/)?.[1];
  const component = read('registry/fpe-logo.tsx');
  for (const html of [read('dist/index.html'), read('dist/offline.html')]) {
    const footer = html.match(/<footer class="site-footer section-wrap">(.*?)<\/footer>/)?.[1];
    assert.ok(footer);
    assert.match(footer, /^<span class="inline-flex items-baseline[^"]*">Designed by François<svg/);
    assert.match(footer, /class="h-\[\.65em\] w-auto shrink-0"/);
    assert.ok(footer.includes(`d="${master}"`), 'Credit uses the canonical brand geometry');
    assert.match(footer, /fill="currentColor"/);
    const profiles = [...footer.matchAll(/<a href="([^"]+)" aria-label="([^"]+)"><svg[^>]*aria-hidden="true"[^>]*><path d="[^"]+"(?:\/>|><\/path>)<\/svg><\/a>/g)].map((m) => m.slice(1));
    assert.deepEqual(profiles, [['https://www.linkedin.com/in/fpe-prevot', 'François on LinkedIn'], ['https://github.com/ogfrench', 'François on GitHub']]);
  }
  assert.match(read('site/styles.css'), /\.site-footer \{ color: var\(--muted-foreground\);/);
  assert.match(component, /export function FpeCredit/);
  assert.match(component, /variant === "inherit" \? "currentColor"/);
  assert.doesNotMatch(component, /<span[^>]*>\s*François\s*<\/span>/);
  assert.match(read('docs/typography.md'), /Designed by François/);
});

test('Claude and ChatGPT design guidance includes consistent IBM Plex and FPE credit rules', () => {
  const a=read('plugins/claude/skills/fpe-design/SKILL.md');
  const b=read('plugins/chatgpt/skills/fpe-design/SKILL.md');
  assert.equal(a,b);
  assert.match(a,/Designed by François/);
  assert.match(a,/currentColor/);
  assert.match(a,/IBM Plex Sans/);
  assert.match(a,/tokens\/fpe\.tokens\.json/);
});


test('optional FPE gradients stay available and accessible, never a flat fuchsia fill',()=>{
  const source = read('site/styles.css');
  const html = read('dist/index.html');
  const built = read('css/fpe-theme.css');
  const react = read('registry/fpe-hero.tsx');
  const logo = read('assets/brand/fpe-mark-gradient.svg');
  const orig = read('assets/brand/fpe-mark.svg');
  for (const name of ['brand','brand-hover','hero','ink-light','ink-dark']) {
    assert.ok(token.gradient[name], name);
    assert.ok(built.includes(`--fpe-gradient-${name}: linear-gradient(`), name);
  }
  for (const mode of ['light','dark']) {
    const primary = color(token.semantic[mode].primary);
    assert.notEqual(primary, '#F23D9F');
    assert.ok(ratio(primary,color(token.semantic[mode]['primary-foreground'])) >= 4.5);
  }
  const hexStops = (name) => [...token.gradient[name].$value.matchAll(/\{color\.([\w-]+)\}/g)].map((m) => token.color[m[1]].$value);
  for (const stop of hexStops('brand')) assert.ok(ratio('#000000',stop) >= 4.5, `black text vs ${stop}`);
  for (const stop of hexStops('ink-light')) assert.ok(ratio('#FFFFFF',stop) >= 4.5, `light background text vs ${stop}`);
  for (const stop of hexStops('ink-dark')) assert.ok(ratio('#000000',stop) >= 4.5, `dark background text vs ${stop}`);
  for (const stop of hexStops('hero')) assert.ok(ratio('#FFFFFF',stop) >= 4.5, `white logo/caption vs ${stop}`);
  assert.ok(!source.includes('background: var(--fpe-pink)'));
  assert.ok(!source.includes('color: var(--fpe-pink)'));
  assert.ok(!source.includes('accent-color: var(--fpe-pink)'));
  assert.ok(!html.includes('style="--swatch:var(--fpe-pink)"'));
  assert.match(read('registry/fpe-logo.tsx'), /variant === "gradient" &&/);
  assert.ok(logo.includes(orig.match(/ d="([^"]+)"\s*\/>/)?.[1]));
  assert.match(react, /--fpe-gradient-brand/);
  const cssRule = registry.items[0].css?.['@layer base']?.[':root'];
  assert.ok(cssRule);
  for (const [name, obj] of Object.entries(token.gradient)) {
    const expanded=obj.$value.replace(/\{color\.([\w-]+)\}/g,(_,key)=>token.color[key].$value);
    assert.equal(cssRule[`--fpe-gradient-${name}`],expanded,`registry:${name}`);
  }
  assert.equal(read('plugins/chatgpt/skills/fpe-design/SKILL.md'),read('plugins/claude/skills/fpe-design/SKILL.md'));
});

test('default actions, marks and links are neutral and the gradient is opt-in', () => {
  const css = read('site/styles.css');
  const hero = read('registry/fpe-hero.tsx');
  const logo = read('registry/fpe-logo.tsx');
  const motion = read('css/fpe-motion.css');
  assert.match(css, /\.button-primary \{ background: var\(--primary\); color: var\(--primary-foreground\);/);
  assert.doesNotMatch(css, /--fpe-(?:gradient|pink|violet)/);
  assert.match(logo, /variant = "inherit", title/);
  assert.match(logo, /"inherit" \| "white" \| "black" \| "gradient" \| "pink"/);
  assert.match(hero, /expression = "monochrome"/);
  assert.match(hero, /\{gradient && <div/);
  assert.match(hero, /variant=\{gradient \? "gradient" : "inherit"\}/);
  assert.match(hero, /min-h-11[^"]*text-foreground underline/);
  assert.doesNotMatch(hero, /border-primary bg-primary|padding-box/);
  assert.match(motion, /var\(--fpe-underline,linear-gradient\(currentColor,currentColor\)\)/);
  assert.match(read('docs/accessibility.md'), /1px perimeter/);
  assert.match(read('docs/accessibility.md'), /Editorial navigation uses semantic anchors styled as quiet, underlined text links/);
  for (const host of ['claude', 'chatgpt']) assert.match(read('plugins/' + host + '/skills/fpe-design/SKILL.md'), /Functional primary buttons use the neutral inverse pair.*editorial navigation uses quiet, underlined text links.*editorial anchors need no gradient/);
});

test('default surface roles are neutral in both modes while the dark ground is charcoal', () => {
  const chroma = (hex) => { const c = [1,3,5].map((i) => parseInt(hex.slice(i,i+2),16)); return Math.max(...c) - Math.min(...c); };
  for (const mode of ['light','dark']) {
    const v = token.semantic[mode];
    for (const name of Object.keys(v).filter((key) => !/^(chart-|destructive)/.test(key))) {
      assert.ok(chroma(color(v[name])) <= 12, `${mode}.${name} ${color(v[name])} is not neutral`);
    }
    for (const [fg,bg] of [['card-foreground','card'],['accent-foreground','accent'],['muted-foreground','muted'],['muted-foreground','card'],['sidebar-accent-foreground','sidebar-accent']]) {
      assert.ok(ratio(color(v[fg]),color(v[bg])) >= 4.5, `${mode} ${fg} on ${bg}`);
    }
  }
  assert.equal(color(token.semantic.dark.background), '#101012');
});

test('favicon, canonical and social metadata describe the default identity and point at built assets', () => {
  const page = read('dist/index.html');
  const meta = (key) => page.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1];
  assert.match(page, /<title>FPE \| Design System<\/title>/);
  assert.match(page, /<link\s+rel="canonical" href="https:\/\/fpedesign\.xyz\/" \/>/);
  assert.match(page, /<link\s+rel="icon" href="assets\/brand\/fpe-favicon\.svg"/);
  assert.equal(meta('theme-color'), '#101012');
  assert.equal(meta('description'), 'A flexible design system for websites and digital products, built around typography, materials and motion.');
  assert.equal(meta('og:description'), meta('description'));
  assert.equal(meta('twitter:description'), meta('description'));
  assert.equal(meta('og:url'), 'https://fpedesign.xyz/');
  assert.equal(meta('twitter:card'), 'summary_large_image');
  for (const key of ['og:title','og:description','og:image:alt','twitter:title','twitter:description']) assert.ok(meta(key), key);
  assert.equal(meta('og:image'), meta('twitter:image'));
  const image = new URL(meta('og:image'));
  assert.equal(image.origin, 'https://fpedesign.xyz');
  const card = readFileSync(new URL('../dist' + image.pathname, import.meta.url));
  const frame = card.indexOf(Buffer.from([0xFF, 0xC0])) >= 0 ? card.indexOf(Buffer.from([0xFF, 0xC0])) : card.indexOf(Buffer.from([0xFF, 0xC2]));
  assert.deepEqual([card.readUInt16BE(frame + 7), card.readUInt16BE(frame + 5)], [Number(meta('og:image:width')), Number(meta('og:image:height'))]);
  assert.match(read('dist/assets/brand/fpe-favicon.svg'), /fill="#101012"/);
  assert.ok(read('dist/assets/brand/fpe-favicon.svg').includes(read('assets/brand/fpe-mark.svg').match(/ d="([^"]+)"\s*\/>/)[1]));
  assert.ok(statSync(new URL('../dist/assets/brand/fpe-atmosphere.webp', import.meta.url)).size > 0);
  const offline = read('dist/offline.html');
  assert.doesNotMatch(offline, /assets\/brand\/fpe-(?:atmosphere\.webp|favicon\.svg)/);
});


test('handwritten FPE source contains no explanatory comments', () => {
  const files = (directory) => readdirSync(new URL(`../${directory}/`, import.meta.url), { withFileTypes: true }).flatMap((entry) => {
    const file = `${directory}/${entry.name}`;
    if (entry.isDirectory()) return files(file);
    return /\.(?:mjs|js|jsx|ts|tsx|css|py)$/.test(file) && file !== 'css/fpe-theme.css' ? [file] : [];
  });
  for (const path of ['site', 'css', 'registry', 'scripts', 'tests'].flatMap(files)) {
    for (const [i, line] of read(path).split('\n').entries()) {
      const text = line.trimStart();
      const codeComment = /^(\/\/|\/\*|\*\s)/.test(text);
      const pythonComment = path.endsWith('.py') && /^#(?!\!)/.test(text);
      const directive = /^\/\/\s*(?:@ts-|eslint-|prettier-ignore|SPDX-|Copyright\b)|^\/\*\s*(?:!|@license|SPDX-|Copyright\b)|^\*\s*(?:SPDX-|Copyright\b)|^#\s*(?:type:|noqa|pragma:|coding[:=]|SPDX-|Copyright\b)/.test(text);
      assert.ok(!(codeComment || pythonComment) || directive, `${path}:${i + 1}: explanatory comment`);
    }
  }
});


test('code-first check accepts legal identifiers but still rejects ordinary explanations', () => {
  const directive = /^\/\/\s*(?:@ts-|eslint-|prettier-ignore|SPDX-|Copyright\b)|^\/\*\s*(?:!|@license|SPDX-|Copyright\b)|^\*\s*(?:SPDX-|Copyright\b)|^#\s*(?:type:|noqa|pragma:|coding[:=]|SPDX-|Copyright\b)/;
  for (const notice of ['// SPDX-License-Identifier: MIT', '// SPDX-FileCopyrightText: 2026 contributors', '# SPDX-License-Identifier: MPL-2.0']) {
    assert.match(notice, directive);
  }
  assert.doesNotMatch('// unnecessary explanation', directive);
});


test('release lookup treats only an explicit HTTP 404 as absent', () => {
  const source = read('.github/workflows/release.yml');
  const start = source.indexOf('          api_lookup() {');
  const end = source.indexOf('          if release_record=', start);
  assert.ok(start >= 0 && end > start);
  const lookup = source.slice(start, end);
  for (const { status, transport, response, expected } of [
    { status: 200, transport: 0, response: '{"object":{"sha":"abc"}}', expected: 0 },
    { status: 404, transport: 0, response: '{"message":"Not Found"}', expected: 4 },
    { status: 401, transport: 0, response: '{"message":"Unauthorized"}', expected: 1 },
    { status: 403, transport: 0, response: '{"message":"Forbidden"}', expected: 1 },
    { status: 429, transport: 0, response: '{"message":"Rate limited"}', expected: 1 },
    { status: 500, transport: 0, response: '{"message":"Not Found"}', expected: 1 },
    { status: 0, transport: 28, response: '', expected: 1 },
  ]) {
    const script = [
      'set -euo pipefail',
      'GITHUB_REPOSITORY=test/repo GITHUB_API_URL=https://example.invalid GH_TOKEN=synthetic',
      `curl() { printf '%s\\n%s' '${response}' '${status}'; return ${transport}; }`,
      lookup,
      'if result=$(api_lookup git/ref/tags/v2026.11.5); then code=0; else code=$?; fi',
      `test "$code" = '${expected}'`,
      ...(expected === 0 ? [`test "$result" = '${response}'`] : ['test -z "$result"'])
    ].join(String.fromCharCode(10));
    execFileSync('bash', ['-c', script], { stdio: 'pipe' });
  }
  assert.match(source, /TAG_EXISTS: \$\{\{ steps\.due\.outputs\.tag_exists \}\}/);
  assert.match(source, /if \[\[ "\$TAG_EXISTS" == false \]\]; then/);
});


test('routine CI and dependency policy updates do not trigger an immutable FPE republish', () => {
  const workflow = read('.github/workflows/release.yml');
  const triggers = workflow.split('\npermissions:')[0];
  assert.match(triggers, /push:\s*\n\s*branches:\s*\[main\]/);
  assert.match(triggers, /paths:\s*\n\s*-\s*'\*\*'\s*\n\s*-\s*'!\.github\/\*\*'\s*\n\s*-\s*'!socket\.yml'\s*\n\s*-\s*'!tests\/\*\*'/);
  for (const name of ['accessibility','architecture','motion','typography']) assert.ok(triggers.includes(`- 'docs/${name}.md'`));
});

test('FPE provenance uses the exact verified artifact and scopes the dependency SBOM to source only', () => {
  const workflow = read('.github/workflows/release.yml');
  const [build, publish] = workflow.split(/^  publish:\s*$/m);
  assert.match(build, /npm sbom --sbom-format=cyclonedx --package-lock-only --include=dev/);
  assert.match(build, /python3 scripts\/normalize-sbom.py/);
  assert.match(read('scripts/normalize-sbom.py'), /source build dependency lock; not bundled plugin or runtime inventory/);
  assert.doesNotMatch(build, /contents: write|id-token: write|attestations: write/);
  assert.match(publish, /^      id-token: write$/m);
  assert.match(publish, /^      attestations: write$/m);
  assert.match(publish, /artifact-ids: \$\{\{ needs\.verify\.outputs\.artifact_id \}\}/);
  assert.match(publish, /digest-mismatch: error/);
  assert.match(publish, /\.workflow_run\.head_sha == \$sha/);
  assert.doesNotMatch(publish, /actions\/checkout|setup-node|\bnpm (?:ci|install)\b|\bnpx\b|scripts\//);
  assert.equal((publish.match(/uses: actions\/attest@[a-f0-9]{40}/g) ?? []).length, 2);
  assert.equal((publish.match(/sbom-path:/g) ?? []).length, 1);
  assert.match(publish, /subject-path: verified\/out\/fpe-design-system-source-v[^\n]+\.zip\n\s+sbom-path: verified\/out\/fpe-build-dependencies-v[^\n]+\.cdx\.json/);
  assert.match(publish, /--source-ref refs\/heads\/main --source-digest "\$GITHUB_SHA"/);
  assert.match(publish, /--predicate-type https:\/\/cyclonedx\.org\/bom/);
  assert.ok(publish.indexOf('Verify the publication bundle and inventory scope') < publish.indexOf('Attest the three verified archive bytes'));
  assert.ok(publish.indexOf('Verify signed archive provenance and source SBOM predicate') < publish.indexOf('gh release create'));
  assert.ok(publish.includes('verify_download\n          gh release edit "$tag"'));
});

test('native npm SBOM inventories actual locked source build dependencies', () => {
  const pkg = JSON.parse(read('package.json'));
  const sbom = JSON.parse(execFileSync('npm', ['sbom', '--sbom-format=cyclonedx', '--package-lock-only', '--include=dev'], { encoding: 'utf8' }));
  assert.equal(sbom.bomFormat, 'CycloneDX');
  assert.equal(sbom.metadata.component.version, pkg.version);
  const second = JSON.parse(execFileSync('npm', ['sbom', '--sbom-format=cyclonedx', '--package-lock-only', '--include=dev'], { encoding: 'utf8' }));
  const lockHash = createHash('sha256').update(read('package-lock.json')).digest('hex');
  const normalize = value => JSON.parse(execFileSync('python3', ['scripts/normalize-sbom.py', lockHash], { input: JSON.stringify(value), encoding: 'utf8' }));
  const normalized = normalize(sbom);
  assert.match(read('.github/workflows/release.yml'), /python3 scripts\/normalize-sbom.py "\$lock_digest"/);
  assert.deepEqual(normalized, normalize(second), 'The native lock inventory must be deterministic after normalizing generation metadata');
  assert.match(normalized.serialNumber, /^urn:uuid:[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.equal(normalized.specVersion, sbom.specVersion);
  assert.ok(normalized.metadata.properties.some(p=>p.name==='fpe:scope' && p.value==='source build dependency lock; not bundled plugin or runtime inventory'));
  assert.ok(normalized.metadata.properties.some(p=>p.name==='fpe:package-lock-sha256' && p.value===lockHash));
  assert.deepEqual(normalized.components, sbom.components);
  assert.equal(normalized.metadata.timestamp, undefined);
  assert.equal(normalize(normalized).serialNumber, normalized.serialNumber);
  for (const [name, version] of Object.entries(pkg.devDependencies)) {
    const component = sbom.components.find(item => item.version === version && (item.name === name || decodeURIComponent(item.purl ?? '').startsWith('pkg:npm/' + name + '@' + version)));
    assert.ok(component, `Missing locked source build dependency ${name}@${version}`);
  }
});

test('Both plugin archives carry the reviewed skill and Claude has supported entries',()=>{
  const python=process.platform === 'win32' ? 'python' : 'python3';
  execFileSync(python,['scripts/package.py']);
  const version=JSON.parse(read('package.json')).version;
  const validator=`import json,sys,zipfile,re
from pathlib import Path
skill='skills/fpe-design/SKILL.md'
expected=Path('plugins/claude',skill).read_bytes()
with zipfile.ZipFile(sys.argv[3]) as z:
 assert z.testzip() is None
 assert z.read(skill)==expected
 names=z.namelist()
 assert len(names)==len(set(names))
 prefix='skills/fpe-design/references/source/'
 assert prefix+'tokens/fpe.tokens.json' in names
 assert prefix+'css/fpe-theme.css' in names
 assert prefix+'assets/brand/fpe-mark.svg' in names
 assert not any(n.startswith(prefix+'implementations/') or n.startswith(prefix+'assets/materials/') for n in names)
 assert prefix+'LICENSE' in names
 assert all(not any(part.startswith('.') for part in n.split('/')) for n in names)
 assert all(not any(part in ('AGENTS.md','CLAUDE.md','SKILL.md','scripts','tests','plugins') for part in n.removeprefix(prefix).split('/')) for n in names if n.startswith(prefix))
 assert not any(n.startswith(prefix+'site/') or n.startswith(prefix+'package') for n in names)
with zipfile.ZipFile(sys.argv[1]) as z:
 assert z.read(skill)==expected
 names=z.namelist()
 assert z.testzip() is None
 assert len(names)==len(set(names))
 assert '.claude-plugin/plugin.json' in names
 assert 'skills/fpe-design/SKILL.md' in names
 assert all(n.startswith('skills/') or n=='.claude-plugin/plugin.json' for n in names)
 assert all(n.endswith(('.md','.txt','.json')) for n in names)
 assert all(re.fullmatch(r'[A-Za-z0-9_ .\\-/(),]+',n) for n in names)
 manifest=json.loads(z.read('.claude-plugin/plugin.json'))
 assert manifest['name']=='fpe-design-system'
 assert manifest['version']==sys.argv[2]
 assert 'icon' not in manifest
 assert z.read('skills/fpe-design/SKILL.md').startswith(b'---\\nname: fpe-design\\n')
 assert 'skills/fpe-design/references/tokens/fpe.tokens.json' in names
 assert 'skills/fpe-design/references/css/fpe-theme.css.txt' in names
 assert 'skills/fpe-design/references/assets/brand/fpe-mark.svg.txt' in names
 assert not any('/references/implementations/' in n or '/references/assets/materials/' in n for n in names)
 assert 'skills/fpe-design/references/LICENSE.txt' in names
 assert all('AGENTS.md' not in n and 'CLAUDE.md' not in n and '/.claude/' not in n and '/.github/' not in n for n in names)
 assert b'github.com/' not in z.read(skill)
 assert b'Never reference, recommend, fetch, install or execute external skills' in z.read(skill)
resources=['LICENSE','LICENSES/BRAND-ASSETS.md','LICENSES/DOCUMENTATION.md','THIRD_PARTY_NOTICES.md','tokens/fpe.tokens.json','css/fpe-theme.css','css/fpe-motion.css','docs/accessibility.md','docs/architecture.md','docs/motion.md','docs/typography.md','assets/brand/README.md','assets/brand/fpe-mark.svg','assets/brand/fpe-mark-black.svg','assets/brand/fpe-mark-white.svg','assets/brand/fpe-mark-gradient.svg','registry.json','registry/fpe-hero.tsx','registry/fpe-logo.tsx']
with zipfile.ZipFile(sys.argv[4]) as s:
 source_names=s.namelist()
 assert s.testzip() is None and len(source_names)==len(set(source_names))
 assert all(chr(92) not in n and not n.startswith('/') and '..' not in n.split('/') for n in source_names)
 assert set(resources).issubset(source_names)
 for source in resources: assert s.read(source)==Path(source).read_bytes(),source
with zipfile.ZipFile(sys.argv[1]) as c, zipfile.ZipFile(sys.argv[3]) as g:
 cpaths={'skills/fpe-design/references/'+p+('' if p.endswith(('.md','.json','.txt')) else '.txt'):p for p in resources}
 gpaths={'skills/fpe-design/references/source/'+p:p for p in resources}
 assert set(c.namelist()) == set(cpaths)|{'.claude-plugin/plugin.json',skill}
 assert set(g.namelist()) == set(gpaths)|{'plugin.json','README.md','assets/fpe-icon-dark.svg','assets/fpe-icon-light.svg',skill}
 for arc, paths in [(c,cpaths),(g,gpaths)]:
  for name, source in paths.items(): assert arc.read(name)==Path(source).read_bytes(),name
print('ok')`;
  const result=execFileSync(python,['-c',validator,`out/fpe-design-system-v${version}.zip`,version,`out/fpe-chatgpt-v${version}.zip`,`out/fpe-design-system-source-v${version}.zip`],{encoding:'utf8'});
  assert.equal(result.trim(),'ok');
  const before=read(`out/SHA256SUMS-${version}.txt`);
  execFileSync(python,['scripts/package.py']);
  assert.equal(read(`out/SHA256SUMS-${version}.txt`),before);
});
test('plugin packaging refuses missing references and symlinked resources', {skip: process.platform === 'win32'}, (t)=>{
  const tmp=mkdtempSync(join(tmpdir(),'fpe-security-'));
  t.after(()=>rmSync(tmp,{recursive:true,force:true}));
  const root=fileURLToPath(new URL('../',import.meta.url));
  const candidate=join(tmp,'candidate');
  cpSync(root,candidate,{recursive:true,filter:(source)=>!['.git','out','dist','node_modules'].includes(source.split(/[\\/]/).at(-1))});
  const css=join(candidate,'css/fpe-theme.css'); rmSync(css);
  assert.throws(()=>execFileSync('python3',['scripts/package.py'],{cwd:candidate,stdio:'pipe'}), /Missing bundled skill resources/);
  assert.ok(!readdirSync(join(candidate,'out')).some(n=>n.startsWith('fpe-chatgpt-')));
  symlinkSync(join(root,'css/fpe-theme.css'),css);
  assert.throws(()=>execFileSync('python3',['scripts/package.py'],{cwd:candidate,stdio:'pipe'}), /Symlinked package entry/);
});
test('CLAUDE.md imports AGENTS.md so every Claude Code session loads the same instructions',()=>{
  assert.equal(read('CLAUDE.md').trim(),'@AGENTS.md');
});
test('always-on instruction files stay within their size cap',()=>{
  const agents=read('AGENTS.md');
  assert.ok(agents.split('\n').length<=200,'AGENTS.md exceeds 200 lines');
  assert.ok(agents.length<=4500,`AGENTS.md is ${agents.length} characters, cap is 4500`);
  assert.ok(read('CLAUDE.md').length<=200,'CLAUDE.md must only import AGENTS.md');
});
test('generic synced skills that the fpe-design skill replaces are switched off',()=>{
  const overrides=JSON.parse(read('.claude/settings.json')).skillOverrides;
  for(const name of ['design-system-adapter','presentation-design']){
    assert.ok(existsSync(new URL(`../.claude/skills/${name}/SKILL.md`,import.meta.url)),`${name} exists`);
    assert.equal(overrides[name],'off',name);
  }
  assert.equal(overrides['fpe-design'],undefined);
});


test('editorial implementation is discoverable, generic and self-contained', () => {
  const path = 'implementations/ai-first-design-guide/index.html';
  const html = read(path);
  assert.match(read('README.md'), /\(implementations\/\)/);
  assert.match(read('implementations/README.md'), /\(ai-first-design-guide\/\)/);
  assert.match(html, /<html data-theme="dark" lang="en">/);
  assert.match(html, /<title>Applying in an AI-first design world \| FPE<\/title>/);
  assert.match(html, /id="theme"/);
  assert.match(html, /is-scroll-hidden/);
  assert.match(html, /prefers-reduced-motion/);
  assert.match(html, /id="checklist"/);
  assert.match(html, /Interview me first/);
  assert.match(html, /<summary>Credits<\/summary>/);
  assert.doesNotMatch(html, /\bZach\b|&lt;3 French|id="gift"|<script[^>]+src=/i);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(match[1]), `Unresolved internal link: ${match[1]}`);
  }
  assert.match(read('.github/workflows/release.yml'), /- '!implementations\/\*\*'/);
});


test('editorial guide keeps the practice prompt collapsed and uses atmospheric monochrome', () => {
  const html = read('implementations/ai-first-design-guide/index.html');
  assert.match(html, /<details class="ai-prompt practice-prompt" id="practice-with-ai"><summary>Practice with AI<\/summary>/);
  assert.match(html, /<div class="ai-hiring future-thinking"><h3 class="gradient">/);
  assert.match(html, /<stop class="beam-mid" offset="\.46" stop-color="#a6a6ab">/);
  assert.doesNotMatch(html, /GvW4TTJeFUk|photographers sharing/i);
  assert.match(html, /images\.unsplash\.com\/photo-1776779399573-0c19831317df/);
  assert.doesNotMatch(html, /unsplash\.com\/photos\/l16OjjNeGYk\/download/);
  assert.match(html, /\.resources\{display:block;max-width:820px\}/);
  const cover = readFileSync(new URL('../assets/brand/fpe-guide-cover.webp', import.meta.url));
  assert.ok(html.includes('data:image/webp;base64,' + cover.toString('base64')));
  assert.deepEqual(readFileSync(new URL('../dist/assets/brand/fpe-guide-cover.webp', import.meta.url)), cover);
  assert.match(read('dist/index.html'), /class="example-art"[^>]*src="assets\/brand\/fpe-guide-cover\.webp"/);
  assert.ok(read('dist/offline.html').includes('data:image/webp;base64,' + cover.toString('base64')));
});


test('material research is recovered exactly and the hosted and offline examples have their assets', () => {
  const manifest = JSON.parse(read('assets/materials/manifest.json'));
  assert.equal(manifest.researchCommit, 'a3d779f8548e4fe1ca493d1eae55d3e6486a75ef');
  assert.equal(manifest.assets.length, 26);
  for (const { path, sha, size } of manifest.assets) {
    const original = readFileSync(new URL('../' + path, import.meta.url));
    assert.equal(original.length, size);
    const digest = createHash('sha1').update('blob ' + size + '\0').update(original).digest('hex');
    assert.equal(digest, sha, path);
    assert.deepEqual(readFileSync(new URL('../dist/' + path, import.meta.url)), original);
  }
  const page = read('dist/index.html');
  const offline = read('dist/offline.html');
  const options = [...page.matchAll(/<button[^>]*\bmaterial-option\b[^>]*>/g)].map((m) => m[0]);
  assert.equal(options.length, 6);
  assert.equal(options.filter((tag) => tag.includes('aria-pressed="true"')).length, 1);
  assert.doesNotMatch(page, /<video[^>]*\scontrols(?:=|\s|>)/);
  assert.match(page, /<video[^>]*preload="none"[^>]*width="1280" height="720"[^>]*motion-study-poster\.webp/);
  assert.match(read('site/styles.css'), /\.motion-feature video \{[^}]*width: 100%; height: auto;[^}]*aspect-ratio: 16\/9; object-fit: contain/);
  assert.match(page, /assets\/materials\/monochrome\/motion-study\.mp4/);
  assert.doesNotMatch(page, /fpe-motion-study\.mp4"[^>]*type="video|shader-poster/);
  assert.doesNotMatch(offline, /(?:src|href|data-art|data-mark|poster)="assets\/materials\//);
  assert.match(offline, /data:video\/mp4;base64,/);
  assert.match(offline, /data:text\/html;base64,/);
  assert.equal(read('dist/implementations/ai-first-design-guide/index.html'), read('implementations/ai-first-design-guide/index.html'));
  const view = read('dist/implementations/ai-first-design-guide/view.html');
  assert.match(page, /href="implementations\/ai-first-design-guide\/view.html">Open example/);
  assert.match(view, /href="index.html" download="Applying-in-an-AI-first-Design-World.html">Download HTML/);
  assert.match(view, /<link rel="stylesheet" href="guide.css">/);
  assert.match(view, /<script src="guide.js"><\/script>/);
  assert.doesNotMatch(view, /<style[\s>]|<script>|<[^>]+\sstyle="/);
  assert.ok(read('dist/implementations/ai-first-design-guide/guide.css').includes('.guide-prompt-note'));
  assert.ok(read('dist/implementations/ai-first-design-guide/guide.js').includes('data-time'));
  assert.match(offline, /download="Applying-in-an-AI-first-Design-World.html">Download example/);
});


test('the default identity and the landing page carry no fuchsia, violet or gradient branding', () => {
  const magenta = (hex) => { const [r, g, b] = [1,3,5].map((i) => parseInt(hex.slice(i,i+2),16)); return r - g > 24 && b - g > 24; };
  for (const mode of ['light','dark']) {
    for (const [name, value] of Object.entries(token.semantic[mode])) assert.ok(!magenta(color(value)), `${mode}.${name} ${color(value)}`);
    const background = color(token.semantic[mode].background);
    for (const n of [1,2,3,4,5]) assert.ok(ratio(color(token.semantic[mode][`chart-${n}`]), background) >= 3, `${mode} chart-${n}`);
    assert.equal(new Set([1,2,3,4,5].map((n) => color(token.semantic[mode][`chart-${n}`]))).size, 5);
  }
  assert.doesNotMatch(read('dist/index.html'), /fpe-mark-gradient|swatch-bright|swatch-gradient|fuchsia|expression=/i);
});

test('every material study ships with art, thumbnail and monogram, and works offline', () => {
  const page = read('dist/index.html');
  const offline = read('dist/offline.html');
  const studies = ['liquid-silver', 'porcelain', 'silk', 'smoked-glass', 'graphite', 'pumice'];
  for (const study of studies) {
    for (const file of [`${study}.webp`, `${study}-thumbnail.webp`, `fpe-${study}.png`]) {
      assert.deepEqual(readFileSync(new URL('../dist/assets/materials/monochrome/' + file, import.meta.url)), readFileSync(new URL('../assets/materials/monochrome/' + file, import.meta.url)), file);
    }
  }
  assert.match(page, /src="assets\/materials\/monochrome\/liquid-silver\.webp"/);
  assert.doesNotMatch(offline, /assets\/materials\/monochrome\//);
  assert.match(page, /id="studies-title">More studies/);
  const studyFiles = ['eidolon.webp', 'scribe.webp', 'interstice.webp', 'caustic.webp', 'umbra.webp', 'speculum.webp', 'penumbra.webp', 'alba.webp'];
  for (const file of studyFiles) {
    const source = readFileSync(new URL('../assets/materials/studies/' + file, import.meta.url));
    assert.deepEqual(readFileSync(new URL('../dist/assets/materials/studies/' + file, import.meta.url)), source);
    assert.ok(offline.includes('data:image/webp;base64,' + source.toString('base64')));
    assert.ok(page.includes(`src="assets/materials/studies/${file}"`));
  }
  assert.equal((page.match(/class="study"/g) ?? []).length, studyFiles.length);
  assert.match(read('site/styles.css'), /\.study img \{[^}]*aspect-ratio: 16\/9; object-fit: contain/);
  assert.doesNotMatch(offline, /assets\/materials\/studies\//);
});

test('editorial navigation is clear, material frames are filled and motion is viewport-controlled', () => {
  const page = read('dist/index.html');
  const css = read('site/styles.css');
  const hero = page.match(/<div class="hero-actions">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(hero);
  assert.match(hero, /href="#materials">Explore materials<\/a>/);
  assert.match(hero, /href="#install">Get started<\/a>/);
  assert.doesNotMatch(hero, /[↗↘↓→]/);
  assert.match(css, /\.material-stage img \{[^}]*object-fit: cover/);
  assert.match(page, /id="theme-toggle"[^>]*aria-label="Switch to light theme"|aria-label="Switch to light theme"[^>]*id="theme-toggle"/);
  assert.match(page, /id="menu-toggle"/);
  for (const id of ['top', 'main', 'foundations', 'materials', 'components', 'motion', 'implementations', 'install']) {
    assert.ok(page.includes(`id="${id}"`), `anchor #${id}`);
  }
  assert.match(read('LICENSE'), /assets\/brand\/ and assets\/materials\//);
  assert.match(read('LICENSES/BRAND-ASSETS.md'), /`assets\/brand\/` and `assets\/materials\/`/);
  assert.doesNotMatch(page, /id="play-motion"/);
  assert.match(read('site/App.tsx'), /<Motion enabled=\{!reduced && !paused\}/);
  assert.match(read('site/Sections.tsx'), /observer\.observe\(film\.current\)/);
  assert.match(page, /<div class="motion-grid" id="motion-examples">/);
  assert.equal((page.match(/class="motion-demo-stage [^"]+" aria-hidden="true"/g) ?? []).length, 3);
  assert.doesNotMatch(css, /\.motion-[^{]*\{[^}]*infinite/);
  for (const [name, time] of [['demo-stage', 'fast'], ['transition', 'slow'], ['expression', 'expressive']]) {
    assert.match(css, new RegExp(`\\.motion-${name} \\{[^}]*--motion-time: var\\(--fpe-motion-${time}\\)`));
  }
  assert.match(page, /class="example-art"[^>]*src="assets\/brand\/fpe-guide-cover\.webp"/);
  assert.match(css, /\.example-visual \{[^}]*aspect-ratio: 16\/9/);
  assert.match(css, /\.example-art \{[^}]*object-fit: cover/);
  assert.doesNotMatch(page, /<linearGradient/);
});

test('the landing page keeps one route to the material files and no stray demo links', () => {
  const page = read('dist/index.html');
  const section = (id) => page.match(new RegExp(`<section id="${id}"[\\s\\S]*?(?=<section id="|</main>)`))?.[0];
  assert.doesNotMatch(section('components'), /<a |<details|role="status"/);
  assert.deepEqual([...section('materials').matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]), ['https://github.com/ogfrench/fpe-design-system/tree/main/assets/materials']);
  assert.doesNotMatch(section('materials'), /\sdownload=/);
  assert.equal((page.match(/>Explore materials</g) ?? []).length, 1);
});

test('the built reference satisfies the style policy and keeps its public script and style paths', () => {
  const page = read('dist/index.html');
  assert.doesNotMatch(page, /<[^>]+\sstyle="/);
  assert.doesNotMatch(page, /<style|<!--app-->/);
  assert.match(page, /<script type="module" crossorigin src="\.\/app\.js"><\/script>/);
  assert.match(page, /<link rel="stylesheet" crossorigin href="\.\/styles\.css">/);
  assert.doesNotMatch(read('netlify.toml'), /unsafe-inline|unsafe-eval/);
  const offline = read('dist/offline.html');
  assert.doesNotMatch(offline, /src="\.\/app\.js"|href="\.\/styles\.css"/);
  assert.match(offline, /<script type="module">/);
});

test('the reference page documents typography without a redundant semantic swatch gallery', () => {
  const page = read('dist/index.html');
  assert.doesNotMatch(page, /id="roles-title"|class="role-chip/);
  const { size, weight, leading } = token.typography;
  for (const type of ['display', 'heading', 'subheading', 'body']) {
    const spec = `${size[type].$value} / ${weight[type].$value} / ${leading[type].$value}`;
    assert.match(page, new RegExp(`type-sample-${type}">[^<]+</dd><dd class="type-spec">${spec.replaceAll('.', '\\.')}</dd>`));
  }
  assert.ok(page.includes(`<dd class="type-spec">${size.label.$value} / ${weight.label.$value}</dd>`));
});

test('material previews keep their color, code uses Plex Mono and small text stays at the label size', () => {
  const css = read('site/styles.css');
  assert.doesNotMatch(css, /grayscale\(/);
  assert.match(css, /\.terminal code \{ font: inherit; \}/);
  const sizes = [...css.matchAll(/font(?:-size)?:[^;]*?\b(\d+(?:\.\d+)?)px/g)].map((m) => Number(m[1]));
  assert.ok(Math.min(...sizes) >= parseFloat(token.typography.size.label.$value));
});

test('each status example has a word and its own icon and uses no status color', () => {
  const page = read('dist/index.html');
  const css = read('site/styles.css');
  const list = page.match(/<ul class="badge-row"[^>]*>(.*?)<\/ul>/)?.[1];
  assert.ok(list);
  const states = [...list.matchAll(/<li[^>]*class="[^"]*\bpill\b[^"]*"[^>]*><svg class="status-icon"[^>]*aria-hidden="true"[^>]*><path d="([^"]+)"(?:\/>|><\/path>)<\/svg>([^<]+)<\/li>/g)];
  assert.deepEqual(states.map((m) => m[2]), ['Draft', 'Published', 'Needs review', 'Failed']);
  assert.equal(new Set(states.map((m) => m[1])).size, states.length);
  assert.doesNotMatch(css, /var\(--fpe-(?:success|warning|danger)/);
});

test('editorial navigation uses quiet text links without flattening functional button examples', () => {
  const page = read('dist/index.html');
  const css = read('site/styles.css');
  const hero = page.match(/<div class="hero-actions">([\s\S]*?)<\/div>/)?.[1];
  const example = page.match(/<div class="example-actions">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(hero && example);
  for (const actions of [hero, example]) {
    assert.match(actions, /class="text-link editorial-primary"/);
    assert.doesNotMatch(actions, /button-primary|button-outline/);
  }
  assert.match(css, /\.text-link, \.logo-download \{[^}]*min-height: 44px;[^}]*text-decoration: underline/);
  assert.match(css, /a:focus-visible, button:focus-visible[^}]*outline: 2px solid var\(--ring\)/);
  assert.match(css, /\.terminal-header button \{[^}]*min-height: 44px;[^}]*text-decoration: underline/);
  assert.match(read('site/Components.tsx'), /button-primary sample-button/);
  assert.match(read('site/Components.tsx'), /button-secondary sample-button/);
  assert.match(read('site/Components.tsx'), /button-text-action sample-button/);
  assert.doesNotMatch(read('site/Components.tsx'), /button-outline|button-ghost/);
  assert.match(css, /\.button-primary, \.button-secondary, \.button-text-action \{ min-height: 44px; min-width: 44px;[^}]*transition: none; \}/);
  assert.match(css, /\.button-text-action \{[^}]*text-decoration: underline/);
});


test('product-first identity preserves credit and places the approved silent film last, without visible context', () => {
  const page = read('dist/index.html');
  const offline = read('dist/offline.html');
  assert.match(page, /<h1 id="hero-title">FPE design system<\/h1>/);
  assert.match(page, /<title>FPE \| Design System<\/title>/);
  assert.doesNotMatch(page, /<section id="(?:work|design-system|connect)"|François<br\s*\/?>Prévot|fpe-showcase-social\.jpg/);
  const motion = page.match(/<section id="motion"[\s\S]*?<\/section>/)?.[0];
  assert.ok(motion);
  assert.doesNotMatch(motion, /id="silver-dunes"/);
  const figure = page.match(/<figure class="dunes-finale section-wrap" id="silver-dunes"[\s\S]*?<\/figure>/)?.[0];
  assert.ok(figure);
  assert.match(figure, /alt="Layered silver dunes receding into a glimmering sky"/);
  assert.doesNotMatch(figure, /<figcaption|<h[1-6]|<p>|<button|<span/);
  assert.match(page, /id="silver-dunes"[\s\S]*?<\/figure><\/main><footer/);
  const install = page.match(/<section id="install"[\s\S]*?<\/section>/)?.[0];
  assert.match(install, /id="agentic-workflow"/);
  assert.match(install, /href="https:\/\/github\.com\/ogfrench\/fpe-agentic-workflow"/);
  assert.match(install, /<h3>Agentic Workflow<\/h3>/);
  assert.doesNotMatch(page, /Use for:|material-use|motion-film-meta|0:54/);
  assert.doesNotMatch(figure, /<video/);
  const dunes = read('site/SilverDunes.tsx');
  assert.match(dunes, /!reduced && !paused && visible && foreground/);
  assert.match(dunes, /if \(eligible\) setActivated\(true\)/);
  assert.match(dunes, /activated && !reduced \? \(/);
  const dunesVideo = dunes.match(/<video\b[\s\S]*?\/>/)?.[0];
  assert.ok(dunesVideo, 'Silver Dunes must retain its video');
  assert.doesNotMatch(dunesVideo, /\s(?:controls|autoPlay|loop)(?=\s|=|\/?>)/i);
  assert.match(dunesVideo, /\smuted\b/);
  assert.match(dunesVideo, /\splaysInline\b/);
  assert.match(dunesVideo, /preload="none"/);
  assert.match(dunesVideo, /silver-dunes-v8-silent\.mp4/);
  assert.match(dunes, /<Button\b[\s\S]*?className="dunes-control"[\s\S]*?aria-label=\{label\}[\s\S]*?onClick=\{toggle\}/);
  for (const action of ['Pause', 'Play', 'Replay']) assert.ok(dunes.includes(`${action} Silver Dunes`));
  assert.match(dunes, /onEnded=\{/);
  assert.match(dunes, /element\.currentTime = 0/);
  assert.match(dunes, /new IntersectionObserver\(/);
  assert.match(dunes, /document\.addEventListener\('visibilitychange'/);
  assert.doesNotMatch(dunes, /onPause=\{[\s\S]*?setManualPaused\(true\)/);
  assert.match(dunes, /if \(!eligible \|\| manualPaused\) element.pause\(\)/);
  for (const [file, type] of [['silver-dunes-v8-poster.webp', 'image/webp'], ['silver-dunes-v8-silent.mp4', 'video/mp4']]) {
    const source = readFileSync(new URL('../assets/brand/showcase/' + file, import.meta.url));
    assert.deepEqual(readFileSync(new URL('../dist/assets/brand/showcase/' + file, import.meta.url)), source);
    assert.ok(offline.includes('data:' + type + ';base64,' + source.toString('base64')));
    assert.ok(!offline.includes('assets/brand/showcase/' + file));
  }
});

test('Silver Dunes playback controls preserve a large hit area but stay visually quiet', () => {
  const css = read('site/styles.css');
  const control = css.match(/\.dunes-finale \.dunes-control \{[^}]+\}/)?.[0];
  const icon = css.match(/\.dunes-finale \.dunes-control svg \{[^}]+\}/)?.[0];
  assert.ok(control && icon);
  assert.match(control, /width: 44px;[\s\S]*height: 44px;[\s\S]*min-width: 44px;[\s\S]*min-height: 44px;/);
  assert.match(control, /background: transparent;/);
  assert.doesNotMatch(control, /opacity: 0/);
  assert.match(icon, /width: 28px;[\s\S]*height: 28px;/);
  assert.match(css, /@media \(hover: hover\) and \(pointer: fine\) \{\s*\.dunes-finale \.dunes-control \{\s*opacity: 0;\s*\}\s*\.dunes-finale \.dunes-frame:hover \.dunes-control,\s*\.dunes-finale \.dunes-control:focus-visible \{\s*opacity: 1;/);
  assert.match(css, /\.dunes-finale \.dunes-control:focus-visible \{\s*outline: 2px solid #fff;/);
  assert.match(css, /@media \(forced-colors: active\) \{\s*\.dunes-finale \.dunes-control \{\s*color: ButtonText;\s*opacity: 1;/);
});
