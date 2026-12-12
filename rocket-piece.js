// Plain-JS animation piece (no JSX) — rocket constellation over a starfield.
// Registers window.RocketPiece for mounting via <x-import component-from-global-scope="RocketPiece">.
(function () {
  var W = 1920, H = 1080;

  // Rocket silhouette: 9 points, closed loop, centered at (960,540).
  var PTS = [
    { x: 960, y: 250 }, // 0 nose
    { x: 998, y: 398 }, // 1 right shoulder
    { x: 998, y: 616 }, // 2 right body
    { x: 1056, y: 742 }, // 3 right fin outer
    { x: 998, y: 682 }, // 4 right fin inner
    { x: 922, y: 682 }, // 5 left fin inner
    { x: 864, y: 742 }, // 6 left fin outer
    { x: 922, y: 616 }, // 7 left body
    { x: 922, y: 398 }, // 8 left shoulder
  ];
  var N = PTS.length;
  var EDGES = [];
  for (var i = 0; i < N; i++) EDGES.push([i, (i + 1) % N]);

  function edgeLen(e) {
    var a = PTS[e[0]], b = PTS[e[1]];
    return Math.hypot(b.x - a.x, b.y - a.y);
  }
  var EDGE_LENS = EDGES.map(edgeLen);
  var TOTAL_LEN = EDGE_LENS.reduce(function (a, b) { return a + b; }, 0);
  var CUM = []; // cumulative length at end of each edge
  (function () {
    var acc = 0;
    for (var i = 0; i < EDGE_LENS.length; i++) { acc += EDGE_LENS[i]; CUM.push(acc); }
  })();

  function pointAtFraction(frac) {
    var target = frac * TOTAL_LEN;
    for (var i = 0; i < EDGES.length; i++) {
      var prev = i === 0 ? 0 : CUM[i - 1];
      if (target <= CUM[i] || i === EDGES.length - 1) {
        var e = EDGES[i];
        var a = PTS[e[0]], b = PTS[e[1]];
        var local = EDGE_LENS[i] > 0 ? clampNum((target - prev) / EDGE_LENS[i], 0, 1) : 0;
        return { x: a.x + (b.x - a.x) * local, y: a.y + (b.y - a.y) * local };
      }
    }
    return PTS[0];
  }
  function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function sparklePath(cx, cy, outerR, innerR) {
    var n = 8, pts = [];
    for (var i = 0; i < n; i++) {
      var aOut = (Math.PI * 2 * i) / n - Math.PI / 2;
      var aIn = aOut + Math.PI / n;
      pts.push((cx + Math.cos(aOut) * outerR).toFixed(2) + ',' + (cy + Math.sin(aOut) * outerR).toFixed(2));
      pts.push((cx + Math.cos(aIn) * innerR).toFixed(2) + ',' + (cy + Math.sin(aIn) * innerR).toFixed(2));
    }
    return 'M' + pts.join('L') + 'Z';
  }

  function buildFlares(stars, count) {
    var rng = mulberry32(555111);
    var step = Math.max(1, Math.floor(stars.length / count));
    var flares = [];
    for (var i = 0; i < count; i++) {
      var idx = Math.min(stars.length - 1, i * step + Math.floor(rng() * step));
      flares.push({ idx: idx, cycle: 2.8 + rng() * 3.4, phase: rng() * 12, size: 9 + rng() * 13 });
    }
    return flares;
  }

  // Deterministic PRNG (mulberry32) — star field is a pure function of a seed,
  // never Math.random() at render time.
  function mulberry32(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildStars(n) {
    var rng = mulberry32(20260816);
    var stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({
        x: 30 + rng() * (W - 60),
        y: 30 + rng() * (H - 60),
        r: 0.7 + rng() * 1.7,
        phase: rng() * Math.PI * 2,
        speed: 0.35 + rng() * 0.65,
        base: 0.25 + rng() * 0.35,
        amp: 0.25 + rng() * 0.35,
      });
    }
    return stars;
  }

  function RocketPiece(props) {
    var React = window.React;
    var comp = window.useComposition();
    var T = comp.T, CUES = comp.CUES;
    var animate = window.animate, Easing = window.Easing;

    var starDensity = Math.round(+props.starDensity || 140);
    // Phones: fewer stars/flares keeps the per-frame canvas work low on slow CPUs.
    if (typeof window !== 'undefined' && window.innerWidth < 768) starDensity = Math.max(40, Math.round(starDensity * 0.35));
    var glow = props.glowIntensity != null ? +props.glowIntensity : 1;
    var goldColor = props.lineColor || '#FFC857';

    var stars = React.useMemo(function () { return buildStars(starDensity); }, [starDensity]);
    var flares = React.useMemo(function () { return buildFlares(stars, Math.max(6, Math.round(starDensity / 16))); }, [stars]);

    var perEdge = (CUES.Hold - CUES.Forming) / N;

    // Global gold strength: 0 before Forming, rises through Forming/Hold/Pulse,
    // falls to 0 across Fade, stays 0 through Rest (matching the opening frame).
    var fadeOut = T < CUES.Fade ? 1 : animate({ from: 1, to: 0, start: CUES.Fade, end: CUES.Rest, ease: Easing.easeInOutCubic })(T);

    function edgeProgress(j) {
      var start = CUES.Forming + j * perEdge;
      var end = start + perEdge * 0.85;
      return animate({ from: 0, to: 1, start: start, end: end, ease: Easing.easeOutCubic })(T) * fadeOut;
    }
    function nodeGlow(p) {
      var start = CUES.Forming + p * perEdge * 0.9;
      var rise = animate({ from: 0, to: 1, start: start, end: start + 0.22, ease: Easing.easeOutCubic })(T);
      return rise * fadeOut;
    }

    // Twinkling background stars.
    var starEls = stars.map(function (s, idx) {
      var op = s.base + s.amp * (0.5 + 0.5 * Math.sin(T * s.speed + s.phase));
      return React.createElement('circle', {
        key: 'bs' + idx, cx: s.x, cy: s.y, r: s.r,
        fill: '#FFFFFF', opacity: clampNum(op, 0, 1),
      });
    });

    // Rocket node stars — same twinkle base, plus additive constellation glow.
    var nodeRng = mulberry32(777);
    var nodeStars = PTS.map(function (p, idx) {
      var phase = nodeRng() * Math.PI * 2, speed = 0.4 + nodeRng() * 0.5;
      var twinkle = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(T * speed + phase));
      var g = nodeGlow(idx);
      var op = clampNum(twinkle + g * 0.65, 0, 1);
      var r = 1.1 + g * 1.6;
      return React.createElement('circle', {
        key: 'nd' + idx, cx: p.x, cy: p.y, r: r,
        fill: '#FFFFFF', opacity: op,
        style: g > 0.02 ? { filter: 'drop-shadow(0 0 ' + (3 + 4 * glow * g) + 'px rgba(255,200,87,' + (0.8 * g) + '))' } : undefined,
      });
    });

    // Gold lines: a soft blurred halo layer + a crisp core layer per edge.
    var glowLines = [], coreLines = [];
    EDGES.forEach(function (e, j) {
      var prog = edgeProgress(j);
      if (prog <= 0.001) return;
      var a = PTS[e[0]], b = PTS[e[1]];
      var ex = a.x + (b.x - a.x) * prog, ey = a.y + (b.y - a.y) * prog;
      glowLines.push(React.createElement('line', {
        key: 'gl' + j, x1: a.x, y1: a.y, x2: ex, y2: ey,
        stroke: goldColor, strokeWidth: 9 * glow, strokeLinecap: 'round',
        opacity: 0.30 * glow, filter: 'url(#rp-blur)',
      }));
      coreLines.push(React.createElement('line', {
        key: 'cl' + j, x1: a.x, y1: a.y, x2: ex, y2: ey,
        stroke: goldColor, strokeWidth: 1.8, strokeLinecap: 'round',
        opacity: Math.min(1, prog * 1.4),
      }));
    });

    // Cyclic white sparkle flashes on scattered stars — rise, peak, return to base.
    var flareEls = flares.map(function (f, i) {
      var s = stars[f.idx];
      var local = (((T + f.phase) % f.cycle) + f.cycle) % f.cycle / f.cycle;
      var riseFrac = 0.06, decayFrac = 0.34, raw;
      if (local < riseFrac) raw = local / riseFrac;
      else if (local < riseFrac + decayFrac) raw = 1 - (local - riseFrac) / decayFrac;
      else raw = 0;
      var intensity = raw * raw * (3 - 2 * raw);
      if (intensity < 0.015) return null;
      var outerR = f.size * (0.5 + 0.5 * intensity);
      var innerR = outerR * 0.14;
      return React.createElement('g', { key: 'fl' + i },
        React.createElement('circle', {
          cx: s.x, cy: s.y, r: outerR * 1.1, fill: '#FFFFFF',
          opacity: 0.3 * intensity, filter: 'url(#rp-blur)',
        }),
        React.createElement('path', {
          d: sparklePath(s.x, s.y, outerR, innerR), fill: '#FFFFFF',
          opacity: Math.min(1, intensity * 1.1),
        })
      );
    }).filter(Boolean);

    // Traveling light pulse — one lap around the completed outline.
    var pulseStart = CUES.Pulse, pulseEnd = CUES.Fade;
    var s = animate({ from: 0, to: 1, start: pulseStart, end: pulseEnd, ease: Easing.linear })(T);
    var edgeIn = 0.12;
    var pulseOpacity = 0;
    if (T > pulseStart && T < pulseEnd) {
      var inFrac = clampNum((T - pulseStart) / edgeIn, 0, 1);
      var outFrac = clampNum((pulseEnd - T) / edgeIn, 0, 1);
      pulseOpacity = Math.min(inFrac, outFrac);
    }
    var pulsePos = pointAtFraction(s);
    var pulseEls = pulseOpacity > 0.01 ? [
      React.createElement('circle', {
        key: 'pulseHalo', cx: pulsePos.x, cy: pulsePos.y, r: 16 * glow,
        fill: goldColor, opacity: 0.35 * pulseOpacity, filter: 'url(#rp-blur)',
      }),
      React.createElement('circle', {
        key: 'pulseCore', cx: pulsePos.x, cy: pulsePos.y, r: 4.5,
        fill: '#FFFFFF', opacity: pulseOpacity,
      }),
    ] : [];

    return React.createElement('svg', {
      width: W, height: H,
      viewBox: '0 0 ' + W + ' ' + H,
      style: { position: 'absolute', inset: 0, display: 'block' },
    },
      React.createElement('defs', null,
        React.createElement('filter', { id: 'rp-blur', x: '-60%', y: '-60%', width: '220%', height: '220%' },
          React.createElement('feGaussianBlur', { stdDeviation: 5 * glow })
        )
      ),
      React.createElement('rect', { x: 0, y: 0, width: W, height: H, fill: '#150F2E' }),
      starEls,
      glowLines,
      coreLines,
      nodeStars,
      pulseEls,
      flareEls
    );
  }

  window.RocketPiece = RocketPiece;
})();
