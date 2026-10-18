import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
 
// Path to the processed model — drop xrp_parts.glb in your public/ dir.
const MODEL_URL = "/assets/xrp_parts (1).glb"; // tip: rename the file to xrp_parts.glb and drop the "(1)"
 
// Hero copy lives here so the framing is easy to edit.
const COPY = {
  kicker: "Computer Engineering @ Georgia Tech",
  title: "Hi, I’m Omkaar.",
  lead: "I study Computer Engineering at Georgia Tech, and I design the systems that breathes life into machines. It all started with this robot you see here, in 10th grade.",
};
 
// Shown only when someone taps "About" in the toolbar, so the hero stays clean.
// Rows with empty text are skipped. Swap the defaults for specifics (which
// sensors, what data you logged, what you changed, what you learned): the
// specifics are what turn "I experimented" into evidence.
const ABOUT = {
  title: "About this robot",
  rows: [
    ["Platform", "XRP (eXperiential Robotics Platform), a small educational robot."],
    ["Iterated", "Iterated on the build by adding distance sensors and servors for robot soccer, for example."],
    ["Programmed", "Wrote the code that drives it."],
    ["Sensing", "Integrated sensor data from external sources like IR and ultrasonic sensors to test what the platform can do."],
  ],
};
 
const PALETTES = {
  light: { gold: 0xeaaa00, navy: 0x0b3a5f, steel: 0xc3c9d0, dark: 0x222a33, white: 0xf3f2ed, red: 0xd64545, edge: 0x0e1a26, edgeOpacity: 0.3, shadow: 0.8 },
  dark: { gold: 0xf2b705, navy: 0x2f74a8, steel: 0x8e99a6, dark: 0x3b4756, white: 0xdad7cd, red: 0xe25a5a, edge: 0xffffff, edgeOpacity: 0.24, shadow: 0.0 },
};
const ROLE_CYCLE = ["navy", "gold", "steel", "dark", "white", "red"];
 
// ─────────────────────────────────────────────────────────────────────────────
// PART MAP. Keys are the mesh names inside xrp_parts.glb, which was exported
// from XRP_Kit_v1.stl with every part named (chassis, wheel_L, motor_R, ...).
// Keys starting with "@" are labels placed by position instead of by mesh: the
// Pico is part of the control-board solid in the CAD, so it can't be isolated;
// its label is anchored to the top face of the board instead.
//   id       – used by WIRES below
//   cat      – structure | drive | electronics | power (drives the view presets)
//   role     – palette color
//   noLabel  – part is categorised for the view presets but gets no label
// Add ?identify=1 to the URL and click "IDs" to list every mesh name.
// ─────────────────────────────────────────────────────────────────────────────
const CATS = { structure: "Structure", drive: "Drivetrain", electronics: "Electronics", power: "Power" };
const PART_INFO = {
  chassis: { id: "chassis", label: "Chassis", cat: "structure", role: "steel", note: "The frame everything else mounts to." },
  motor_L: { id: "motorL", label: "Left motor", cat: "drive", role: "navy", note: "Gearmotor that drives the left wheel." },
  motor_R: { id: "motorR", label: "Right motor", cat: "drive", role: "navy", note: "Mirror of the left motor. Driving the two at different speeds steers the robot." },
  wheel_L: { id: "wheelL", label: "Left wheel", cat: "drive", role: "dark", note: "60 mm spoked wheel on the left motor." },
  wheel_R: { id: "wheelR", label: "Right wheel", cat: "drive", role: "dark", note: "60 mm spoked wheel on the right motor." },
  caster_L: { id: "casterL", label: "Left ball caster", cat: "structure", role: "white", note: "Free-rolling ball that holds up the rear of the robot." },
  caster_R: { id: "casterR", label: "Right ball caster", cat: "structure", role: "white", note: "Free-rolling ball that holds up the rear of the robot." },
  board: { id: "board", label: "Control board", cat: "electronics", role: "gold", noLabel: true, note: "" },
  battery: { id: "battery", label: "Battery holder", cat: "power", role: "dark", noLabel: true, note: "" },
  "@pico": { id: "pico", label: "Raspberry Pi Pico", cat: "electronics", role: "red", anchor: { on: "board" }, note: "The RP2040 microcontroller that runs the robot code." },
};
 
// Wires are drawn between part anchors (by `id`). Purely illustrative routing:
// the model has no real cable geometry, so these show connections, not paths.
const WIRES = [
  { a: "pico", b: "motorL", role: "gold" },
  { a: "pico", b: "motorR", role: "red" },
];
 
const VIEWS = [
  { id: "full", label: "Full" },
  { id: "mechanical", label: "Mechanical" },
  { id: "electronics", label: "Electronics" },
  { id: "xray", label: "X-ray" },
];
const GHOST = 0.13;
 
// Assembly finishes at this fraction of the hero's scroll distance. The rest is
// a "hold" where the robot stays assembled so people can use the controls.
// Lower = longer hold. (A taller .hero in your CSS also lengthens the hold.)
const ASSEMBLE_END = 0.7;
 
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
 
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
 
const CSS = `
.xv-labels{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:20}
.xv-lbl{position:absolute;left:0;top:0;opacity:0;visibility:hidden;will-change:transform,opacity}
.xv-tag{position:absolute;top:0;transform:translateY(-50%);display:flex;align-items:center;appearance:none;border:0;background:none;padding:0;cursor:pointer;color:var(--xv-fg);font:600 11px/1.1 ui-monospace,"IBM Plex Mono",monospace;white-space:nowrap;pointer-events:auto}
.xv-lbl[data-side="r"] .xv-tag{left:-4px}
.xv-lbl[data-side="l"] .xv-tag{right:-4px;flex-direction:row-reverse}
.xv-dot{flex:none;width:8px;height:8px;border-radius:50%;background:var(--xv-accent);box-shadow:0 0 0 3px var(--xv-halo)}
.xv-stem{flex:none;width:22px;height:1px;background:var(--xv-accent)}
.xv-txt{padding:5px 8px;border-radius:6px;background:var(--xv-bg);border:1px solid var(--xv-line);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.xv-lbl[data-sel="true"] .xv-txt{background:var(--xv-on-bg);color:var(--xv-on-fg);border-color:transparent}
.xv-tag:focus-visible{outline:2px solid var(--xv-accent);outline-offset:3px;border-radius:6px}
 
.xv-dock{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;width:max-content;max-width:calc(100% - 24px);z-index:25;opacity:0;pointer-events:none}
.xv-card{max-width:min(340px,100%);padding:12px 14px;border-radius:10px;background:var(--xv-bg);border:1px solid var(--xv-line);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--xv-fg);font:400 13px/1.45 system-ui,sans-serif}
.xv-card header{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:4px}
.xv-card b{font-weight:650;font-size:14px}
.xv-card small{opacity:.65;font:500 11px/1 ui-monospace,monospace}
.xv-card button{appearance:none;border:0;background:none;color:inherit;cursor:pointer;opacity:.6;font:inherit;padding:2px 4px}
.xv-card button:hover{opacity:1}
.xv-bar{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px;padding:5px;border-radius:999px;background:var(--xv-bg);border:1px solid var(--xv-line);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:500 12px/1 ui-monospace,"IBM Plex Mono",monospace}
.xv-bar button{appearance:none;border:0;background:transparent;color:var(--xv-fg);padding:8px 12px;border-radius:999px;cursor:pointer;font:inherit;transition:background .15s,color .15s}
.xv-bar button:hover{background:var(--xv-hover)}
.xv-bar button[aria-pressed="true"]{background:var(--xv-on-bg);color:var(--xv-on-fg)}
.xv-bar button:focus-visible{outline:2px solid var(--xv-accent);outline-offset:2px}
.xv-sep{width:1px;height:16px;background:var(--xv-line);margin:0 4px}
.xv-light{--xv-bg:rgba(255,255,255,.8);--xv-fg:#0e1a26;--xv-line:rgba(14,26,38,.16);--xv-hover:rgba(14,26,38,.07);--xv-on-bg:#0b3a5f;--xv-on-fg:#fff;--xv-accent:#0b3a5f;--xv-halo:rgba(11,58,95,.18)}
.xv-dark{--xv-bg:rgba(16,22,30,.76);--xv-fg:#e8e6df;--xv-line:rgba(255,255,255,.16);--xv-hover:rgba(255,255,255,.08);--xv-on-bg:#f2b705;--xv-on-fg:#14110a;--xv-accent:#f2b705;--xv-halo:rgba(242,183,5,.2)}
/* Page text sits above the model's labels. The text layers ignore the pointer so
   clicks still reach a label tucked underneath; links stay clickable. */
.hero-sticky .hero-top,.hero-sticky .hero-intro,.hero-sticky .hero-bottom{z-index:22;pointer-events:none}
.hero-sticky .hero-top a,.hero-sticky .hero-intro a{pointer-events:auto}
.xv-about{max-width:min(380px,100%)}
.xv-about dl{margin:6px 0 10px;display:grid;grid-template-columns:auto 1fr;gap:6px 14px;align-items:baseline}
.xv-about dl>div{display:contents}
.xv-about dt{font:600 10.5px/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.06em;opacity:.65}
.xv-about dd{margin:0}
.xv-link{display:inline-block;color:inherit;font:600 12px/1 ui-monospace,monospace;text-decoration:underline;text-underline-offset:3px}
.xv-mobile-labels{display:none}
@media (max-width:640px){
  .xv-dock{bottom:10px;width:calc(100% - 24px)}
  .xv-bar{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;padding:4px}
  .xv-bar button{min-width:0;padding:9px 4px;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .xv-sep{display:none}
  .xv-stem{width:12px}
  .xv-txt{max-width:112px;overflow:hidden;text-overflow:ellipsis}
  .xv-labels{display:none}
  .xv-mobile-labels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;width:100%;max-height:108px;overflow-y:auto;padding:4px;border:1px solid var(--xv-line);border-radius:10px;background:var(--xv-bg);font:500 10px/1.2 ui-monospace,"IBM Plex Mono",monospace}
  .xv-mobile-labels button{min-width:0;padding:7px 6px;border:0;border-radius:6px;background:transparent;color:var(--xv-fg);font:inherit;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .xv-mobile-labels button[aria-pressed="true"]{background:var(--xv-on-bg);color:var(--xv-on-fg)}
}
@media (prefers-reduced-motion:reduce){.xv-bar button{transition:none}}
`;
 
export default function Hero3D({ theme, resumeUrl }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const introRef = useRef(null);
  const statusRef = useRef(null);
  const countRef = useRef(null);
  const cueRef = useRef(null);
  const cueSubRef = useRef(null);
  const dockRef = useRef(null);
  const labelEls = useRef([]);
  const themeRef = useRef(theme);
  const apiRef = useRef({});
  const uiRef = useRef({});
  const [noGL, setNoGL] = useState(false);
  const [total, setTotal] = useState(0);
  const [defs, setDefs] = useState([]);
 
  const [view, setView] = useState("full");
  const [showLabels, setShowLabels] = useState(false);
  const [showWires, setShowWires] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [spin, setSpin] = useState(() =>
    typeof window === "undefined" ? true : !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [identify, setIdentify] = useState(false);
  const [selected, setSelected] = useState(null);
  const [about, setAbout] = useState(false);
  const [debug] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("identify"));
 
  // the render loop reads UI state from a ref so toggles never rebuild the scene
  uiRef.current = { view, showLabels, showWires, exploded, spin, identify, selected };
 
  const pickView = (id) => {
    setView(id);
    if (id === "electronics") setShowWires(true);
    else if (view === "electronics") setShowWires(false);
  };
 
  useEffect(() => {
    themeRef.current = theme;
    apiRef.current.applyPalette?.(theme);
  }, [theme]);
 
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setSelected(null); setAbout(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
 
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) {
      setNoGL(true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
 
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(4, 8, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 0.9);
    rim.position.set(-6, 3, -5);
    scene.add(rim);
 
    // spinGroup: world-up spin + mouse tilt.
    //   orient: rotates whichever raw axis is "thin" into Y-up.
    //     model: shifts the raw geometry so its center sits on the origin.
    // Splitting these fixes the old single-group setup, where the per-frame
    // `group.rotation.x = tilt` overwrote the orientation fix set at load time.
    const spinGroup = new THREE.Group();
    const orient = new THREE.Group();
    const model = new THREE.Group();
    spinGroup.add(orient);
    orient.add(model);
    scene.add(spinGroup);
 
    // soft ground shadow
    const sc = document.createElement("canvas");
    sc.width = sc.height = 128;
    const sg = sc.getContext("2d");
    const grd = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(14,26,38,0.5)");
    grd.addColorStop(1, "rgba(14,26,38,0)");
    sg.fillStyle = grd;
    sg.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(sc);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.92;
    scene.add(shadow);
    let shadowBase = 0.9;
    let pal = PALETTES.light;
 
    let parts = [];
    let labelTargets = [];
    let wires = [];
    const pulseMat = new THREE.PointsMaterial({ size: 7, sizeAttenuation: false, transparent: true, depthTest: false });
 
    const applyPalette = (name) => {
      pal = PALETTES[name] || PALETTES.light;
      for (const pt of parts) {
        pt.mat.color.setHex(pal[pt.role]);
        pt.mat.emissive.setHex(pal.gold);
        pt.edgeMat.color.setHex(pal.edge);
      }
      for (const w of wires) w.mat.color.setHex(pal[w.role]);
      pulseMat.color.setHex(name === "dark" ? 0xffffff : 0x0e1a26);
      shadowBase = pal.shadow;
    };
    apiRef.current.applyPalette = applyPalette;
    applyPalette(themeRef.current);
 
    const resize = () => {
      const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
 
    let mx = 0, my = 0, smx = 0, smy = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
 
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(section);
 
    let raf = 0;
    let disposed = false;
    const disposables = [];
    let modelSize = 1;
    const upLocal = new THREE.Vector3(0, 1, 0);
 
    const WIRE_N = 28;
 
    const loader = new GLTFLoader();
    loader.load(
      MODEL_URL,
      (gltf) => {
        if (disposed) return;
        const rng = mulberry32(9015);
        const meshes = [];
        gltf.scene.traverse((obj) => { if (obj.isMesh) meshes.push(obj); });
 
        const localBoxes = meshes.map((mesh) => {
          mesh.geometry.computeBoundingBox();
          return mesh.geometry.boundingBox.clone();
        });
        const modelBox = localBoxes.reduce((acc, b) => acc.union(b), new THREE.Box3().makeEmpty());
        const modelCenter = modelBox.getCenter(new THREE.Vector3());
        const modelDims = modelBox.getSize(new THREE.Vector3());
        modelSize = modelDims.length() || 1;
 
        const dims = [modelDims.x, modelDims.y, modelDims.z];
        const thinAxis = dims.indexOf(Math.min(...dims));
        if (thinAxis === 2) { orient.rotation.x = -Math.PI / 2; upLocal.set(0, 0, 1); }
        else if (thinAxis === 0) { orient.rotation.z = Math.PI / 2; upLocal.set(1, 0, 0); }
        // center the raw geometry on the origin so spin pivots around the robot
        model.position.copy(modelCenter).negate();
 
        meshes.forEach((mesh, i) => {
          mesh.geometry.computeVertexNormals();
          const info = PART_INFO[mesh.name] || PART_INFO["#" + i] || null;
          const role = info?.role || ROLE_CYCLE[i % ROLE_CYCLE.length];
          const mat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.62, metalness: 0.05 });
          const edgeMat = new THREE.LineBasicMaterial({ transparent: true });
          disposables.push(mat, edgeMat);
          mesh.material = mat;
          const edges = new THREE.EdgesGeometry(mesh.geometry, 45);
          disposables.push(edges);
          mesh.add(new THREE.LineSegments(edges, edgeMat));
          model.add(mesh);
 
          const center = localBoxes[i].getCenter(new THREE.Vector3());
          const pos = new THREE.Vector3(0, 0, 0);
          const baseQ = new THREE.Quaternion();
          const away = center.clone().sub(modelCenter);
          if (away.lengthSq() < 1e-6) away.set(rng() - 0.5, rng() - 0.3, rng() - 0.5);
          away.add(new THREE.Vector3(rng() - 0.5, rng() - 0.3, rng() - 0.5).multiplyScalar(0.35 * modelSize));
          away.normalize();
          const mag = modelSize * (0.5 + rng() * 0.7);
          const exp = away.multiplyScalar(mag);
          const expQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(rng() * 6.28, rng() * 6.28, rng() * 6.28));
          parts.push({
            i, mesh, mat, edgeMat, role, info, center, pos, baseQ, exp, expQ,
            delay: (i / meshes.length) * 0.5 + rng() * 0.08,
            phase: rng() * 6.28,
            op: 1, hl: 0, transparent: false, side: "r",
          });
        });
 
        // position-anchored labels: ride along with their host part so they
        // stay put through assembly and explode
        const tags = [];
        Object.values(PART_INFO).forEach((info) => {
          if (!info.anchor) return;
          const j = parts.findIndex((pt) => pt.info?.id === info.anchor.on);
          if (j < 0) return;
          const axis = ["x", "y", "z"][thinAxis];
          const point = localBoxes[j].getCenter(new THREE.Vector3());
          point[axis] = localBoxes[j].max[axis];
          tags.push({ i: parts.length + tags.length, tag: true, info, center: point, mesh: parts[j].mesh, host: parts[j], side: "r" });
        });
        labelTargets = [...parts, ...tags];
 
        // wires between labeled parts
        const byId = {};
        labelTargets.forEach((pt) => { if (pt.info?.id) byId[pt.info.id] = pt; });
        wires = WIRES.filter((w) => byId[w.a] && byId[w.b]).map((w, k) => {
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(WIRE_N * 3), 3));
          const mat = new THREE.LineBasicMaterial({ transparent: true, depthTest: false });
          const line = new THREE.Line(geo, mat);
          line.renderOrder = 5;
          line.frustumCulled = false;
          line.visible = false;
          const pgeo = new THREE.BufferGeometry();
          pgeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
          const pulse = new THREE.Points(pgeo, pulseMat);
          pulse.renderOrder = 6;
          pulse.frustumCulled = false;
          pulse.visible = false;
          model.add(line, pulse);
          disposables.push(geo, pgeo, mat);
          return { ...w, from: byId[w.a], to: byId[w.b], geo, mat, line, pulse, pgeo, k };
        });
        disposables.push(pulseMat);
 
        applyPalette(themeRef.current);
 
        shadow.scale.set(modelSize * 2.2, modelSize * 2.2, 1);
        shadow.position.y = -dims[thinAxis] / 2 - modelSize * 0.01;
 
        setDefs(labelTargets.map((pt) => ({ i: pt.i, name: pt.mesh.name, info: pt.info, tag: !!pt.tag })));
        setTotal(parts.length);
        if (countRef.current) countRef.current.textContent = `00 / ${parts.length}`;
        if (statusRef.current) statusRef.current.textContent = `${parts.length} parts, still in pieces`;
      },
      undefined,
      (err) => console.error("Failed to load hero model", err)
    );
 
    // scratch vectors
    const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3(), vP = new THREE.Vector3();
    const endpoint = (pt, out) => out.copy(pt.center).applyQuaternion(pt.mesh.quaternion).add(pt.mesh.position);
    const bezier = (a, c, b, u, out) => {
      const k = 1 - u;
      return out.set(
        k * k * a.x + 2 * k * u * c.x + u * u * b.x,
        k * k * a.y + 2 * k * u * c.y + u * u * b.y,
        k * k * a.z + 2 * k * u * c.z + u * u * b.z
      );
    };
 
    let last = performance.now(), t = 0, P = reduce ? 1 : 0;
    let lastCount = -1, lastStatus = "", lastCue = "";
    let spinAngle = 0, spinSpeed = 1, expl = 0, la = 1, wf = 0;
 
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || parts.length === 0) {
        renderer.render(scene, camera);
        return;
      }
      t += dt;
      const ui = uiRef.current;
      const selI = ui.selected != null && ui.selected < parts.length ? ui.selected : null;
 
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const target = reduce ? 1 : clamp(-rect.top / (span * ASSEMBLE_END));
      P += (target - P) * (1 - Math.exp(-dt * 7));
      if (Math.abs(target - P) < 0.0005) P = target;
 
      smx += (mx - smx) * 0.05;
      smy += (my - smy) * 0.05;
 
      const k = 1 - Math.exp(-dt * 8);
      expl += ((ui.exploded ? 1 : 0) - expl) * k;
      la += ((ui.showLabels ? 1 : 0) - la) * k;
      wf += ((ui.showWires ? 1 : 0) - wf) * k;
      spinSpeed += ((ui.spin && ui.selected == null && !reduce ? 1 : 0) - spinSpeed) * k;
      spinAngle += dt * 0.16 * spinSpeed;
 
      let count = 0;
      for (let i = 0; i < parts.length; i++) {
        const pt = parts[i];
        const lt = clamp((P - pt.delay) / 0.42);
        const e = easeOutCubic(lt);
        pt.mesh.position.lerpVectors(pt.exp, pt.pos, e);
        pt.mesh.position.y += Math.sin(t * 0.8 + pt.phase) * 0.02 * modelSize * (1 - e);
        if (expl > 0.001) pt.mesh.position.addScaledVector(pt.exp, 0.3 * expl * smooth(P));
        pt.mesh.quaternion.slerpQuaternions(pt.expQ, pt.baseQ, e);
        if (lt >= 1) count++;
 
        // view presets → target opacity per part
        const cat = pt.info?.cat || "structure";
        let base = 1;
        if (ui.view === "xray") base = 0.26;
        else if (ui.view === "mechanical") base = cat === "structure" || cat === "drive" ? 1 : GHOST;
        else if (ui.view === "electronics") base = cat === "electronics" || cat === "power" ? 1 : GHOST;
        if (selI != null) base = pt.i === selI ? 1 : Math.min(base, 0.3);
        pt.op += (base - pt.op) * k;
        const trans = pt.op < 0.995;
        if (trans !== pt.transparent) { pt.transparent = trans; pt.mat.transparent = trans; pt.mat.needsUpdate = true; }
        pt.mat.opacity = pt.op;
        pt.mat.depthWrite = pt.op > 0.7;
        pt.edgeMat.opacity = Math.min(1, pal.edgeOpacity * (ui.view === "xray" ? 1.8 : 1)) * pt.op;
        pt.hl += ((selI === pt.i ? 1 : 0) - pt.hl) * k;
        pt.mat.emissiveIntensity = pt.hl * 0.4 * (0.75 + 0.25 * Math.sin(t * 4));
      }
 
      spinGroup.rotation.y = 0.55 + spinAngle + smx * 0.35 + P * 0.9;
      spinGroup.rotation.x = smy * 0.08;
 
      // wires follow their parts, so they assemble and explode with the model
      const wireAlpha = wf * smooth((P - 0.85) / 0.12);
      for (const w of wires) {
        const on = wireAlpha > 0.01;
        w.line.visible = w.pulse.visible = on;
        if (!on) continue;
        endpoint(w.from, vA);
        endpoint(w.to, vB);
        vC.copy(vA).add(vB).multiplyScalar(0.5).addScaledVector(upLocal, modelSize * 0.1);
        const arr = w.geo.attributes.position.array;
        for (let s = 0; s < WIRE_N; s++) {
          bezier(vA, vC, vB, s / (WIRE_N - 1), vP);
          arr[s * 3] = vP.x; arr[s * 3 + 1] = vP.y; arr[s * 3 + 2] = vP.z;
        }
        w.geo.attributes.position.needsUpdate = true;
        w.mat.opacity = 0.95 * wireAlpha;
        bezier(vA, vC, vB, (t * 0.35 + w.k * 0.31) % 1, vP);
        const pa = w.pgeo.attributes.position.array;
        pa[0] = vP.x; pa[1] = vP.y; pa[2] = vP.z;
        w.pgeo.attributes.position.needsUpdate = true;
      }
      pulseMat.opacity = wireAlpha;
 
      const aspect = camera.aspect;
      const fit = aspect < 1.15 ? Math.min(2.1, Math.pow(1.15 / aspect, 0.65)) : 1;
      const dist = modelSize * (2.6 - 1.1 * easeInOut(P)) * fit;
      camera.position.set(0, modelSize * (0.55 + P * 0.05), dist);
      const lift = aspect < 0.9 ? modelSize * 0.4 * smooth(P) : 0;
      camera.lookAt(0, -modelSize * 0.03 - lift, 0);
 
      shadow.material.opacity = (0.1 + 0.9 * smooth(P * 1.2)) * shadowBase;
      renderer.render(scene, camera);
 
      // labels: project each part's anchor to screen space (after render so matrices are current)
      const labelFade = smooth((P - 0.93) / 0.07);
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      for (let n = 0; n < labelTargets.length; n++) {
        const pt = labelTargets[n];
        const i = pt.i;
        const el = labelEls.current[i];
        if (!el) continue;
        const op = pt.tag ? pt.host.op : pt.op;
        const wants = ui.identify ? 1 : pt.info && !pt.info.noLabel ? la : 0;
        const alpha = labelFade * wants * (op < 0.5 && ui.selected !== i ? 0.4 : 1);
        if (alpha < 0.03) { el.style.visibility = "hidden"; continue; }
        vP.copy(pt.center).applyMatrix4(pt.mesh.matrixWorld).project(camera);
        if (vP.z > 1) { el.style.visibility = "hidden"; continue; }
        const x = (vP.x * 0.5 + 0.5) * cw, y = (-vP.y * 0.5 + 0.5) * ch;
        const side = x > cw / 2 ? "r" : "l";
        if (side !== pt.side) { pt.side = side; el.dataset.side = side; }
        el.style.visibility = "visible";
        el.style.opacity = alpha.toFixed(2);
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      }
 
      if (count !== lastCount) {
        lastCount = count;
        if (countRef.current) countRef.current.textContent = `${String(count).padStart(2, "0")} / ${parts.length}`;
      }
      const status = P < 0.02 ? `${parts.length} parts, still in pieces` : P < 0.98 ? "Assembling" : "Assembled";
      if (status !== lastStatus) {
        lastStatus = status;
        if (statusRef.current) statusRef.current.textContent = status;
      }
      const cue = P < 0.98 ? "0" : "1";
      if (cue !== lastCue) {
        lastCue = cue;
        if (cueRef.current) cueRef.current.textContent = cue === "0" ? "Scroll to build it" : "Now let's run some experiments";
        if (cueSubRef.current) cueSubRef.current.textContent = cue === "0" ? "Every part has a place." : "Keep scrolling.";
      }
      if (introRef.current) {
        const o = smooth((P - 0.8) / 0.15);
        introRef.current.style.opacity = o.toFixed(3);
        introRef.current.style.transform = `translateY(${((1 - o) * 14).toFixed(1)}px)`;
        introRef.current.style.pointerEvents = "none";
      }
      if (dockRef.current) {
        const d = smooth((P - 0.95) / 0.05);
        dockRef.current.style.opacity = d.toFixed(3);
        dockRef.current.style.pointerEvents = d > 0.4 ? "auto" : "none";
      }
    };
    raf = requestAnimationFrame(tick);
 
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      parts.forEach((pt) => pt.mesh.geometry?.dispose());
      disposables.forEach((d) => d.dispose());
      shadow.geometry.dispose();
      shadow.material.dispose();
      shadowTex.dispose();
      renderer.dispose();
      apiRef.current = {};
    };
  }, []);
 
  const sel = selected != null ? defs[selected] : null;
  const labelText = (d) => (identify && !d.tag ? `#${d.i} · ${d.name || "(unnamed)"}` : d.info?.label || `#${d.i}`);
 
  return (
    <section className="hero" ref={sectionRef} aria-label="Introduction">
      <style>{CSS}</style>
      <div className="hero-sticky">
        {!noGL && <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />}
 
        {!noGL && (
          <div className={`xv-labels xv-${theme === "dark" ? "dark" : "light"}`}>
            {defs.map((d) => (
              <div
                key={d.i}
                className="xv-lbl"
                data-side="r"
                data-sel={selected === d.i}
                ref={(el) => { labelEls.current[d.i] = el; }}
              >
                <button
                  type="button"
                  className="xv-tag"
                  aria-pressed={selected === d.i}
                  aria-label={d.info ? `${d.info.label}, ${CATS[d.info.cat]}` : labelText(d)}
                  onClick={() => { setAbout(false); setSelected((s) => (s === d.i ? null : d.i)); }}
                >
                  <span className="xv-dot" />
                  <span className="xv-stem" />
                  <span className="xv-txt">{labelText(d)}</span>
                </button>
              </div>
            ))}
          </div>
        )}
 
        <div className="hero-top">
          <span className="status"><i aria-hidden="true" /><span ref={statusRef}>Loading model…</span></span>
          <a href="#work" className="skip">Skip to the work ↘</a>
        </div>
 
        <div className="hero-intro" ref={introRef} style={noGL ? { opacity: 1 } : undefined}>
          <div className="intro-left">
            <p className="kicker">{COPY.kicker}</p>
            <h1>{COPY.title}</h1>
          </div>
          <div className="intro-right">
            <p className="lead">{COPY.lead}</p>
            {resumeUrl && <a className="hero-resume" href={resumeUrl} target="_blank" rel="noreferrer">View resume ↗</a>}
          </div>
        </div>
 
        {!noGL && (
          <div className={`xv-dock xv-${theme === "dark" ? "dark" : "light"}`} ref={dockRef}>
            {about && !sel?.info && (
              <div className="xv-card xv-about" role="status">
                <header>
                  <b>{ABOUT.title}</b>
                  <button type="button" onClick={() => setAbout(false)} aria-label="Close about">✕</button>
                </header>
                <dl>
                  {ABOUT.rows.filter(([, text]) => text).map(([label, text]) => (
                    <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
                  ))}
                </dl>
                <a className="xv-link" href="#work">See the experiments ↘</a>
              </div>
            )}
            {sel?.info && (
              <div className="xv-card" role="status">
                <header>
                  <b>{sel.info.label}</b>
                  <span>
                    <small>{CATS[sel.info.cat]}</small>
                    <button type="button" onClick={() => setSelected(null)} aria-label="Close part details">✕</button>
                  </span>
                </header>
                {sel.info.note}
              </div>
            )}
            {showLabels && (
              <div className="xv-mobile-labels" aria-label="Robot parts">
                {defs.filter((d) => d.info && !d.info.noLabel).map((d) => (
                  <button
                    key={d.i}
                    type="button"
                    aria-pressed={selected === d.i}
                    onClick={() => { setAbout(false); setSelected((s) => (s === d.i ? null : d.i)); }}
                  >
                    {d.info.label}
                  </button>
                ))}
              </div>
            )}
            <div className="xv-bar" role="toolbar" aria-label="Model view controls">
              <button type="button" aria-pressed={about} onClick={() => { setAbout((a) => !a); setSelected(null); }}>About</button>
              <span className="xv-sep" aria-hidden="true" />
              {VIEWS.map((v) => (
                <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => pickView(v.id)}>
                  {v.label}
                </button>
              ))}
              <span className="xv-sep" aria-hidden="true" />
              <button type="button" aria-pressed={showLabels} onClick={() => setShowLabels((s) => !s)}>Labels</button>
              <button type="button" aria-pressed={exploded} onClick={() => setExploded((s) => !s)}>Exploded</button>
              <button type="button" aria-pressed={spin} onClick={() => setSpin((s) => !s)}>Spin</button>
              {debug && <button type="button" aria-pressed={identify} onClick={() => setIdentify((s) => !s)}>IDs</button>}
            </div>
          </div>
        )}
 
        <div className="hero-bottom">
          <div className="cue">
            <span className="cue-btn" aria-hidden="true">↓</span>
            <div>
              <b ref={cueRef}>Scroll to build it</b>
              <small ref={cueSubRef}>Every part has a place.</small>
            </div>
          </div>
          <div className="count">
            <b ref={countRef}>{`00 / ${total}`}</b>
            <small>parts in place</small>
          </div>
        </div>
      </div>
    </section>
  );
}