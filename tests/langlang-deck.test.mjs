import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function loadPxRuntime(files = ['pixel/px.js', 'pixel/cast.js', 'pixel/props.js', 'pixel/scenes.js']) {
  const defined = {};
  const ctx = {
    window: {},
    HTMLElement: class HTMLElement {},
    customElements: {
      define(tag, ctor) { defined[tag] = ctor; },
    },
    Reflect,
    Object,
    Array,
    Math,
    parseInt,
    parseFloat,
    isNaN,
    encodeURIComponent,
    setInterval: () => 0,
    clearInterval: () => {},
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const rel of files) {
    vm.runInContext(readText(rel), ctx, { filename: rel });
  }
  return { lib: ctx.PX.lib, PxArt: defined['px-art'] };
}

function loadPxLib(files = ['pixel/px.js', 'pixel/cast.js', 'pixel/props.js', 'pixel/scenes.js']) {
  return loadPxRuntime(files).lib;
}

function contrastRatio(hexA, hexB) {
  const lum = (hex) => {
    const clean = hex.replace('#', '');
    const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255).map((c) =>
      c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    );
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const l1 = Math.max(lum(hexA), lum(hexB));
  const l2 = Math.min(lum(hexA), lum(hexB));
  return (l1 + 0.05) / (l2 + 0.05);
}

function extractDefsIds(svg) {
  const defsBlocks = [...svg.matchAll(/<defs>([\s\S]*?)<\/defs>/gi)].map((m) => m[1]);
  const ids = [];
  for (const block of defsBlocks) {
    for (const m of block.matchAll(/\bid="([^"]+)"/g)) {
      ids.push(m[1]);
    }
  }
  return ids;
}

test('Task 1: cast exports all required keys with Spec §5.2 relative heights', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/cast.js']);
  const required = [
    'ngokhong-dung', 'ngokhong-chibi', 'ngokhong-di',
    'tang-dung', 'tang-chibi', 'tang-di',
    'batgioi-dung', 'batgioi-di',
    'satang-dung', 'satang-di',
    'bach-ma',
    'bo-de', 'quan-am', 'thai-thuong', 'nguyen-thuy', 'thai-bach', 'thien-than',
    'chuyengia-ban', 'chuyengia-dau',
  ];
  for (const name of required) {
    assert.ok(lib[name], `missing PX.lib['${name}']`);
    assert.equal(typeof lib[name].svg, 'string', `PX.lib['${name}'].svg must be a string`);
    assert.ok(lib[name].wPx > 0 && lib[name].hPx > 0, `PX.lib['${name}'] needs positive dimensions`);
  }

  assert.equal(lib['ngokhong-dung'].wPx, 116);
  assert.equal(lib['ngokhong-dung'].hPx, 132);
  assert.equal(lib['ngokhong-chibi'].wPx, 116);
  assert.equal(lib['ngokhong-chibi'].hPx, 132);
  assert.equal(lib['ngokhong-di'].wPx, 128);
  assert.equal(lib['ngokhong-di'].hPx, 132);

  assert.equal(lib['tang-dung'].wPx, 78);
  assert.equal(lib['tang-dung'].hPx, 84);
  assert.equal(lib['tang-chibi'].wPx, 78);
  assert.equal(lib['tang-chibi'].hPx, 84);
  assert.equal(lib['tang-di'].wPx, 130);
  assert.equal(lib['tang-di'].hPx, 126);

  assert.equal(lib['batgioi-dung'].wPx, 94);
  assert.equal(lib['batgioi-dung'].hPx, 94);
  assert.equal(lib['batgioi-di'].wPx, 108);
  assert.equal(lib['batgioi-di'].hPx, 94);

  assert.equal(lib['satang-dung'].wPx, 102);
  assert.equal(lib['satang-dung'].hPx, 98);
  assert.equal(lib['satang-di'].wPx, 122);
  assert.equal(lib['satang-di'].hPx, 106);

  assert.equal(lib['bach-ma'].wPx, 96);
  assert.equal(lib['bach-ma'].hPx, 78);

  assert.ok(lib['ngokhong-dung'].hPx > lib['satang-dung'].hPx);
  assert.ok(lib['satang-dung'].hPx > lib['batgioi-dung'].hPx);
  assert.ok(lib['batgioi-dung'].hPx > lib['tang-dung'].hPx);
});

test('Task 1: each cast SVG matches Spec §5.2 poster palette and omits old off-model parts', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/cast.js']);

  const boar = lib['batgioi-dung'].svg;
  for (const hex of ['#9C6C48', '#E8DF52', '#DF8B75', '#F6F3E6', '#328273', '#448764', '#D8BC55', '#7A5B3E', '#7E8686']) {
    assert.ok(boar.includes(hex), `batgioi-dung missing poster color ${hex}`);
  }
  assert.ok(!boar.includes('#C24334'), 'batgioi-dung must not have old red tunic #C24334');

  const frogStand = lib['tang-dung'].svg;
  for (const hex of ['#839E59', '#DCE4CE', '#C84B35', '#E08E5B', '#B4AF6F', '#C84328', '#D1A04E']) {
    assert.ok(frogStand.includes(hex), `tang-dung missing poster color ${hex}`);
  }
  assert.ok(!frogStand.includes('#F7F2E6') && !frogStand.includes('#D5D7CC'), 'tang-dung must stand on two feet without horse');

  const frogWalk = lib['tang-di'].svg;
  assert.ok(frogWalk.includes('#839E59') && frogWalk.includes('#C84328') && frogWalk.includes('#D5D7CC'), 'tang-di must have frog monk riding white pony #D5D7CC');

  const gorilla = lib['ngokhong-dung'].svg;
  for (const hex of ['#362F29', '#DC682F', '#E4DFD3', '#FFFFFF', '#9D9C70', '#D8C374', '#D5A438', '#463018', '#C9BA8B', '#5B7A80']) {
    assert.ok(gorilla.includes(hex), `ngokhong-dung missing poster color ${hex}`);
  }
  assert.ok(!gorilla.includes('ll-gor-vest'), 'ngokhong-dung must not wear old yellow vest');

  const weasel = lib['satang-dung'].svg;
  for (const hex of ['#C4B051', '#A6A497', '#362E23', '#7C5230', '#54657D', '#ACAE99', '#686135', '#B89B58']) {
    assert.ok(weasel.includes(hex), `satang-dung missing poster color ${hex}`);
  }

  const pony = lib['bach-ma'].svg;
  for (const hex of ['#D5D7CC', '#78766A', '#8A6A42']) {
    assert.ok(pony.includes(hex), `bach-ma missing poster color ${hex}`);
  }
});

test('Task 1: SVG <defs> IDs in cast.js are globally unique across all keys', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/cast.js']);
  const seen = new Map();
  for (const [key, spec] of Object.entries(lib)) {
    if (!spec.svg) continue;
    for (const id of extractDefsIds(spec.svg)) {
      assert.ok(!seen.has(id), `duplicate SVG <defs> id="${id}" in '${key}' (already used in '${seen.get(id)}')`);
      seen.set(id, key);
    }
  }
});

test('Task 1: pixel/catalog.html handles SVG specs without unconditional spec.palette and includes bach-ma', () => {
  const html = readText('pixel/catalog.html');
  assert.ok(!/Object\.keys\(spec\.palette\)/.test(html) || /spec\.palette\s*\?/.test(html), 'catalog.html must guard spec.palette for vector SVG entries');
  assert.ok(html.includes('bach-ma'), 'catalog.html must categorize bach-ma in cast list');
  assert.ok(html.includes('wPx') && html.includes('hPx'), 'catalog.html must display SVG wPx x hPx dimensions');
});

test('Task 2: co-anh-hung banner and updated daylight props match Spec §5.1', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/props.js']);
  const flag = lib['co-anh-hung'];
  assert.ok(flag, "missing PX.lib['co-anh-hung']");
  assert.equal(flag.wPx, 96);
  assert.equal(flag.hPx, 196);
  assert.ok(flag.svg.includes('#7A5C3E'), 'co-anh-hung missing wooden pole #7A5C3E');
  assert.ok(flag.svg.includes('#DC5E32') || flag.svg.includes('#C65C34'), 'co-anh-hung missing vermilion banner color');
  assert.ok(flag.svg.includes('#C4B082'), 'co-anh-hung missing khaki serrated trim #C4B082');
  assert.ok(flag.svg.includes('#F2EDE0'), 'co-anh-hung missing stitched cream-white top sleeve #F2EDE0');
  assert.ok(flag.svg.includes('rig-banner-spar'), 'co-anh-hung must include rig-banner-spar suspension sway');
  assert.ok(flag.svg.includes('rig-banner-wave'), 'co-anh-hung must use cloth-only rig-banner-wave animation');
  for (const cls of ['flag-w-trim', 'flag-w-cloth', 'flag-w-cal']) {
    assert.ok(flag.svg.includes(cls), `co-anh-hung missing traveling-wave path class ${cls}`);
  }
  const stylesCss = readText('styles.css');
  assert.ok(stylesCss.includes('@keyframes flag-wave-cloth'), 'styles.css missing @keyframes flag-wave-cloth');
  assert.ok(stylesCss.includes('@supports (d: path('), 'styles.css missing @supports (d: path(...) feature query');
  assert.ok(flag.svg.includes('fill-rule="evenodd"'), 'co-anh-hung must render vector brush calligraphy paths');
  assert.ok(!flag.svg.includes('<text') && !flag.svg.includes('SimSun') && !flag.svg.includes('KaiTi'), 'co-anh-hung must not fall back to system <text> fonts');
  for (const ch of ['盖', '世', '英', '雄']) {
    assert.ok(flag.svg.includes(ch), `co-anh-hung missing calligraphy character ${ch}`);
  }

  for (const k of ['may-1', 'may-2', 'may-3']) {
    assert.ok(lib[k].svg.includes('#F3F8F3') && lib[k].svg.includes('#D2E3DB'), `${k} must use gouache cumulus cloud colors`);
  }
  assert.ok(lib['nui'].svg.includes('#88A5A1'), 'nui must use misty teal-slate #88A5A1');
  assert.ok(lib['mui-ten-phai'].svg.includes('#C65C34'), 'mui-ten-phai must use high-contrast #C65C34');
  assert.ok(lib['mui-ten-xuong-19'].svg.includes('#C65C34'), 'mui-ten-xuong-19 must use high-contrast #C65C34');
});

test('Task 2: canh-kinh-thu, canh-tay-tien, and 3-band canh-len-duong use daylight gouache palette', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/scenes.js']);
  for (const k of ['canh-kinh-thu', 'canh-tay-tien']) {
    const s = lib[k].svg;
    assert.equal(lib[k].wPx, 960);
    assert.equal(lib[k].hPx, 540);
    for (const hex of ['#7FBFBE', '#F3F8F3', '#D2E3DB', '#BACD7C', '#95B34F', '#567935', '#365420']) {
      assert.ok(s.includes(hex), `${k} missing daylight gouache color ${hex}`);
    }
  }
  assert.ok(lib['canh-tay-tien'].svg.includes('TÂY THIÊN'), 'canh-tay-tien must retain TÂY THIÊN signpost/temple context');

  const s8Html = readText('index.html');
  const s8Rows = [...s8Html.matchAll(/<px-art\s+name="canh-len-duong"\s+rows="(\d+)-(\d+)"/g)].map((m) => [
    parseInt(m[1], 10),
    parseInt(m[2], 10),
  ]);
  assert.equal(s8Rows.length, 3, 'Slide 8 must mount 3 canh-len-duong parallax bands');
  const expectedColors = ['#88A5A1', '#95B34F', '#608639'];
  s8Rows.forEach(([r0, r1], idx) => {
    const h = (r1 - r0) * 3.75;
    const out = lib['canh-len-duong'].scrollSvg(r0, r1, 960, h);
    assert.ok(out.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'), `band ${r0}-${r1} must start with <svg xmlns>`);
    assert.ok(out.endsWith('</svg>'), `band ${r0}-${r1} must end with </svg>`);
    assert.ok(out.includes(expectedColors[idx]), `band ${r0}-${r1} missing expected color ${expectedColors[idx]}`);
  });
});

test('Task 2: SVG <defs> IDs are globally unique across cast.js + props.js + scenes.js', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/cast.js', 'pixel/props.js', 'pixel/scenes.js']);
  const seen = new Map();
  for (const [key, spec] of Object.entries(lib)) {
    if (!spec.svg) continue;
    for (const id of extractDefsIds(spec.svg)) {
      assert.ok(!seen.has(id), `duplicate SVG <defs> id="${id}" in '${key}' (already used in '${seen.get(id)}')`);
      seen.set(id, key);
    }
  }
});

test('Task 3: index.html preserves all 59 slides, Slide 6 photo, and resolves 100% of <px-art name>', () => {
  const lib = loadPxLib();
  const html = readText('index.html');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);
  assert.equal(slides.length, 59, 'deck must preserve exact count of 59 <section class="slide"> elements');

  assert.ok(slides[4].includes('Ba câu hỏi – Ba cửa ải'), 'Slide 5 must be Ba câu hỏi – Ba cửa ải immediately before Tang Sanzang oath slide');
  assert.ok(slides[5].includes('assets/img/s05-photo.jpeg?v=6'), 'Slide 6 real-photo 3K celestial composite must remain mounted after Ba câu hỏi');
  assert.ok(slides[5].includes('s3-quote') && slides[5].includes('Bất thủ chân kinh, thệ bất hồi Đông Thổ'), 'Slide 6 must render the sacred quote via .s3-quote');
  const s03Buf = fs.readFileSync(path.join(ROOT, 'assets/img/s05-photo.jpeg'));
  assert.ok(s03Buf.length > 300000, 'Slide 6 3K Retina composite should be high-bitrate JPEG (>300KB)');
  assert.ok(!slides[5].includes('<px-art'), 'Slide 6 must not gain unexpected <px-art> elements');

  const artNames = [...html.matchAll(/<px-art\b[^>]*\bname="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(artNames.length > 20, 'expected px-art references across deck');
  for (const name of artNames) {
    assert.ok(lib[name], `<px-art name="${name}"> in index.html does not exist in PX.lib`);
  }
});

test('Task 3: Slides 1 and 5 stage the full poster cast in back-to-front z-order and Slide 8 carries the hero banner', () => {
  const html = readText('index.html');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  for (const [label, slide] of [['Slide 1 (cover)', slides[0]], ['Slide 3 (Tây Thiên)', slides[2]]]) {
    const names = [...slide.matchAll(/<px-art\b[^>]*\bname="([^"]+)"/g)].map((m) => m[1]);
    for (const req of ['co-anh-hung', 'bach-ma', 'ngokhong-dung', 'batgioi-dung', 'tang-dung', 'satang-dung']) {
      assert.ok(names.includes(req), `${label} missing <px-art name="${req}">`);
    }
    const iFlag = names.indexOf('co-anh-hung');
    const iPony = names.indexOf('bach-ma');
    const iGor = names.indexOf('ngokhong-dung');
    const iPig = names.indexOf('batgioi-dung');
    const iFrog = names.indexOf('tang-dung');
    const iWea = names.indexOf('satang-dung');
    assert.ok(iFlag < iGor && iPony < iGor, `${label}: co-anh-hung and bach-ma must sit behind ngokhong-dung`);
    assert.ok(iGor < iPig && iGor < iFrog && iGor < iWea, `${label}: ngokhong-dung must sit behind foreground trio`);
    const leftOf = (name) => parseInt(slide.match(new RegExp(`<px-art[^>]*name="${name}"[^>]*left:(\\d+)px`))?.[1] || '0', 10);
    assert.ok(
      leftOf('bach-ma') >= leftOf('satang-dung') + 100,
      `${label}: bach-ma (left:${leftOf('bach-ma')}) must stand clear to the right of satang-dung (left:${leftOf('satang-dung')}) so its head is never hidden`
    );
    assert.ok(
      leftOf('co-anh-hung') < leftOf('bach-ma') && slide.includes('horse-tether'),
      `${label}: bach-ma must be visibly tethered beside co-anh-hung with .horse-tether rope`
    );
  }

  const s8Names = [...slides[7].matchAll(/<px-art\b[^>]*\bname="([^"]+)"/g)].map((m) => m[1]);
  for (const req of ['co-anh-hung', 'ngokhong-di', 'tang-di', 'batgioi-di', 'satang-di']) {
    assert.ok(s8Names.includes(req), `Slide 8 missing <px-art name="${req}">`);
  }
});

test('Task 3: daylight contrast on Slides 1 & 12, Slide 15 daylight .char-hero window, .s-kinh roller integrity, and global SVG ID uniqueness', () => {
  const lib = loadPxLib();
  const html = readText('index.html');
  const css = readText('slides.css');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  assert.ok(slides[0].includes('#06101E') && slides[0].includes('#0C1E33'), 'Slide 1 cover must render starry night sky gradient');
  assert.ok(slides[0].includes('ll2-cv-moon') && slides[0].includes('cv-star-a'), 'Slide 1 cover must include giant glowing moon and twinkling starfield');
  assert.ok(/F88\s+TÀNG\s+KINH\s+CÁC/i.test(slides[0]) && slides[0].includes('TÀNG KINH CÁC') && slides[0].includes('ll2-cv-templeglow') && slides[0].includes('ll2-cv-templehalo') && slides[0].includes('ll2-cv-troof') && slides[0].includes('ll2-cv-troad'), 'Slide 1 cover must include glowing emerald-gold F88 Tang Kinh Cac pagoda and clear winding road');
  assert.ok(slides[0].includes('#FFE394') && slides[0].includes('#FCE8B2'), 'Slide 1 cover titles must use warm moonlight-honey gold (#FFE394 / #FCE8B2) on dark night sky');
  assert.ok(contrastRatio('#FFE394', '#0C1E33') >= 12, 'Slide 1 cover title #FFE394 must achieve >= 12:1 contrast on #0C1E33 night sky');

  assert.ok(!slides[11].includes('background:#0a3929'), 'Slide 12 must drop dark inline background:#0a3929');
  assert.ok(slides[11].includes('#153B28'), 'Slide 12 heading must use high-contrast #153B28 on daylight sky');

  assert.ok(/\.s-cover\s*\{[\s\S]*?#06101E/i.test(css), 'slides.css .s-cover must use #06101E dark night sky');
  assert.ok(/\.troi-xanh\s*\{[\s\S]*?#7FBFBE/i.test(css), 'slides.css .troi-xanh must use #7FBFBE daylight sky');
  assert.ok(/\.char-hero\s*\{[\s\S]*?#7FBFBE[\s\S]*?#95B34F/i.test(css), 'slides.css .char-hero must render daylight sky + grass window');
  assert.ok(/\.char-alias\s*\{[\s\S]*?rgba\(18,\s*48,\s*34/i.test(css) || /\.char-alias\s*\{[\s\S]*?#153B28/i.test(css), 'slides.css .char-alias must have dark pill backdrop over grass');
  assert.ok(/prefers-reduced-motion:\s*reduce/.test(css), 'slides.css must pause px-art SVG animations under prefers-reduced-motion: reduce');
  assert.ok(/\.char-head\s+\.char-badge\s*\{/.test(css), 'slides.css must scope yellow P1/P2 pill to .char-head .char-badge so corner .char-badge has no yellow circle');

  const kinhCount = (html.match(/data-fx="cuon"/g) || []).length;
  assert.equal(kinhCount, 5, 'all 5 Act opener slides must preserve data-fx="cuon"');
  assert.ok(css.includes('.kinh-roller'), 'slides.css must preserve .kinh-roller for deck.js');

  const seen = new Map();
  for (const [key, spec] of Object.entries(lib)) {
    if (!spec.svg) continue;
    for (const id of extractDefsIds(spec.svg)) {
      assert.ok(!seen.has(id), `duplicate SVG <defs> id="${id}" in '${key}' (already used in '${seen.get(id)}')`);
      seen.set(id, key);
    }
  }
  const htmlDefsIds = extractDefsIds(html);
  for (const id of htmlDefsIds) {
    assert.ok(!seen.has(id), `inline index.html <defs> id="${id}" collides with PX.lib['${seen.get(id)}']`);
    seen.set(id, 'index.html');
  }
});

test('Final review: px.js scopes SVG <defs> IDs uniquely across all mounted <px-art> instances in index.html', () => {
  const { PxArt } = loadPxRuntime();
  const html = readText('index.html');
  const mounts = [...html.matchAll(/<px-art\b([^>]*)>/g)].map((m) => m[1]);
  const liveIds = new Map();
  for (const id of extractDefsIds(html)) {
    liveIds.set(id, 'index.html-inline');
  }

  let svgMounts = 0;
  for (const attrStr of mounts) {
    if (/\bscroll=/.test(attrStr)) continue;
    const nameMatch = attrStr.match(/\bname="([^"]+)"/);
    assert.ok(nameMatch, `px-art missing name attribute: ${attrStr}`);
    const pxMatch = attrStr.match(/\bpx="([^"]+)"/);
    const attrs = { name: nameMatch[1], ...(pxMatch ? { px: pxMatch[1] } : {}) };
    const el = Object.create(PxArt.prototype);
    el.style = {};
    el.innerHTML = '';
    el.getAttribute = (k) => (k in attrs ? attrs[k] : null);
    el.hasAttribute = (k) => k in attrs;
    el.render();
    if (!el.innerHTML.includes('<svg')) continue;
    svgMounts++;

    const localIds = new Set();
    for (const m of el.innerHTML.matchAll(/\bid="([^"]+)"/g)) {
      const id = m[1];
      assert.ok(!liveIds.has(id), `duplicate live DOM SVG id="${id}" when mounting <px-art name="${attrs.name}"> (already mounted by ${liveIds.get(id)})`);
      liveIds.set(id, `${attrs.name}#${svgMounts}`);
      localIds.add(id);
    }
    for (const m of el.innerHTML.matchAll(/url\(#([^)]+)\)/g)) {
      assert.ok(localIds.has(m[1]), `broken url(#${m[1]}) inside mounted <px-art name="${attrs.name}">`);
    }
  }
  assert.ok(svgMounts >= 80, `expected >= 80 mounted SVG <px-art> instances, got ${svgMounts}`);
});

test('Final review: WCAG AA >= 4.5:1 daylight contrast, Slide 12 horizon cleanliness, and corner badge clearance', () => {
  const html = readText('index.html');
  const css = readText('slides.css');
  const catalog = readText('pixel/catalog.html');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  const eyebrowColor = css.match(/\.cover-eyebrow\s*\{[^}]*color:\s*(#[0-9a-fA-F]{6})/)?.[1];
  assert.ok(eyebrowColor, 'missing .cover-eyebrow hex color');
  assert.ok(
    contrastRatio(eyebrowColor, '#0C1E33') >= 7.0,
    `.cover-eyebrow color ${eyebrowColor} on #0C1E33 night sky has contrast ${contrastRatio(eyebrowColor, '#0C1E33').toFixed(2)}:1 (< 7.0:1)`
  );

  const catH2Color = catalog.match(/\bh2\s*\{[^}]*color:\s*(#[0-9a-fA-F]{6})/)?.[1];
  assert.ok(catH2Color, 'missing catalog.html light-mode h2 hex color');
  assert.ok(
    contrastRatio(catH2Color, '#7FBFBE') >= 4.5,
    `catalog.html h2 color ${catH2Color} on #7FBFBE has contrast ${contrastRatio(catH2Color, '#7FBFBE').toFixed(2)}:1 (< 4.5:1)`
  );

  const sealMatch = css.match(/\.kinh-seal\s*\{[^}]*background:\s*(#[0-9a-fA-F]{6})\s*;\s*color:\s*(#[0-9a-fA-F]{6})/);
  assert.ok(sealMatch, 'missing .kinh-seal background/color');
  assert.ok(
    contrastRatio(sealMatch[1], sealMatch[2]) >= 4.5,
    `.kinh-seal ${sealMatch[2]} on ${sealMatch[1]} has contrast ${contrastRatio(sealMatch[1], sealMatch[2]).toFixed(2)}:1 (< 4.5:1)`
  );

  assert.ok(!slides[11].includes('<px-art name="nui"'), 'Slide 12 must not leave stray floating <px-art name="nui"> cutouts');
  assert.ok(slides[11].includes('s-scale-td') && slides[11].includes('s12-pavilion'), 'Slide 12 must use Tây Du parchment 3-wave escalation to 88POLI pavilion');

  const phaseBadges = [...html.matchAll(/<div class="char-badge" style="left:\d+px;top:(\d+)px;[^"]*">\s*<px-art name="ngokhong-di"/g)];
  assert.equal(phaseBadges.length, 5, 'expected 5 Act 3 phase overview ngokhong-di badges');
  for (const m of phaseBadges) {
    assert.ok(parseInt(m[1], 10) >= 450, `phase overview ngokhong-di top:${m[1]}px overlaps yellow bar at 447.4px (need >= 450px)`);
  }

  for (const [label, idx] of [['Slide 5', 4], ['Slide 11', 10]]) {
    const topMatch = slides[idx].match(/<div class="char-badge" style="left:\d+px;top:(\d+)px;[^"]*">\s*<px-art name="ngokhong-dung"/);
    assert.ok(topMatch, `${label} missing top-right ngokhong-dung corner badge`);
    assert.ok(parseInt(topMatch[1], 10) >= 29, `${label} ngokhong-dung top:${topMatch[1]}px grazes .topbar border at 28.5px (need >= 29px)`);
  }
});

test('Classic warm brush calligraphy font (Merienda) is bundled offline and applied to cover & narrative titles', () => {
  for (const rel of [
    'assets/fonts/merienda-vi.woff2',
    'assets/fonts/merienda-latin-ext.woff2',
    'assets/fonts/merienda-latin.woff2',
  ]) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `missing offline font file ${rel}`);
    const buf = fs.readFileSync(full);
    assert.ok(buf.length > 4000, `${rel} unexpectedly small (${buf.length} bytes)`);
    assert.equal(buf.subarray(0, 4).toString('ascii'), 'wOF2', `${rel} must start with wOF2 magic bytes`);
  }

  const baseCss = readText('styles.css');
  const slidesCss = readText('slides.css');
  const html = readText('index.html');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  assert.ok(/--f-brush:\s*"Merienda"/.test(baseCss), 'styles.css must define --f-brush with "Merienda"');
  assert.ok(!/Protest Revolution/i.test(baseCss), 'styles.css must no longer reference Protest Revolution');
  assert.ok(baseCss.includes('assets/fonts/merienda-vi.woff2'), 'styles.css must load offline Vietnamese woff2');
  assert.ok(baseCss.includes('assets/fonts/merienda-latin.woff2'), 'styles.css must load offline Latin woff2');
  assert.ok(/\.brush\s*\{[^}]*font-weight:\s*700[^}]*font-synthesis:\s*none/i.test(baseCss), 'styles.css .brush must use font-weight: 700 and font-synthesis: none');

  assert.ok(/<div class="brush"[^>]*>DỰ ÁN NỀN TẢNG<\/div>/.test(slides[0]), 'Slide 1 "DỰ ÁN NỀN TẢNG" must use class="brush"');
  assert.ok(/<div class="brush"[^>]*>88POLI<\/div>/.test(slides[0]), 'Slide 1 "88POLI" must use class="brush"');
  assert.ok(/\.cover-eyebrow\s*\{[^}]*var\(--f-brush\)/.test(slidesCss), 'slides.css .cover-eyebrow must use var(--f-brush)');
  assert.ok(/\.kinh-title\s*\{[^}]*var\(--f-brush\)/.test(slidesCss), 'slides.css .kinh-title must use var(--f-brush)');
  assert.ok(/\.kinh-seal\s*\{[^}]*var\(--f-brush\)/.test(slidesCss), 'slides.css .kinh-seal must use var(--f-brush)');
  assert.ok(/\.s3-quote\s*\{[^}]*var\(--f-brush\)[^}]*font-synthesis:\s*none/i.test(slidesCss), 'slides.css .s3-quote must use var(--f-brush) with font-synthesis: none');
  assert.ok(/\.s-cover\s+\.logo-box\s*\{[^}]*background:\s*transparent/i.test(slidesCss), 'Slide 1 .logo-box must have transparent background without white border box');
});

test('Wind-drifting leaves and swaying meadow grass animate cleanly with reduced-motion guard', () => {
  const baseCss = readText('styles.css');
  const slidesCss = readText('slides.css');
  const html = readText('index.html');
  const lib = loadPxLib(['pixel/px.js', 'pixel/scenes.js']);
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  for (const token of ['@keyframes grass-sway', '@keyframes tree-sway', '@keyframes leaf-path-a', '@keyframes leaf-path-b', '@keyframes leaf-path-c', '@keyframes leaf-flutter', '.grass-a', '.leaf-stream', '.leaf-flutter']) {
    assert.ok(baseCss.includes(token), `styles.css missing wind/grass motion definition ${token}`);
  }

  for (const cls of ['grass-a', 'grass-b', 'grass-c', 'tree-sway', 'leaf-stream', 'leaf-flutter', 'cv-leaves-fg']) {
    assert.ok(slides[0].includes(cls), `Slide 1 missing swaying grass / drifting leaf class ${cls}`);
  }
  assert.ok(slides[0].indexOf('class="bgimg cv-leaves-fg"') < slides[0].indexOf('<ol class="cover-flow"'), 'Slide 1 foreground leaves must paint behind .cover-flow');

  assert.ok(lib['canh-tay-tien'].svg.includes('grass-a') && lib['canh-tay-tien'].svg.includes('leaf-stream'), 'canh-tay-tien must include swaying grass and breeze leaves');
  assert.ok(lib['canh-kinh-thu'].svg.includes('grass-a'), 'canh-kinh-thu must include swaying grass');

  const rmBlock = slidesCss.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\}/)?.[0] || '';
  for (const cls of ['.grass-a', '.tree-sway', '.leaf-stream', '.leaf-flutter']) {
    assert.ok(rmBlock.includes(cls), `slides.css reduced-motion block missing ${cls}`);
  }
});

test('Slide 13 Westward tribulation map renders 4 rigged demon guardians, parchment map, and 5 Phase 2 sub-checkpoints', () => {
  const lib = loadPxLib(['pixel/px.js', 'pixel/cast.js']);
  const html = readText('index.html');
  const slidesCss = readText('slides.css');
  const catalog = readText('pixel/catalog.html');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);
  const s13 = slides[12];

  for (const boss of ['yeu-nhen', 'yeu-bachcot', 'yeu-nguu', 'yeu-thanhnguu']) {
    assert.ok(lib[boss], `missing PX.lib['${boss}']`);
    assert.ok(lib[boss].wPx >= 90 && lib[boss].hPx >= 90, `${boss} must be large readable boss sprite`);
    assert.ok(lib[boss].svg.includes('rig-idle-body') && lib[boss].svg.includes('rig-head'), `${boss} must include rigged animation groups`);
    assert.ok(s13.includes(`name="${boss}"`), `Slide 13 missing <px-art name="${boss}">`);
  }
  assert.ok(catalog.includes('yeu-'), 'pixel/catalog.html must categorize yeu-* demon guardians under cast');

  assert.ok(s13.includes('class="slide s-roadmap-map"'), 'Slide 13 must use .s-roadmap-map ancient parchment map layout');
  assert.ok(s13.includes('name="tang-di"') && s13.includes('map-pilgrim'), 'Slide 13 must include marching tang-di pilgrim on trail');
  for (const trib of ['ĐỘNG BÀN TƠ', 'BẠCH CỐT LĨNH', 'HỎA DIỆM SƠN', 'KIM ĐÂU SƠN']) {
    assert.ok(s13.includes(trib), `Slide 13 missing tribulation stronghold "${trib}"`);
  }
  for (const phase of ['Excel + VBA', 'Web lõi &amp; tra cứu', 'Quản trị &amp; 5C', 'Nối dữ liệu danh mục', 'So sánh &amp; 5C', 'Tổng quan &amp; Tìm kiếm', 'Bộ quản trị', 'Tính năng &amp; Văn bản', 'Đóng gói &amp; 2FA']) {
    assert.ok(s13.includes(phase), `Slide 13 missing roadmap milestone "${phase}"`);
  }

  const titleColor = slidesCss.match(/\.map-title\s*\{[^}]*color:\s*(#[0-9a-fA-F]{6})/)?.[1];
  assert.ok(titleColor, 'missing .map-title hex color');
  assert.ok(
    contrastRatio(titleColor, '#F0DFB8') >= 7.0,
    `.map-title ${titleColor} on #F0DFB8 parchment has contrast ${contrastRatio(titleColor, '#F0DFB8').toFixed(2)}:1 (< 7.0:1)`
  );
});

test('Cache-busting query strings in index.html and pixel/catalog.html stay bumped for latest CSS/JS assets', () => {
  const html = readText('index.html');
  const catalog = readText('pixel/catalog.html');

  const expectedMinVersions = {
    'styles.css': 14,
    'slides.css': 35,
    'pixel/px.js': 3,
    'pixel/cast.js': 14,
    'pixel/walk.js': 4,
    'pixel/props.js': 6,
    'pixel/scenes.js': 9,
    'deck.js': 20,
  };

  for (const [asset, minV] of Object.entries(expectedMinVersions)) {
    const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = html.match(new RegExp(`(?:href|src)="${escaped}\\?v=(\\d+)"`));
    assert.ok(match, `index.html must reference ${asset}?v=<N> for cache busting`);
    const actualV = parseInt(match[1], 10);
    assert.ok(
      actualV >= minV,
      `index.html ${asset}?v=${actualV} is stale (expected >= v=${minV})`
    );
  }

  const catalogAssets = {
    '../styles.css': 14,
    'px.js': 3,
    'cast.js': 14,
    'walk.js': 4,
    'props.js': 6,
    'scenes.js': 9,
  };
  for (const [asset, minV] of Object.entries(catalogAssets)) {
    const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = catalog.match(new RegExp(`(?:href|src)="${escaped}\\?v=(\\d+)"`));
    assert.ok(match, `pixel/catalog.html must reference ${asset}?v=<N> for cache busting`);
    const actualV = parseInt(match[1], 10);
    assert.ok(
      actualV >= minV,
      `pixel/catalog.html ${asset}?v=${actualV} is stale (expected >= v=${minV})`
    );
  }
});

test('All remaining slides follow unified Tây Du scroll / Bảo Kính concept and Act 5 (48–59) is complete with zero placeholders', () => {
  const html = readText('index.html');
  const slidesCss = readText('slides.css');
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  assert.equal(slides.length, 59, 'deck must keep exact 59 slides');
  assert.ok(!html.includes('[team bổ sung]'), 'Slide 56 must no longer contain [team bổ sung] placeholder');

  // Every non-scene content slide adopts .td-scroll (parchment Tây Du scroll) or .section (Bảo Kính gallery)
  const tdScrollIndices = [5, 9, 10, 11, 12, 14, 15, 17, 18, 19, 28, 33, 39, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 55, 56, 57];
  for (const n of tdScrollIndices) {
    assert.ok(
      /<section class="slide[^"]*\btd-scroll\b/.test(slides[n - 1]),
      `Slide ${n} must use .td-scroll Tây Du parchment concept`
    );
  }

  // Slide 14 OKR Nhanh - Dễ - Minh + 3-step spotlight
  const s14 = slides[13];
  for (const tok of ['NHANH', 'DỄ', 'MINH', 'data-step="1"', 'data-step="2"', 'data-step="3"', '≤ 3 giây', '2 → 1', '100%']) {
    assert.ok(s14.includes(tok), `Slide 14 OKR missing "${tok}"`);
  }

  // All 18 Act 3 screenshot slides retain .section Bảo Kính frame
  const sectionSlides = slides.filter((s) => /<section class="slide[^"]*\bsection\b/.test(s));
  assert.equal(sectionSlides.length, 18, 'expected 18 Act 3 Bảo Kính screenshot slides');
  assert.ok(slidesCss.includes('BẢO KÍNH 88POLI'), 'slides.css must style .section with BẢO KÍNH 88POLI Tây Du crest');

  // Act 5 verification (Slides 48-59)
  assert.ok(slides[47].includes('ll2-a5-s48-glow') && slides[47].includes('name="quan-am"') && slides[47].includes('SÔNG THÔNG THIÊN'), 'Slide 48 must feature Kiếp nạn 81 halo and Quan Âm');
  assert.ok(slides[48].includes('ll2-a5-s49-riv') && slides[48].includes('80 KIẾP NẠN') && slides[48].includes('KIẾP NẠN THỨ 81'), 'Slide 49 must render Sông Thông Thiên scene and 80 vs 81 comparison');
  assert.ok(slides[48].includes('s81-drifter') && slides[48].includes('s81-water-fg'), 'Slide 49 must float characters inside Sông Thông Thiên water');
  assert.ok(slides[49].includes('NAMTD.JR') && slides[49].includes('name="thai-thuong"') && slides[49].includes('Report Drill 11/9') && slides[49].includes('s50-out-arrows'), 'Slide 50 must render NAMTD.JR architecture with 3 separate outgoing arrows');
  const s50Arrows = slides[49].match(/<svg class="s50-out-arrows"[\s\S]*?<\/svg>/);
  assert.ok(s50Arrows && (s50Arrows[0].match(/<animateMotion/g) || []).length === 3 && !s50Arrows[0].includes('C18,'), 'Slide 50 must have 3 clean horizontal outgoing arrows');
  assert.ok(slides[50].includes('bi.v_phien_ban') && slides[50].includes('name="satang-dung"') && slides[50].includes('CHỈ ĐỌC') && slides[50].includes('bridge-flow-svg'), 'Slide 51 must show animated 6-step data bridge with read-only shield boundary');
  for (const tok of ['s-act5-screen', 'scr-radar-sweep', 'scr-scan-beam', 'scr-flow-in', 'scr-flow-out', 'ẢI 1', 'ẢI 2', 'ẢI 3', 'VÙNG 1', 'VÙNG 2', 'VÙNG 3']) {
    assert.ok(slides[51].includes(tok), `Slide 52 Screening animation missing "${tok}"`);
  }
  assert.ok(slides[52].includes('s-act5-trend') && slides[52].includes('BƯỚC 1: SCREENING') && slides[52].includes('Screening tổng quan') && slides[52].includes('tr-qtag'), 'Slide 53 must present Screening 6-period trend overview linked to 3 gates');
  for (const tok of ['s-act5-drill', 'drill-focus-bar', 'ĐỊNH HƯỚNG DRILL TỪ SCREENING', 'assets/demo/ascore_drill_tay_du_ky.html?v=5', 'tdk-frame', 'data-no-nav']) {
    assert.ok(slides[53].includes(tok), `Slide 54 guided Drill missing "${tok}"`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/demo/ascore_drill_tay_du_ky.html')), 'assets/demo/ascore_drill_tay_du_ky.html must exist for Slide 54 iframe');
  assert.ok(slides[54].includes('Report Drill quanh mốc 11/9') && slides[54].includes('name="batgioi-dung"'), 'Slide 55 must show A_SCORE bars, 3 bullet cards, and Bát Giới');
  assert.ok(slides[55].includes('ẢI 1') && slides[55].includes('ẢI 2') && slides[55].includes('ẢI 3') && slides[55].includes('g5-bullets') && slides[55].includes('name="ngokhong-dung"'), 'Slide 56 must mirror Slide 5 3 gates with concise bullet points and Ngộ Không');
  assert.ok(!slides[55].includes('GIẢI ĐƯỢC THỰC HIỆN') && slides[55].includes('ĐÃ ĐO THỰC TẾ'), 'Slide 56 must use plain-Vietnamese verdict ĐÃ ĐO THỰC TẾ');
  for (const n of [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59]) {
    assert.ok(!slides[n - 1].includes('—'), `Act 5 Slide ${n} must avoid em-dash clause breaks`);
  }
  assert.ok(!/800\s+[^;]*var\(--f-(body|head)\)/.test(slidesCss), 'slides.css must not use font-weight 800 on var(--f-body)/var(--f-head) (prevents Windows Arial Black Vietnamese glyph fallback)');
  const s56Badge = slides[55].match(/<div class="char-badge" style="left:\d+px;top:(\d+)px;[^"]*">\s*<px-art name="ngokhong-dung"/);
  assert.ok(s56Badge && parseInt(s56Badge[1], 10) >= 29, 'Slide 56 ngokhong-dung badge must clear .a5-eyebrow border (>= 29px)');
  for (const n of [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59]) {
    assert.ok(slides[n - 1].includes('<span class="pgno"></span>'), `Slide ${n} must use empty auto-numbered <span class="pgno"></span>`);
  }

  // Slide 57 Repeatable & Scalable pitch slide
  const sRs = slides[56];
  assert.ok(sRs.includes('s-act5-scale') && sRs.includes('REPEATABLE') && sRs.includes('SCALABLE'), 'Slide 57 must present Repeatable & Scalable pitch');
  assert.equal((sRs.match(/class="rs-node"/g) || []).length, 5, 'Slide 57 repeatable loop must have 5 steps');
  assert.equal((sRs.match(/class="rs-axis"/g) || []).length, 4, 'Slide 57 must show 4 scale axes');
  assert.ok(sRs.includes('CASE 11/9') && sRs.includes('rs-ask'), 'Slide 57 must anchor the loop on case 11/9 and close with scale-up conditions');
  assert.ok(sRs.includes('<animateMotion'), 'Slide 57 loop must animate a token around the cycle');

  // Slide 58 finale reflection content, cinema effects & full crew
  const s57 = slides[57];
  assert.ok(s57.includes('s-finale') && s57.includes('ll2-a5-fin-hill'), 'Slide 57 must use sunrise Langlang .s-finale backdrop');
  for (const fxCls of ['sun-halo', 'sun-ray', 'crane-glide', 'crane-wing', 'leaf-stream', 'mote-float', 'mist-drift']) {
    assert.ok(s57.includes(fxCls), `Slide 57 missing cinema effect class ${fxCls}`);
  }
  assert.ok(!s57.includes('Cách mạng là trồng'), 'Slide 57 must omit removed revolution quote');
  for (const phrase of [
    'HỒI I · DÁM THỬ',
    'HỒI II · VA VẤP',
    'HỒI III · TRƯỞNG THÀNH',
    'Dám rời lối mòn để thử hướng mới.',
    'Module hóa để phát triển song song.',
    'Quản trị rủi ro không chỉ để ngăn điều xấu',
  ]) {
    assert.ok(s57.includes(phrase), `Slide 57 missing verbatim reflection text: ${phrase}`);
  }
  for (const member of ['co-anh-hung', 'bach-ma', 'ngokhong-dung', 'batgioi-dung', 'tang-dung', 'satang-dung']) {
    assert.ok(s57.includes(`name="${member}"`), `Slide 57 finale crew missing ${member}`);
  }

  // Slide 59 Thank You & Q&A slide
  const s58 = slides[58];
  assert.ok(s58.includes('s-thanks') && s58.includes('ll2-a5-thx-hill'), 'Slide 58 must use sunrise .s-thanks backdrop');
  assert.ok(s58.includes('Trân trọng cảm ơn!') && s58.includes('Hỏi &amp; Đáp') && s58.includes('Q&amp;A'), 'Slide 58 must display Thank You title and Q&A section');
  for (const fxCls of ['sun-halo', 'crane-glide', 'leaf-stream', 'mote-float']) {
    assert.ok(s58.includes(fxCls), `Slide 58 missing cinema effect class ${fxCls}`);
  }
  for (const member of ['quan-am', 'co-anh-hung', 'bach-ma', 'ngokhong-dung', 'batgioi-dung', 'tang-dung', 'satang-dung']) {
    assert.ok(s58.includes(`name="${member}"`), `Slide 58 closing cast missing ${member}`);
  }

  // WCAG AA contrast check on warm parchment (#F0DFB8)
  assert.ok(contrastRatio('#163A2A', '#F0DFB8') >= 7.0, 'parchment title ink #163A2A must achieve >= 7:1 contrast');
  assert.ok(contrastRatio('#9E2F20', '#F0DFB8') >= 4.5, 'parchment vermilion eyebrow #9E2F20 must achieve >= 4.5:1 contrast');
  assert.ok(contrastRatio('#4F3D24', '#F0DFB8') >= 7.0, 'parchment subtitle #4F3D24 must achieve >= 7:1 contrast');
});

test('Act 1 & Act 2 animated scenes (Slides 3, 4, 8) feature cinema scenery layers, motion FX, and reduced-motion guards', () => {
  const baseCss = readText('styles.css');
  const slidesCss = readText('slides.css');
  const html = readText('index.html');
  const lib = loadPxLib(['pixel/px.js', 'pixel/scenes.js']);
  const slides = [...html.matchAll(/<section class="slide\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]);

  for (const token of [
    '@keyframes sun-halo-pulse', '@keyframes sun-ray-pulse', '@keyframes mist-drift',
    '@keyframes waterfall-flow', '@keyframes crane-glide', '@keyframes crane-wing',
    '@keyframes lantern-sway', '@keyframes mote-float', '@keyframes paper-drift-a',
    '@keyframes dust-puff',
  ]) {
    assert.ok(baseCss.includes(token), `styles.css missing cinema atmosphere keyframe ${token}`);
  }
  assert.ok(baseCss.includes('.slide:not(.on) svg *'), 'styles.css must pause inline SVG animations on hidden slides');

  // Slide 3: canh-tay-tien upgraded scenery
  const s3Svg = lib['canh-tay-tien'].svg;
  for (const cls of ['sun-halo', 'sun-ray', 'crane-glide', 'crane-wing', 'waterfall-flow', 'wf-foam', 'lantern-sway', 'mist-drift', 'tree-sway', 'mote-float', 'leaf-stream']) {
    assert.ok(s3Svg.includes(cls), `canh-tay-tien (Slide 3) missing cinema layer class ${cls}`);
  }

  // Slide 4: canh-kinh-thu upgraded scenery + scattering papers + imperial jade-brocade scroll
  const s4Svg = lib['canh-kinh-thu'].svg;
  for (const cls of ['sun-halo', 'sun-ray', 'crane-glide', 'mist-drift', 'tree-sway', 'paper-drift', 'mote-float', 'leaf-stream', 'grass-a']) {
    assert.ok(s4Svg.includes(cls), `canh-kinh-thu (Slide 4) missing cinema layer class ${cls}`);
  }
  assert.ok(s4Svg.includes('ll2-sc-ck-riv'), 'canh-kinh-thu (Slide 4) must include shimmering valley river gradient');
  const s4 = slides[3];
  for (const tok of ['scroll-kicker', 'scroll-seal', 'scroll-scatter-pill', 'scroll-card', 'Văn bản một chốn', 'Excel một phương', 'Mỗi bản ghi một kiểu', 'Dữ liệu lại ở một cõi']) {
    assert.ok(s4.includes(tok), `Slide 4 imperial scroll missing ${tok}`);
  }

  // Slide 8: 7-layer parallax scene + marching order (Lợn → Đường Tăng → Sa Tăng → Khỉ vác cờ)
  const s8 = slides[7];
  for (const cls of ['s8-sky-fx', 'sun-halo', 'sun-ray', 'crane-glide', 'crane-wing', 's8-motion-fx', 'dust-puff', 'mote-float', 'leaf-stream', 's8-fg-reeds', 's8-carry-flag']) {
    assert.ok(s8.includes(cls), `Slide 8 missing 7-layer cinema class ${cls}`);
  }
  const s8Left = (name) => {
    const m = s8.match(new RegExp(`<px-art[^>]*name="${name}"[^>]*left:(\\d+)px`));
    assert.ok(m, `Slide 8 missing left coordinate for ${name}`);
    return parseInt(m[1], 10);
  };
  assert.ok(
    s8Left('batgioi-di') < s8Left('tang-di') &&
    s8Left('tang-di') < s8Left('satang-di') &&
    s8Left('satang-di') < s8Left('ngokhong-di') &&
    s8Left('ngokhong-di') < s8Left('co-anh-hung'),
    'Slide 8 marching formation must be Lợn (batgioi-di) → Đường Tăng (tang-di) → Sa Tăng (satang-di) → Khỉ (ngokhong-di) carrying co-anh-hung at rear'
  );
  assert.ok(slidesCss.includes('.s8-fg-reeds') && slidesCss.includes('.s8-carry-flag'), 'slides.css must define .s8-fg-reeds and .s8-carry-flag');

  // Reduced-motion guards cover all new classes in both stylesheets
  const baseRm = [...baseCss.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\n\}/g)].map((m) => m[0]).join('\n');
  const slidesRm = [...slidesCss.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\n\}/g)].map((m) => m[0]).join('\n');
  for (const cls of ['.sun-ray', '.mist-drift', '.waterfall-flow', '.crane-glide', '.lantern-sway', '.paper-drift', '.dust-puff']) {
    assert.ok(baseRm.includes(cls), `styles.css reduced-motion guard missing ${cls}`);
    assert.ok(slidesRm.includes(cls), `slides.css reduced-motion guard missing ${cls}`);
  }
  assert.ok(slidesRm.includes('.s8-fg-reeds') && slidesRm.includes('.scr-radar-sweep') && slidesRm.includes('.scr-scan-beam'), 'slides.css reduced-motion guard missing .s8-fg-reeds / .scr-radar-sweep / .scr-scan-beam');
});

test('5-tier viewer-friendly Tây Du cinema transition engine uses GPU compositor overlays, offscreen roller, rapid-nav calm guard, and reduced motion', () => {
  const deckJs = readText('deck.js');
  const baseCss = readText('styles.css');
  const scenesJs = readText('pixel/scenes.js');

  // Verify all 5 semantic transition tiers + GPU compositor architecture & zero-jank guards
  for (const token of [
    "return 'cuon'", "return 'kinh-chieu'", "return 'may'", "return 'ban-do'", "return 'trang'",
    'makeRollerSprite', 'drawRoller', 'fx-overlay', 'runCssTransition', 'animationend',
    'is-transitioning', 'restartEntrances', 'rapid', 'stage-progress', 'setFxMode', "k === 't' || k === 'T'",
    'notifyFrame', 'poli88-deck-key', '[data-no-nav]',
  ]) {
    assert.ok(deckJs.includes(token), `deck.js missing GPU transition engine feature: ${token}`);
  }
  assert.ok(!scenesJs.includes('<feGaussianBlur'), 'pixel/scenes.js must not use expensive animated <feGaussianBlur> filters');

  // Verify calm GPU keyframes in styles.css + ergonomic displacement <= 16px + layout containment
  for (const cls of [
    'contain: layout style paint', '#fx-overlay',
    '@keyframes fx-mist-fwd', '@keyframes fx-gold-fwd', '@keyframes fx-mirror-fwd',
    '@keyframes fx-page-in-fwd', '@keyframes fx-page-in-bwd',
    '@keyframes fx-mirror-in', '@keyframes fx-map-in', '@keyframes fx-cloud-settle', '@keyframes fx-calm-in',
    '#stage-progress',
  ]) {
    assert.ok(baseCss.includes(cls), `styles.css missing GPU transition rule: ${cls}`);
  }
  const pageBlock = baseCss.match(/@keyframes fx-page-in-fwd[\s\S]*?@keyframes fx-mirror-in/)?.[0] || '';
  const pageTranslates = [...pageBlock.matchAll(/translate3d\((-?\d+)px,\s*0,\s*0\)/g)].map((m) => Math.abs(parseInt(m[1], 10)));
  assert.ok(pageTranslates.length >= 4, 'expected directional page glide translate3d rules');
  for (const px of pageTranslates) {
    assert.ok(px <= 16, `page transition translate3d(${px}px) exceeds ultra-calm 16px ergonomic cap`);
  }

  // Verify reduced-motion guard disables all transition classes & GPU overlays in styles.css
  const baseRm = [...baseCss.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?\n\}/g)].map((m) => m[0]).join('\n');
  for (const cls of ['.slide.fx-page-in-fwd', '.slide.fx-mirror-in', '.slide.fx-map-in', '.slide.fx-cloud-settle', '.slide.fx-calm-in', '#fx-overlay *']) {
    assert.ok(baseRm.includes(cls), `styles.css reduced-motion block missing ${cls}`);
  }
});

test('Interactive Edit Mode (phím E) supports text editing, layer dragging scaled to stage, persistence, and clean HTML export', () => {
  const deckJs = readText('deck.js');
  const baseCss = readText('styles.css');

  for (const token of [
    "k === 'e' || k === 'E'",
    'toggleEditMode',
    'stageScale',
    'contenteditable',
    'poli88_slide_edits_v1',
    'exportEditedHtml',
    'resolveMovableLayer',
    'resolveEditableText',
    'edit-toolbar',
  ]) {
    assert.ok(deckJs.includes(token), `deck.js missing Edit Mode feature: ${token}`);
  }

  for (const cssRule of [
    '#edit-toolbar',
    'body.edit-mode #edit-toolbar',
    'body.edit-mode .edit-selected',
    'body.edit-mode .edit-typing',
    'body.edit-mode .slide iframe',
  ]) {
    assert.ok(baseCss.includes(cssRule), `styles.css missing Edit Mode rule: ${cssRule}`);
  }
});
