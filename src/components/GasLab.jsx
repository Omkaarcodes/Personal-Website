import { useEffect, useRef, useState } from "react";

const GW = 40, GH = 24, N = GW * GH;
const D = 1, K = 0.06, Q = 1, DT = 0.2, SIG = 0.4, SWEEPS = 30, OMEGA = 1.7, WARM = 420;
const idx = (x, y) => y * GW + x;
const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

function makeWalls() {
  const w = new Uint8Array(N);
  const rect = (x, y, ww, hh) => { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) w[idx(i, j)] = 1; };
  rect(0, 0, GW, 1); rect(0, GH - 1, GW, 1); rect(0, 0, 1, GH); rect(GW - 1, 0, 1, GH);
  rect(13, 1, 2, 9); rect(13, 13, 2, 10);
  rect(26, 1, 2, 4); rect(26, 8, 2, 8); rect(26, 19, 2, 4);
  rect(6, 5, 3, 3); rect(5, 15, 4, 2); rect(19, 15, 3, 3); rect(19, 5, 2, 3); rect(32, 10, 3, 3);
  return w;
}

const WALLS = makeWalls();
const FREE = [];
for (let i = 0; i < N; i++) if (!WALLS[i]) FREE.push(i);
const NC = FREE.length;
const CAND_OF = new Int16Array(N).fill(-1);
FREE.forEach((cell, c) => { CAND_OF[cell] = c; });
const NB = new Int16Array(N * 4).fill(-1);
const DEG = new Uint8Array(N);
for (const i of FREE) {
  const x = i % GW, y = (i / GW) | 0;
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy], k) => {
    const j = idx(x + dx, y + dy);
    if (!WALLS[j]) { NB[i * 4 + k] = j; DEG[i]++; }
  });
}
const START = idx(3, 12);
const DIRS8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

function randn() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v); }

// Solved with successive over-relaxation (SOR).
// LG[cell * NC + candidate] = log steady-state concentration at `cell` if the source were at `candidate`.
function buildModel(onProgress) {
  const LG = new Float32Array(N * NC);
  const u = new Float32Array(N);
  let c = 0;
  return new Promise((resolve) => {
    const chunk = () => {
      const end = Math.min(NC, c + 24);
      for (; c < end; c++) {
        const s = FREE[c];
        u.fill(0);
        for (let it = 0; it < SWEEPS; it++) {
          for (let a = 0; a < NC; a++) {
            const i = FREE[a]; let sum = 0;
            for (let k = 0; k < 4; k++) { const j = NB[i * 4 + k]; if (j >= 0) sum += u[j]; }
            u[i] += OMEGA * ((D * sum + (i === s ? Q : 0)) / (D * DEG[i] + K) - u[i]);
          }
          for (let a = NC - 1; a >= 0; a--) {
            const i = FREE[a]; let sum = 0;
            for (let k = 0; k < 4; k++) { const j = NB[i * 4 + k]; if (j >= 0) sum += u[j]; }
            u[i] += OMEGA * ((D * sum + (i === s ? Q : 0)) / (D * DEG[i] + K) - u[i]);
          }
        }
        for (const i of FREE) LG[i * NC + c] = Math.log(Math.max(u[i], 1e-4));
      }
      onProgress(c / NC);
      if (c < NC) setTimeout(chunk, 0); else resolve(LG);
    };
    chunk();
  });
}

let modelPromise = null;
let modelProgress = 0;
const progressListeners = new Set();
export function prefetchGasModel() {
  if (!modelPromise) {
    modelPromise = buildModel((p) => { modelProgress = p; progressListeners.forEach((f) => f(p)); });
  }
  return modelPromise;
}

function newSim(src) {
  return {
    src, u: new Float32Array(N), un: new Float32Array(N),
    logb: new Float32Array(NC), b: new Float32Array(NC).fill(1 / NC),
    pos: START, trail: [START], visits: new Uint8Array(N), steps: 0, fieldSteps: 0, localized: false, map: -1, conf: 0, err: null, acc: 0,
  };
}
function randomSource() {
  for (;;) {
    const c = FREE[(Math.random() * NC) | 0];
    const x = c % GW, y = (c / GW) | 0;
    if (Math.hypot(x - 3, y - 12) > 12) return c;
  }
}

export default function GasLab({ theme, active = true }) {
  const canvasRef = useRef(null);
  const simRef = useRef(null);
  const modelRef = useRef(null);
  const flags = useRef({ paused: false, belief: true, reveal: false });
  const [progress, setProgress] = useState(modelProgress);
  const [ready, setReady] = useState(false);
  const [hud, setHud] = useState({ steps: 0, conf: 0, err: null, status: "Preparing" });
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [belief, setBelief] = useState(true);
  const [reveal, setReveal] = useState(false);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    let alive = true;
    const on = (p) => alive && setProgress(p);
    progressListeners.add(on);
    // Keep model generation off the initial 3D hero render.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      prefetchGasModel().then((LG) => {
        if (!alive) return;
        modelRef.current = LG;
        simRef.current = newSim(randomSource());
        setReady(true);
      });
    }, { rootMargin: "500px" });
    // A translated preview is clipped until its slide enters the stage.
    // Prepare it as the whole showcase approaches instead.
    const canvas = canvasRef.current;
    observer.observe(canvas.closest(".work-stage") ?? canvas);
    return () => {
      alive = false;
      observer.disconnect();
      progressListeners.delete(on);
    };
  }, []);

  useEffect(() => { flags.current = { paused, belief, reveal, active }; }, [paused, belief, reveal, active]);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const LG = modelRef.current;
    let raf = 0, last = performance.now(), hudT = 0, visible = true;

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round((canvas.width * GH) / GW);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    const stepField = (s) => {
      const { u, un, src } = s;
      for (let a = 0; a < NC; a++) {
        const i = FREE[a]; let lap = 0;
        for (let k = 0; k < 4; k++) { const j = NB[i * 4 + k]; if (j >= 0) lap += u[j] - u[i]; }
        un[i] = u[i] + DT * (D * lap - K * u[i] + (i === src ? Q : 0));
      }
      s.u = un; s.un = u; s.fieldSteps++;
    };

    const agentTick = (s) => {
      // 1. read the sensor, update belief
      const xi = s.pos;
      const ly = Math.log(Math.max(s.u[xi] * Math.exp(0.15 * randn()), 1e-4));
      const base = xi * NC;
      let mx = -Infinity;
      for (let c = 0; c < NC; c++) {
        const d = ly - LG[base + c];
        s.logb[c] += -(d * d) / (2 * SIG * SIG);
        if (s.logb[c] > mx) mx = s.logb[c];
      }
      let sum = 0;
      for (let c = 0; c < NC; c++) { s.logb[c] -= mx; s.b[c] = Math.exp(s.logb[c]); sum += s.b[c]; }
      let best = 0;
      for (let c = 0; c < NC; c++) { s.b[c] /= sum; if (s.b[c] > s.b[best]) best = c; }
      s.map = best;
      const bx = FREE[best] % GW, by = (FREE[best] / GW) | 0;
      let conf = 0;
      for (let c = 0; c < NC; c++) { const cx = FREE[c] % GW, cy = (FREE[c] / GW) | 0; if (Math.hypot(cx - bx, cy - by) <= 2) conf += s.b[c]; }
      s.conf = conf;
      s.steps++;
      s.err = Math.hypot(bx - (s.src % GW), by - ((s.src / GW) | 0));
      if (conf > 0.9 && s.steps > 12) { s.localized = true; return; }

      // 2. pick the reachable cell where the remaining hypotheses disagree most
      //    (discounted by travel distance), then take one step toward it
      const dist = new Int16Array(N).fill(-1), par = new Int16Array(N).fill(-1);
      const queue = [xi]; dist[xi] = 0;
      for (let h = 0; h < queue.length; h++) {
        const c0 = queue[h], cx = c0 % GW, cy = (c0 / GW) | 0;
        for (const [dx, dy] of DIRS8) {
          const j = idx(cx + dx, cy + dy);
          if (WALLS[j] || dist[j] >= 0) continue;
          if (dx && dy && (WALLS[idx(cx + dx, cy)] || WALLS[idx(cx, cy + dy)])) continue;
          dist[j] = dist[c0] + 1; par[j] = c0; queue.push(j);
        }
      }
      let target = xi, bestScore = -Infinity;
      for (let a = 0; a < NC; a++) {
        const j = FREE[a];
        if (dist[j] < 0) continue;
        const o = j * NC; let m = 0;
        for (let c = 0; c < NC; c++) m += s.b[c] * LG[o + c];
        let v = 0;
        for (let c = 0; c < NC; c++) { const d = LG[o + c] - m; v += s.b[c] * d * d; }
        const score = v * Math.exp(-dist[j] / 14) - 0.8 * s.visits[j] + Math.random() * 0.02;
        if (score > bestScore) { bestScore = score; target = j; }
      }
      let next = xi;
      if (target !== xi) { next = target; while (par[next] !== xi && par[next] >= 0) next = par[next]; }
      s.pos = next; s.visits[next] = Math.min(250, s.visits[next] + 1);
      s.trail.push(next); if (s.trail.length > 60) s.trail.shift();
    };

    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const hex = (h) => { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };

    const draw = (s) => {
      const sc = canvas.width / GW;
      ctx.setTransform(sc, 0, 0, sc, 0, 0);
      const surfaceC = hex(cssVar("--surface")), accentC = hex(cssVar("--accent")), hot = [214, 84, 20];
      const wall = cssVar("--wall"), ink = cssVar("--ink"), navy = cssVar("--navy"), accent = cssVar("--accent"), surface = cssVar("--surface");
      ctx.fillStyle = surface; ctx.fillRect(0, 0, GW, GH);
      let umax = 1e-6; for (let a = 0; a < NC; a++) umax = Math.max(umax, s.u[FREE[a]]);
      for (let a = 0; a < NC; a++) {
        const i = FREE[a], t = Math.pow(Math.min(1, s.u[i] / umax), 0.5);
        const col = t < 0.55 ? mix(surfaceC, accentC, t / 0.55) : mix(accentC, hot, (t - 0.55) / 0.45);
        ctx.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
        ctx.fillRect(i % GW, (i / GW) | 0, 1.03, 1.03);
      }
      ctx.fillStyle = wall;
      for (let i = 0; i < N; i++) if (WALLS[i]) ctx.fillRect(i % GW, (i / GW) | 0, 1.03, 1.03);

      if (flags.current.belief && s.steps > 0) {
        let bm = 0; for (let c = 0; c < NC; c++) bm = Math.max(bm, s.b[c]);
        ctx.fillStyle = navy; ctx.globalAlpha = 0.6;
        for (let c = 0; c < NC; c++) {
          const r = 0.46 * Math.sqrt(s.b[c] / bm);
          if (r < 0.07) continue;
          ctx.beginPath(); ctx.arc((FREE[c] % GW) + 0.5, ((FREE[c] / GW) | 0) + 0.5, r, 0, 7); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      // trail + robot
      ctx.beginPath();
      s.trail.forEach((i, k) => { const x = (i % GW) + 0.5, y = ((i / GW) | 0) + 0.5; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.strokeStyle = ink; ctx.lineWidth = 0.1; ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
      const rx = (s.pos % GW) + 0.5, ry = ((s.pos / GW) | 0) + 0.5;
      ctx.beginPath(); ctx.arc(rx, ry, 0.6, 0, 7); ctx.fillStyle = ink; ctx.fill();
      ctx.lineWidth = 0.16; ctx.strokeStyle = surface; ctx.stroke();

      // estimate crosshair
      if (s.steps >= 3 && s.map >= 0) {
        const ex = (FREE[s.map] % GW) + 0.5, ey = ((FREE[s.map] / GW) | 0) + 0.5;
        ctx.strokeStyle = s.localized ? "#1a9f5a" : ink; ctx.lineWidth = 0.12;
        ctx.beginPath(); ctx.arc(ex, ey, 1.1, 0, 7); ctx.moveTo(ex - 1.7, ey); ctx.lineTo(ex + 1.7, ey); ctx.moveTo(ex, ey - 1.7); ctx.lineTo(ex, ey + 1.7); ctx.stroke();
      }
      if (flags.current.reveal || s.localized) {
        const sx = (s.src % GW) + 0.5, sy = ((s.src / GW) | 0) + 0.5;
        ctx.beginPath(); ctx.moveTo(sx, sy - 0.8); ctx.lineTo(sx + 0.8, sy); ctx.lineTo(sx, sy + 0.8); ctx.lineTo(sx - 0.8, sy); ctx.closePath();
        ctx.fillStyle = accent; ctx.fill(); ctx.lineWidth = 0.14; ctx.strokeStyle = ink; ctx.stroke();
      }
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const s = simRef.current;
      if (!s || !visible || !flags.current.active) return;
      if (!flags.current.paused) {
        const n = s.fieldSteps < WARM ? 12 : 1;
        for (let k = 0; k < n; k++) stepField(s);
        if (s.fieldSteps >= WARM && !s.localized) {
          s.acc += dt;
          while (s.acc > 0.1) { s.acc -= 0.1; if (!s.localized) agentTick(s); }
        }
      }
      draw(s);
      hudT += dt;
      if (hudT > 0.12) {
        hudT = 0;
        const status = s.localized ? "Source localized" : s.fieldSteps < WARM ? "Plume spreading" : flags.current.paused ? "Paused" : "Searching";
        setHud((h) => (h.steps === s.steps && h.status === status && Math.abs(h.conf - s.conf) < 0.005 ? h : { steps: s.steps, conf: s.conf, err: s.err, status }));
      }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [ready, theme]);

  const restart = (src) => { simRef.current = newSim(src ?? randomSource()); };
  const onClick = (e) => {
    if (!ready) return;
    const r = canvasRef.current.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * GW), y = Math.floor(((e.clientY - r.top) / r.height) * GH);
    const i = idx(x, y);
    if (x >= 0 && y >= 0 && x < GW && y < GH && !WALLS[i]) restart(i);
  };

  const pct = Math.round(hud.conf * 100);
  return (
    <div className="panel">
      <div className="lab-grid">
        <div className="lab-stage">
          <canvas
            ref={canvasRef}
            className="lab-canvas"
            style={{ aspectRatio: `${GW} / ${GH}`, cursor: "pointer", visibility: ready ? "visible" : "hidden" }}
            onClick={onClick}
            role="img"
            aria-label="Gas concentration map with a robot searching for a hidden gas source"
          />
          {!ready && <div className="loading">Preparing plume model… {Math.round(progress * 100)}%</div>}
          <div className="legend">
            <span><i className="sw heat" /> Gas concentration</span>
            <span><i className="sw dots" /> Robot’s belief</span>
            <span><i className="sw robot" /> Sensor robot</span>
          </div>
        </div>

        <div className="lab-side">
          <div className="metrics">
            <div className="status-line"><i className={hud.status === "Source localized" ? "ok" : ""} />{hud.status}</div>
            <div className="m-row two"><span>Readings taken</span><b>{hud.steps}</b></div>
            <div className="m-row two"><span>Confidence</span><b>{pct}%</b></div>
            <div className="m-row two"><span>Estimate error</span><b>{hud.err === null ? "–" : `${hud.err.toFixed(1)} cells`}</b></div>
            <p className="m-note">Click anywhere on the map to hide the source there.</p>
          </div>
          <div className="btns">
            <label className="check"><input type="checkbox" checked={belief} onChange={(e) => setBelief(e.target.checked)} /> Show belief</label>
            <label className="check"><input type="checkbox" checked={reveal} onChange={(e) => setReveal(e.target.checked)} /> Reveal source</label>
            <button onClick={() => setPaused((p) => !p)} disabled={!ready}>{paused ? "Resume" : "Pause"}</button>
            <button onClick={() => restart()} disabled={!ready}>New hidden source</button>
          </div>
        </div>
      </div>
      <p className="lab-foot">
        A coarse, simplified version of the idea, not the C++ solver. Gas diffuses and decays across a walled floor plan. The robot takes one noisy reading at a time, updates a Bayesian belief over every possible source location, and steps toward where the remaining hypotheses disagree most.
      </p>
    </div>
  );
}
