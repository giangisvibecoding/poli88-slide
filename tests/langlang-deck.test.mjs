import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function loadPxLib(files = ['pixel/px.js', 'pixel/cast.js', 'pixel/props.js', 'pixel/scenes.js']) {
  const ctx = {
    window: {},
    HTMLElement: class HTMLElement {},
    customElements: { define() {} },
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
  return ctx.PX.lib;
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

  const bands = [
    { r0: 106, r1: 119, h: 48.75, color: '#88A5A1' },
    { r0: 119, r1: 127, h: 30, color: '#95B34F' },
    { r0: 127, r1: 144, h: 63.75, color: '#608639' },
  ];
  for (const b of bands) {
    const out = lib['canh-len-duong'].scrollSvg(b.r0, b.r1, 960, b.h);
    assert.ok(out.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'), `band ${b.r0}-${b.r1} must start with <svg xmlns>`);
    assert.ok(out.endsWith('</svg>'), `band ${b.r0}-${b.r1} must end with </svg>`);
    assert.ok(out.includes(b.color), `band ${b.r0}-${b.r1} missing expected color ${b.color}`);
  }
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
