/* PX — art engine for the Poli88 deck (supports smooth HD illustrations, vector SVGs, and canvas fallback). */
(function () {
  var LIB = {};
  var NUM = /[0-9]/;
  var svgUid = 0;

  function scopeSvgIds(svg) {
    if (!svg || svg.indexOf('id="') < 0) return svg;
    var suffix = '__u' + (++svgUid);
    var ids = {};
    var out = svg.replace(/\bid="([^"]+)"/g, function (_, id) {
      ids[id] = id + suffix;
      return 'id="' + ids[id] + '"';
    });
    return out
      .replace(/url\(#([^)]+)\)/g, function (m, id) {
        return ids[id] ? 'url(#' + ids[id] + ')' : m;
      })
      .replace(/((?:xlink:)?href=")#([^"]+)"/g, function (m, pfx, id) {
        return ids[id] ? pfx + '#' + ids[id] + '"' : m;
      });
  }

  function expand(row) {
    if (!NUM.test(row)) return row;
    var out = '', n = '';
    for (var i = 0; i < row.length; i++) {
      var ch = row[i];
      if (NUM.test(ch)) { n += ch; continue; }
      out += n ? new Array(+n + 1).join(ch) : ch;
      n = '';
    }
    return out;
  }

  function hex(c) {
    c = c.replace('#', '');
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16),
            c.length >= 8 ? parseInt(c.slice(6, 8), 16) : 255];
  }

  function parseRecolor(s) {
    var map = {};
    (s || '').split(';').forEach(function (part) {
      var kv = part.split(':');
      if (kv.length === 2 && kv[0].trim()) map[kv[0].trim()] = kv[1].trim();
    });
    return map;
  }

  function compile(spec) {
    if (spec.src || spec.svg || spec.scrollSvg || spec._frames) return spec;
    var frames = spec.frames || [spec.rows];
    spec._frames = frames.map(function (rows) { return rows.map(expand); });
    spec._still = spec.rows ? spec.rows.map(expand) : spec._frames[0];
    spec.h = spec._still.length;
    spec.w = spec._still.reduce(function (m, r) { return Math.max(m, r.length); }, 0);
    return spec;
  }

  function scale2x(rows) {
    var h = rows.length, w = rows[0].length, out = [], y, x;
    for (y = 0; y < h; y++) {
      var up = rows[y > 0 ? y - 1 : y], row = rows[y], dn = rows[y < h - 1 ? y + 1 : y];
      var t = '', b = '';
      for (x = 0; x < w; x++) {
        var E = row[x], B = up[x], H = dn[x], D = row[x > 0 ? x - 1 : x], F = row[x < w - 1 ? x + 1 : x];
        if (B !== H && D !== F) {
          t += (D === B ? D : E) + (B === F ? F : E);
          b += (D === H ? D : E) + (H === F ? F : E);
        } else { t += E + E; b += E + E; }
      }
      out.push(t, b);
    }
    return out;
  }

  function rowsFor(spec, frameIdx, flip, hd) {
    var key = frameIdx + '|' + (flip ? 1 : 0) + '|' + hd;
    spec._cache = spec._cache || {};
    if (spec._cache[key]) return spec._cache[key];
    var src = frameIdx < 0 ? spec._still : spec._frames[frameIdx % spec._frames.length];
    var pad = new Array(spec.w + 1).join('.');
    var rows = src.map(function (r) {
      r = (r + pad).slice(0, spec.w);
      return flip ? r.split('').reverse().join('') : r;
    });
    for (var i = 0; i < hd; i++) rows = scale2x(rows);
    return (spec._cache[key] = rows);
  }

  function paint(canvas, spec, frameIdx, recolor, flip, hd) {
    var rows = rowsFor(spec, frameIdx, flip, hd);
    var w = rows[0].length, h = rows.length;
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    var ctx = canvas.getContext('2d');
    var img = ctx.createImageData(w, h), d = img.data;
    var pal = {};
    Object.keys(spec.palette).forEach(function (k) { pal[k] = hex(recolor[k] || spec.palette[k]); });
    for (var y = 0; y < h; y++) {
      var r = rows[y];
      for (var x = 0; x < r.length; x++) {
        var c = pal[r[x]];
        if (!c) continue;
        var i = (y * w + x) * 4;
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = c[3];
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function walkFrames(spec, o) {
    if (!spec || spec.src || spec.svg || !spec.rows) return null;
    var rows = spec.rows.map(expand);
    var h = rows.length, w = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0);
    var base = rows.map(function (r) { return (r + new Array(w + 1).join('.')).slice(0, w).split(''); });
    var lift = o.lift || 1, step = o.step === undefined ? 1 : o.step, dir = o.dir || -1;
    var end = h - (o.ground || 0);
    function inG(groups, x) { return groups.some(function (g) { return x >= g[0] && x <= g[1]; }); }
    function copy(g) { return g.map(function (r) { return r.slice(); }); }
    function raise(groups) {
      var g = copy(base), y, x;
      for (y = o.top; y < end; y++) for (x = 0; x < w; x++) if (inG(groups, x)) g[y][x] = '.';
      for (y = o.top; y < end; y++) for (x = 0; x < w; x++) {
        var ch = base[y][x];
        if (ch === '.' || !inG(groups, x)) continue;
        var ty = y - lift, tx = x + dir * step;
        if (tx < 0 || tx >= w) continue;
        if (ty >= o.top || g[ty][tx] === '.') g[ty][tx] = ch;
      }
      return g;
    }
    function dip(g) {
      var d = copy(g), y, x;
      for (y = o.top; y > 0; y--) for (x = 0; x < w; x++) {
        if (y === o.top) { if (g[y - 1][x] !== '.') d[y][x] = g[y - 1][x]; }
        else d[y][x] = g[y - 1][x];
      }
      for (x = 0; x < w; x++) d[0][x] = '.';
      return d;
    }
    var down = o.bob === false ? base : dip(base);
    return [down, raise(o.a), down, raise(o.b)].map(function (g) {
      return g.map(function (r) { return r.join(''); });
    });
  }

  var PX = window.PX = {
    lib: LIB,
    hd: 2,
    def: function (name, spec) { LIB[name] = spec; },
    walk: function (name, o) {
      var spec = LIB[name];
      if (!spec || spec.src || spec.svg || !spec.rows) return;
      spec.frames = walkFrames(spec, o);
      delete spec._frames; delete spec._cache;
    },
    arrowDown: function (h) {
      var px = 2.5, wPx = 18, hPx = Math.round(h * px);
      var shaft = Math.max(8, hPx - 8);
      return {
        wPx: wPx, hPx: hPx, basePx: px,
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + wPx + ' ' + hPx + '" width="100%" height="100%">' +
             '<path d="M9 3 V' + shaft + '" stroke="#E6B325" stroke-width="3.6" stroke-linecap="round"/>' +
             '<path d="M3 ' + (hPx - 12) + ' L9 ' + (hPx - 3) + ' L15 ' + (hPx - 12) + '" fill="none" stroke="#E6B325" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
             '</svg>'
      };
    },
    paint: function (canvas, name, opts) {
      opts = opts || {};
      var spec = compile(LIB[name]);
      if (!spec || !spec._still) return;
      paint(canvas, spec, opts.frame === undefined ? -1 : opts.frame, opts.recolor || {}, !!opts.flip,
            opts.hd === undefined ? PX.hd : opts.hd);
    }
  };

  function PxArt() { return Reflect.construct(HTMLElement, [], PxArt); }
  PxArt.prototype = Object.create(HTMLElement.prototype);
  PxArt.prototype.constructor = PxArt;
  Object.setPrototypeOf(PxArt, HTMLElement);
  PxArt.observedAttributes = ['name', 'px', 'flip', 'recolor', 'frame', 'fps', 'hd', 'rows', 'scroll'];
  PxArt.prototype.hdLevel = function () {
    var v = parseInt(this.getAttribute('hd'), 10);
    return isNaN(v) ? PX.hd : v;
  };

  PxArt.prototype.connectedCallback = function () { this.render(); this.play(); };
  PxArt.prototype.disconnectedCallback = function () { clearInterval(this._timer); };
  PxArt.prototype.attributeChangedCallback = function () { if (this.isConnected) { this.render(); this.play(); } };

  PxArt.prototype.render = function () {
    var spec = LIB[this.getAttribute('name')];
    if (!spec) { this.title = 'px-art: no art named "' + this.getAttribute('name') + '"'; return; }
    compile(spec);
    if (this.hasAttribute('scroll')) return this.renderScroll(spec);

    var attrPx = parseFloat(this.getAttribute('px'));
    var ratio = (attrPx && spec.basePx) ? (attrPx / spec.basePx) : 1;

    /* 1) HD illustration image mode */
    if (spec.src) {
      this.innerHTML = '';
      var img = document.createElement('img');
      img.src = spec.src;
      img.alt = this.getAttribute('title') || '';
      img.draggable = false;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = spec.fit || 'contain';
      img.style.objectPosition = spec.pos || 'center bottom';
      img.style.display = 'block';
      if (this.hasAttribute('flip')) img.style.transform = 'scaleX(-1)';
      if (parseFloat(this.getAttribute('fps'))) {
        img.classList.add('hd-walk', 'anim');
        var fIdx = parseInt(this.getAttribute('frame'), 10) || 0;
        img.style.animationDelay = (-fIdx * 0.19) + 's';
      }
      this.appendChild(img);
      this.style.width = (spec.wPx * ratio) + 'px';
      this.style.height = (spec.hPx * ratio) + 'px';
      return;
    }

    /* 2) Smooth vector SVG mode */
    if (spec.svg !== undefined) {
      this.style.width = (spec.wPx * ratio) + 'px';
      this.style.height = (spec.hPx * ratio) + 'px';
      this.innerHTML = scopeSvgIds(spec.svg);
      if (this.hasAttribute('flip') && this.firstElementChild) {
        this.firstElementChild.style.transform = 'scaleX(-1)';
      }
      return;
    }

    /* 3) Legacy canvas fallback (smooth) */
    if (!this._cv) { this._cv = document.createElement('canvas'); this.appendChild(this._cv); }
    var px = attrPx || spec.px || 3.75;
    this.style.width = spec.w * px + 'px';
    this.style.height = spec.h * px + 'px';
    if (!this.style.getPropertyValue('--px')) this.style.setProperty('--px', px + 'px');
    var f = parseInt(this.getAttribute('frame'), 10);
    this._frame = isNaN(f) ? (parseFloat(this.getAttribute('fps')) && spec.frames ? 0 : -1) : f;
    paint(this._cv, spec, this._frame, parseRecolor(this.getAttribute('recolor')), this.hasAttribute('flip'), this.hdLevel());
  };

  PxArt.prototype.renderScroll = function (spec) {
    var px = parseFloat(this.getAttribute('px')) || spec.basePx || spec.px || 3.75;
    var band = (this.getAttribute('rows') || '').split('-');
    var r0 = parseInt(band[0], 10) || 0, r1 = parseInt(band[1], 10) || spec.h || 144;
    var speed = parseFloat(this.getAttribute('scroll')) || 0;

    if (spec.scrollSvg) {
      var hPx = (r1 - r0) * px;
      var wPx = spec.wPx || 960;
      var svgStr = spec.scrollSvg(r0, r1, wPx, hPx);
      this.innerHTML = '';
      this.classList.add('px-scroll', 'anim');
      this.style.width = wPx + 'px';
      this.style.height = hPx + 'px';
      this.style.backgroundImage = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(svgStr) + '")';
      this.style.backgroundSize = wPx + 'px 100%';
      this.style.setProperty('--tile', (speed < 0 ? -wPx : wPx) + 'px');
      this.style.setProperty('--dur', (speed ? wPx / Math.abs(speed) : 1e9) + 's');
      return;
    }

    var hd = this.hdLevel(), k = Math.pow(2, hd);
    var rows = rowsFor(spec, -1, this.hasAttribute('flip'), hd).slice(r0 * k, r1 * k);
    var sub = { palette: spec.palette, _still: rows, w: rows[0].length, h: rows.length, _frames: [rows] };
    var one = document.createElement('canvas');
    paint(one, sub, -1, parseRecolor(this.getAttribute('recolor')), false, 0);
    var tile = document.createElement('canvas');
    tile.width = one.width * 2; tile.height = one.height;
    var ctx = tile.getContext('2d');
    ctx.drawImage(one, 0, 0);
    ctx.save(); ctx.translate(tile.width, 0); ctx.scale(-1, 1); ctx.drawImage(one, 0, 0); ctx.restore();
    var T = spec.w * px * 2;
    this.classList.add('px-scroll', 'anim');
    this.style.width = spec.w * px + 'px';
    this.style.height = (r1 - r0) * px + 'px';
    this.style.backgroundImage = 'url(' + tile.toDataURL() + ')';
    this.style.backgroundSize = T + 'px 100%';
    this.style.setProperty('--tile', (speed < 0 ? -T : T) + 'px');
    this.style.setProperty('--dur', (speed ? T / Math.abs(speed) : 1e9) + 's');
  };

  PxArt.prototype.play = function () {
    clearInterval(this._timer);
    var fps = parseFloat(this.getAttribute('fps')), spec = LIB[this.getAttribute('name')];
    if (!fps || !spec || spec.src || spec.svg || !spec._frames || spec._frames.length < 2) return;
    var self = this;
    this._timer = setInterval(function () {
      var slide = self.closest('.slide');
      if (slide && !slide.classList.contains('on')) return;
      self._frame = (self._frame + 1) % spec._frames.length;
      paint(self._cv, spec, self._frame, parseRecolor(self.getAttribute('recolor')), self.hasAttribute('flip'), self.hdLevel());
    }, 1000 / fps);
  };

  customElements.define('px-art', PxArt);
})();
