/* PX — tiny pixel-art engine for the Poli88 deck.
 *
 * Every character, prop and pixel backdrop is plain data: a palette plus rows of
 * palette keys, drawn crisp onto a <canvas>. Define art once, place it anywhere:
 *
 *   PX.def('tang', { px: 3.75, palette: { a: '#2b1d16', b: '#d23b2a', ... },
 *                    rows: [ '..aab..', '.abbba.', ... ] });
 *
 *   <px-art name="tang" style="left:240px;top:356px"></px-art>
 *
 * Row syntax: one character per art-pixel, '.' = transparent. A count before a key
 * repeats it ("12a3.b" = 12×a, 3×transparent, 1×b) — large backdrops use that.
 *
 * <px-art> attributes:
 *   name     art to draw (required)
 *   px       size of one art-pixel in slide px (default: the art's own px, else 3.75)
 *   flip     mirror horizontally
 *   recolor  swap palette entries for this copy, e.g. recolor="b:#1f5c3f; c:#e3b341"
 *   frame    which frame to show, for art with `frames` (e.g. walk frames from PX.walk)
 *   hd       smoothing passes (Scale2x), default PX.hd = 1; hd="0" shows the raw pixels
 *   fps      play the frames in a loop at this rate (only while its slide is on);
 *            for a character with walk frames, fps="6" makes it walk in place
 */
(function () {
  var LIB = {};
  var NUM = /[0-9]/;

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

  /* compile once: rows -> expanded strings */
  function compile(spec) {
    if (spec._frames) return spec;
    var frames = spec.frames || [spec.rows];
    spec._frames = frames.map(function (rows) { return rows.map(expand); });
    spec._still = spec.rows ? spec.rows.map(expand) : spec._frames[0];
    spec.h = spec._still.length;
    spec.w = spec._still.reduce(function (m, r) { return Math.max(m, r.length); }, 0);
    return spec;
  }

  /* Scale2x (AdvMAME): every art-pixel becomes 2×2, stair-steps on diagonals and curves get
     finer. Runs on palette keys, so palette / recolor still work afterwards. */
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

  /* rows to draw: frame (or still pose), mirrored if flipped, smoothed `hd` times — cached */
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

  /* frameIdx < 0 = the still pose; hd = how many Scale2x passes (0 = raw pixels) */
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

  /* Walk cycle from a single standing pose: 4 frames [đứng, nhấc chân A, đứng, nhấc chân B].
   *   top    first row of the legs (everything above stays put)
   *   ground rows at the very bottom that never move (shadow / ground patch), default 0
   *   a, b   the two leg groups, as column ranges [[from, to], ...] (inclusive)
   *   lift   how many rows a raised foot goes up (default 1)
   *   step   how far a raised foot swings forward (default 1); dir: -1 = facing left, 1 = right
   *   bob    body dips one row while both feet are down (default true)
   * The still pose (no fps) stays the original drawing. */
  function walkFrames(spec, o) {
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
        if (ty >= o.top || g[ty][tx] === '.') g[ty][tx] = ch;   // above the hip: tuck behind the body
      }
      return g;
    }
    function dip(g) {   // body (rows above the legs) one row lower, legs unchanged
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
    /* độ mịn mặc định: số lần Scale2x (1 = mỗi ô thành 2×2; 2 = 4×4, mịn hơn; 0 = pixel thô như ảnh gốc).
       Từng hình có thể đặt riêng: <px-art hd="0"> */
    hd: 1,
    def: function (name, spec) { LIB[name] = spec; },
    /* add walk frames to an existing character: PX.walk('ngokhong-di', { top: 19, a: [[9, 12]], b: [[13, 18]] })
       then <px-art name="ngokhong-di" fps="6"> walks in place */
    walk: function (name, o) {
      var spec = LIB[name];
      spec.frames = walkFrames(spec, o);
      delete spec._frames; delete spec._cache;
    },
    /* draw art onto any canvas (for scripted scenes) */
    paint: function (canvas, name, opts) {
      opts = opts || {};
      paint(canvas, compile(LIB[name]), opts.frame === undefined ? -1 : opts.frame, opts.recolor || {}, !!opts.flip,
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
    if (!this._cv) { this._cv = document.createElement('canvas'); this.appendChild(this._cv); }
    var px = parseFloat(this.getAttribute('px')) || spec.px || 3.75;
    this.style.width = spec.w * px + 'px';
    this.style.height = spec.h * px + 'px';
    if (!this.style.getPropertyValue('--px')) this.style.setProperty('--px', px + 'px');
    var f = parseInt(this.getAttribute('frame'), 10);
    this._frame = isNaN(f) ? (parseFloat(this.getAttribute('fps')) && spec.frames ? 0 : -1) : f;
    paint(this._cv, spec, this._frame, parseRecolor(this.getAttribute('recolor')), this.hasAttribute('flip'), this.hdLevel());
  };

  /* Cảnh cuộn ngang (parallax): <px-art name="canh-len-duong" rows="127-144" scroll="20">
     rows    dải hàng của cảnh muốn dùng (mặc định cả cảnh); đặt top = hàng đầu × px
     scroll  tốc độ, px/giây (dương = cảnh trôi sang phải, tức nhân vật như đang đi sang trái)
     Dải được nối với bản lật gương của nó nên lặp vô tận không lộ mối nối. */
  PxArt.prototype.renderScroll = function (spec) {
    var px = parseFloat(this.getAttribute('px')) || spec.px || 3.75;
    var hd = this.hdLevel(), k = Math.pow(2, hd);
    var band = (this.getAttribute('rows') || '').split('-');
    var r0 = parseInt(band[0], 10) || 0, r1 = parseInt(band[1], 10) || spec.h;
    var rows = rowsFor(spec, -1, this.hasAttribute('flip'), hd).slice(r0 * k, r1 * k);
    var sub = { palette: spec.palette, _still: rows, w: rows[0].length, h: rows.length, _frames: [rows] };
    var one = document.createElement('canvas');
    paint(one, sub, -1, parseRecolor(this.getAttribute('recolor')), false, 0);
    var tile = document.createElement('canvas');
    tile.width = one.width * 2; tile.height = one.height;
    var ctx = tile.getContext('2d');
    ctx.drawImage(one, 0, 0);
    ctx.save(); ctx.translate(tile.width, 0); ctx.scale(-1, 1); ctx.drawImage(one, 0, 0); ctx.restore();
    var T = spec.w * px * 2, speed = parseFloat(this.getAttribute('scroll')) || 0;
    this.classList.add('px-scroll', 'anim');
    this.style.width = spec.w * px + 'px';
    this.style.height = (r1 - r0) * px + 'px';
    this.style.backgroundImage = 'url(' + tile.toDataURL() + ')';
    this.style.backgroundSize = T + 'px 100%';
    this.style.setProperty('--tile', (speed < 0 ? -T : T) + 'px');
    this.style.setProperty('--dur', (speed ? T / Math.abs(speed) : 1e9) + 's');
    this.style.setProperty('--steps', Math.round(T / (px / k)));   // nhảy từng điểm ảnh, đúng chất pixel
  };

  PxArt.prototype.play = function () {
    clearInterval(this._timer);
    var fps = parseFloat(this.getAttribute('fps')), spec = LIB[this.getAttribute('name')];
    if (!fps || !spec || spec._frames.length < 2) return;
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
