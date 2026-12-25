import { useEffect, useId, useMemo, useRef, useState } from "react";

const W = 44, H = 26, R = 5;
const idx = (x, y) => y * W + x;
const DX = [1, -1, 0, 0, 1, 1, -1, -1];
const DY = [0, 0, 1, -1, 1, -1, 1, -1];

function rectFill(w, x, y, ww, hh, v = 1) {
  for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (i >= 0 && i < W && j >= 0 && j < H) w[idx(i, j)] = v;
}

function defaultWalls() {
  const w = new Uint8Array(W * H);
  rectFill(w, 10, 0, 2, 15); rectFill(w, 10, 20, 2, 6);
  rectFill(w, 20, 9, 2, 17);
  rectFill(w, 30, 0, 2, 13); rectFill(w, 30, 18, 2, 8);
  rectFill(w, 14, 4, 3, 3); rectFill(w, 15, 18, 3, 2);
  rectFill(w, 24, 2, 3, 2); rectFill(w, 25, 15, 3, 3);
  rectFill(w, 35, 20, 3, 3); rectFill(w, 36, 6, 3, 3);
  return w;
}

function randomWalls(start, goal) {
  const w = new Uint8Array(W * H);
  let seed = (Math.random() * 1e9) | 0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let n = 0; n < 16; n++) {
    const ww = 2 + ((rnd() * 4) | 0), hh = 2 + ((rnd() * 7) | 0);
    rectFill(w, (rnd() * (W - ww)) | 0, (rnd() * (H - hh)) | 0, ww, hh);
  }
  for (const c of [start, goal]) {
    const cx = c % W, cy = (c / W) | 0;
    rectFill(w, cx - 2, cy - 2, 5, 5, 0);
  }
  return w;
}

function distanceField(walls) {
  const d = new Float32Array(W * H);
  const INF = 1e9;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(x, y);
    d[i] = walls[i] ? 0 : (x === 0 || y === 0 || x === W - 1 || y === H - 1 ? 1 : INF);
  }
  const s2 = Math.SQRT2;
  const relax = (i, x, y, list) => {
    for (const [dx, dy, wt] of list) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const v = d[idx(nx, ny)] + wt;
      if (v < d[i]) d[i] = v;
    }
  };
  const fwd = [[-1, 0, 1], [-1, -1, s2], [0, -1, 1], [1, -1, s2]];
  const bwd = [[1, 0, 1], [1, 1, s2], [0, 1, 1], [-1, 1, s2]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = idx(x, y); if (!walls[i]) relax(i, x, y, fwd); }
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const i = idx(x, y); if (!walls[i]) relax(i, x, y, bwd); }
  return d;
}

class Heap {
  constructor() { this.f = []; this.n = []; }
  push(f, n) {
    const F = this.f, N = this.n; let i = F.length; F.push(f); N.push(n);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (F[p] <= F[i]) break;
      [F[p], F[i]] = [F[i], F[p]]; [N[p], N[i]] = [N[i], N[p]]; i = p;
    }
  }
  pop() {
    const F = this.f, N = this.n; const top = N[0];
    const lf = F.pop(), ln = N.pop();
    if (F.length) {
      F[0] = lf; N[0] = ln; let i = 0; const L = F.length;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < L && F[l] < F[m]) m = l;
        if (r < L && F[r] < F[m]) m = r;
        if (m === i) break;
        [F[m], F[i]] = [F[i], F[m]]; [N[m], N[i]] = [N[i], N[m]]; i = m;
      }
    }
    return top;
  }
}

function plan(walls, dist, s, goal, weight) {
  const N = W * H;
  const gs = new Float32Array(N).fill(Infinity);
  const prev = new Int32Array(N).fill(-1);
  const done = new Uint8Array(N);
  const gx = goal % W, gy = (goal / W) | 0;
  const h = (i) => {
    const dx = Math.abs((i % W) - gx), dy = Math.abs(((i / W) | 0) - gy);
    return dx + dy + (Math.SQRT2 - 2) * Math.min(dx, dy);
  };
  const heap = new Heap();
  gs[s] = 0; heap.push(h(s), s);
  while (heap.f.length) {
    const i = heap.pop();
    if (done[i]) continue;
    done[i] = 1;
    if (i === goal) break;
    const x = i % W, y = (i / W) | 0;
    for (let k = 0; k < 8; k++) {
      const dx = DX[k], dy = DY[k], nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = idx(nx, ny);
      if (walls[j] || done[j]) continue;
      if (dx && dy && (walls[idx(x + dx, y)] || walls[idx(x, y + dy)])) continue;
      const step = dx && dy ? Math.SQRT2 : 1;
      const pen = Math.max(0, (R - dist[j]) / R);
      const c = gs[i] + step * (1 + weight * pen * pen);
      if (c < gs[j]) { gs[j] = c; prev[j] = i; heap.push(c + h(j), j); }
    }
  }
  if (!done[goal]) return null;
  const path = [];
  for (let i = goal; i !== -1; i = prev[i]) path.push(i);
  return path.reverse();
}

function pathStats(path, dist) {
  let len = 0, minD = Infinity, sum = 0;
  for (let k = 0; k < path.length; k++) {
    const d = dist[path[k]];
    minD = Math.min(minD, d); sum += d;
    if (k) {
      const a = path[k - 1], b = path[k];
      len += a % W !== b % W && ((a / W) | 0) !== ((b / W) | 0) ? Math.SQRT2 : 1;
    }
  }
  return { len, minClear: minD - 0.5, meanClear: sum / path.length - 0.5 };
}

const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

export default function PathLab({ theme }) {
  const modeGroup = useId();
  const canvasRef = useRef(null);
  const wallsRef = useRef(defaultWalls());
  const paintRef = useRef({ active: false, last: null, value: 1 });
  const [version, setVersion] = useState(0);
  const [start, setStart] = useState(idx(2, 3));
  const [goal, setGoal] = useState(idx(41, 22));
  const [mode, setMode] = useState("draw");
  const [weight, setWeight] = useState(6);
  const [showClear, setShowClear] = useState(true);
  const [size, setSize] = useState(0);

  const result = useMemo(() => {
    const walls = wallsRef.current;
    const dist = distanceField(walls);
    const a = plan(walls, dist, start, goal, 0);
    const b = plan(walls, dist, start, goal, weight);
    return { dist, a, b, sa: a && pathStats(a, dist), sb: b && pathStats(b, dist) };
    // eslint-disable-next-line
  }, [version, start, goal, weight]);

  // canvas sizing
  useEffect(() => {
    const c = canvasRef.current;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(c.clientWidth * dpr);
      c.width = w; c.height = Math.round((w * H) / W);
      setSize(w);
    });
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  // draw
  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !size) return;
    const ctx = c.getContext("2d");
    const sc = c.width / W;
    ctx.setTransform(sc, 0, 0, sc, 0, 0);
    const surface = cssVar("--surface"), wall = cssVar("--wall"), accent = cssVar("--accent"), ink = cssVar("--ink"), line = cssVar("--line"), muted = cssVar("--muted");
    ctx.fillStyle = surface; ctx.fillRect(0, 0, W, H);
    const { dist, a, b } = result;
    const walls = wallsRef.current;

    if (showClear) {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = idx(x, y);
        if (walls[i]) continue;
        const d = dist[i];
        if (d < R) {
          ctx.globalAlpha = 0.22 * Math.pow(1 - d / R, 1.4);
          ctx.fillStyle = accent; ctx.fillRect(x, y, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = line; ctx.lineWidth = 0.03;
    ctx.beginPath();
    for (let x = 0; x <= W; x++) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = 0; y <= H; y++) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;

    ctx.fillStyle = wall;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (walls[idx(x, y)]) ctx.fillRect(x, y, 1.02, 1.02);

    const drawPath = (p, color, width, dash) => {
      if (!p) return;
      ctx.beginPath();
      p.forEach((i, k) => { const x = (i % W) + 0.5, y = ((i / W) | 0) + 0.5; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
    };
    drawPath(a, muted, 0.2, [0.5, 0.45]);
    drawPath(b, accent, 0.36);
    drawPath(b, ink, 0.08);

    const dot = (i, fill, ring) => {
      const x = (i % W) + 0.5, y = ((i / W) | 0) + 0.5;
      ctx.beginPath(); ctx.arc(x, y, 0.62, 0, 7); ctx.fillStyle = fill; ctx.fill();
      ctx.lineWidth = 0.14; ctx.strokeStyle = ring; ctx.stroke();
    };
    dot(start, ink, surface);
    dot(goal, accent, ink);
  }, [result, size, showClear, theme]);

  const cellAt = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * W), y = Math.floor(((e.clientY - r.top) / r.height) * H);
    return x < 0 || y < 0 || x >= W || y >= H ? null : [x, y];
  };
  const paintTo = ([x, y]) => {
    const p = paintRef.current;
    const walls = wallsRef.current;
    const from = p.last || [x, y];
    const steps = Math.max(Math.abs(x - from[0]), Math.abs(y - from[1]), 1);
    for (let s = 0; s <= steps; s++) {
      const cx = Math.round(from[0] + ((x - from[0]) * s) / steps), cy = Math.round(from[1] + ((y - from[1]) * s) / steps);
      const i = idx(cx, cy);
      if (i === start || i === goal) continue;
      walls[i] = p.value;
    }
    p.last = [x, y];
    setVersion((v) => v + 1);
  };
  const onDown = (e) => {
    const c = cellAt(e); if (!c) return;
    const i = idx(c[0], c[1]);
    if (mode === "start") { if (!wallsRef.current[i] && i !== goal) setStart(i); return; }
    if (mode === "goal") { if (!wallsRef.current[i] && i !== start) setGoal(i); return; }
    canvasRef.current.setPointerCapture(e.pointerId);
    paintRef.current = { active: true, last: null, value: mode === "erase" ? 0 : 1 };
    paintTo(c);
  };
  const onMove = (e) => { if (!paintRef.current.active) return; const c = cellAt(e); if (c) paintTo(c); };
  const onUp = () => { paintRef.current.active = false; };

  const { sa, sb, a, b } = result;
  const noPath = !a;
  const dLen = sa && sb ? ((sb.len / sa.len - 1) * 100) : 0;
  const dClr = sa && sb ? sb.minClear - sa.minClear : 0;

  return (
    <div className="panel">
      <div className="lab-grid">
        <div className="lab-stage">
          <canvas
            ref={canvasRef}
            className="lab-canvas"
            style={{ aspectRatio: `${W} / ${H}`, cursor: mode === "draw" || mode === "erase" ? "crosshair" : "pointer" }}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
            role="img"
            aria-label="Grid map with two planned paths from start to goal: a shortest path and a safety-weighted path"
          />
          <div className="legend">
            <span><i className="sw dash" /> Shortest (A*)</span>
            <span><i className="sw gold" /> Safety-weighted</span>
            <span><i className="sw tint" /> Near a wall</span>
          </div>
        </div>

        <div className="lab-side">
          <fieldset className="seg" aria-label="Edit mode">
            {[["draw", "Draw walls"], ["erase", "Erase"], ["start", "Move start"], ["goal", "Move goal"]].map(([k, label]) => (
              <label key={k} className={mode === k ? "on" : ""}>
                <input type="radio" name={modeGroup} checked={mode === k} onChange={() => setMode(k)} />{label}
              </label>
            ))}
          </fieldset>

          <label className="slider">
            <span>Safety weight <b>{weight}</b></span>
            <input type="range" min="0" max="12" step="1" value={weight} onChange={(e) => setWeight(+e.target.value)} />
            <small>How much the second planner pays to stay away from walls.</small>
          </label>

          <div className="metrics">
            {noPath ? (
              <p className="warn">No route exists. Open a gap in the walls.</p>
            ) : (
              <>
                <div className="m-row m-head"><span /><span>A*</span><span>Safe</span></div>
                <div className="m-row"><span>Path length</span><b>{sa.len.toFixed(1)}</b><b>{sb.len.toFixed(1)}</b></div>
                <div className="m-row"><span>Closest wall</span><b>{sa.minClear.toFixed(1)}</b><b>{sb.minClear.toFixed(1)}</b></div>
                <div className="m-row"><span>Avg. clearance</span><b>{sa.meanClear.toFixed(1)}</b><b>{sb.meanClear.toFixed(1)}</b></div>
                <p className="m-note">
                  {dClr > 0.05 ? <>Safe path is <b>{Math.max(0, dLen).toFixed(0)}% longer</b> and keeps <b>{dClr.toFixed(1)} cells</b> more distance from the nearest wall.</> : <>With this weight, both planners take the same route.</>}
                </p>
              </>
            )}
          </div>

          <div className="btns">
            <label className="check"><input type="checkbox" checked={showClear} onChange={(e) => setShowClear(e.target.checked)} /> Show clearance</label>
            <button onClick={() => { wallsRef.current = defaultWalls(); setStart(idx(2, 3)); setGoal(idx(41, 22)); setVersion((v) => v + 1); }}>Reset</button>
            <button onClick={() => { wallsRef.current = randomWalls(start, goal); setVersion((v) => v + 1); }}>Scatter walls</button>
            <button onClick={() => { wallsRef.current = new Uint8Array(W * H); setVersion((v) => v + 1); }}>Clear</button>
          </div>
        </div>
      </div>
      <p className="lab-foot">
        A simplified illustration, not the research code. Shortest paths tend to hug obstacles; safety-oriented planners give up a little length for clearance. In the actual study (4,081 trials in PathBench), FOAM planners showed a significant clearance advantage over A* and RRT (Mann-Whitney U, p &lt; 0.001) with no cost to success rate or runtime.
      </p>
    </div>
  );
}
