import { useEffect, useId, useState } from "react";
import "./go2.css";

// pathfinding-tests/room.js, drawn with z across the screen and x down.
const room = [[0, 0], [15.45, 0], [15.45, 5.16], [12.26, 5.16], [12.26, 9.07], [0, 9.07]];
const offset = [0.10, 2.00]; // x, z
const gold = "#ffcc54";
const mint = "#66e1ce";
const coral = "#ff9b84";

function FloorPlan({ description, children }) {
  const grid = useId();
  return (
    <svg className="go2-map" viewBox="-0.75 -0.75 16.95 10.57" role="img" aria-label={description}>
      <defs>
        <pattern id={grid} width="0.5" height="0.5" patternUnits="userSpaceOnUse">
          <circle cx="0.25" cy="0.25" r="0.022" fill="#7090a9" />
        </pattern>
      </defs>
      <polygon points={room.join(" ")} fill={"url(#" + grid + ")"} stroke="#aec4d5" strokeWidth=".08" />
      <path d="M13 8.1v.22h2v-.22" fill="none" stroke="#aec4d5" strokeWidth=".05" />
      <text x="14" y="7.8" textAnchor="middle" fill="#d1deea" fontSize=".48">2 m</text>
      {children}
    </svg>
  );
}

function Switch({ label, options, current, onChange }) {
  return (
    <div className="go2-switch" role="group" aria-label={label}>
      {options.map((option, i) => (
        <button key={option} type="button" aria-pressed={current === i} onClick={() => onChange(i)}>
          {option}
        </button>
      ))}
    </div>
  );
}

function FrameMap() {
  const [frame, setFrame] = useState(0);
  const points = [
    { label: "Server placement", x: 0.47, z: 0.98, color: gold },
    { label: "My visual estimate", x: 0.47, z: 12, color: mint },
  ];
  return (
    <figure className="go2-figure">
      <header>
        <strong>Server and dashboard coordinates</strong>
        <Switch label="Coordinate system" options={["Server", "Dashboard"]} current={frame} onChange={setFrame} />
      </header>
      <FloorPlan description="The server placement and my visual estimate are about 11 meters apart along the long wall in either coordinate system.">
        <path d="M2.98 1v1.3M14 1v1.3M2.98 2.1H14" fill="none" stroke="#a8c3d5" strokeWidth=".05" />
        <text x="8.49" y="1.74" textAnchor="middle" fontSize=".65" fill="#fff">≈ 11 m</text>
        {points.map(({ label, x, z, color }) => (
          <g key={label} transform={"translate(" + (z + offset[1]) + " " + (x + offset[0]) + ")"}>
            <circle r=".34" stroke={color} fill="none" strokeWidth=".04" />
            <circle r=".19" fill={color} />
          </g>
        ))}
        <g transform={frame ? "translate(0 0)" : "translate(2 0.1)"}>
          <path d="M0 0V3.8l-.12-.2m.12.2.12-.2M0 0H.68" stroke="white" strokeWidth=".05" fill="none" />
          <text x="0" y="4.5" fill="white" textAnchor="middle" fontSize=".52">x</text>
          <text x="1.65" y="-.23" fill="white" textAnchor="middle" fontSize=".5">0,0 → z</text>
        </g>
      </FloorPlan>
      <div className="go2-pair" aria-live="polite">
        {points.map(({ label, x, z, color }) => (
          <div key={label}>
            <span><i style={{ background: color }} />{label}</span>
            <b>({(x + frame * offset[0]).toFixed(2)}, {(z + frame * offset[1]).toFixed(2)}) m</b>
          </div>
        ))}
      </div>
      <figcaption>Switch frames to see the (x, z) coordinates change. Both dots stay put. I estimated the green dot by eye. I still need to measure that position.</figcaption>
    </figure>
  );
}

// Ray/segment intersections on the axis-aligned room outline. Only show
// returns from A, then replay those same returns at B, rotated by 180°.
function wallDistance(origin, direction) {
  let nearest = Infinity;
  room.forEach((a, i) => {
    const b = room[(i + 1) % room.length];
    const axis = a[0] === b[0] ? 0 : 1;
    const other = 1 - axis;
    if (Math.abs(direction[axis]) < 1e-8) return;
    const t = (a[axis] - origin[axis]) / direction[axis];
    const hit = origin[other] + t * direction[other];
    if (t > 0 && hit >= Math.min(a[other], b[other]) && hit <= Math.max(a[other], b[other])) {
      nearest = Math.min(t, nearest);
    }
  });
  return nearest;
}

function CornerDemo() {
  const [travel, setTravel] = useState(0);
  const a = [14.45, 1.15 + travel];
  const b = [15.45 - a[0], 9.07 - a[1]];
  const returns = [];
  for (let i = 0; i < 72; i++) {
    const angle = i * Math.PI / 36;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const distance = wallDistance(a, [dx, dy]);
    if (distance > 3) continue;
    const rival = wallDistance(b, [-dx, -dy]);
    returns.push({ x: dx * distance, y: dy * distance, matches: Math.abs(rival - distance) < 0.01 });
  }
  const missed = returns.filter((point) => !point.matches).length;

  return (
    <figure className="go2-figure">
      <header><strong>Scan alignment in opposite corners</strong><span className="kicker">Illustration · 3 m range</span></header>
      <FloorPlan description="The scan at A is rotated half a turn at B. As A approaches the step in the wall, some returns at B fall in open space.">
        {[a, b].map(([u, v], i) => (
          <g key={i} transform={"translate(" + u + " " + v + ")"}>
            <g transform={i ? "rotate(180)" : undefined}>
              {returns.map(({ x, y, matches }, j) => {
                const mismatch = i === 1 && !matches;
                return (
                  <g key={j}>
                    <line x2={x} y2={y} stroke={mismatch ? coral : "#618aa8"} strokeWidth=".025" />
                    <circle cx={x} cy={y} r={mismatch ? ".095" : ".065"} fill={mismatch ? coral : mint} />
                  </g>
                );
              })}
            </g>
            <circle r=".46" fill={gold} />
            <text y=".19" textAnchor="middle" fontSize=".55" fontWeight="bold" fill="#091724">{i ? "B" : "A"}</text>
          </g>
        ))}
      </FloorPlan>
      <label className="go2-walk">
        <span>Walk the dog <b>{travel.toFixed(1)} m</b></span>
        <input type="range" min="0" max="3" step="0.1" value={travel}
          aria-label="Move the dog from corner A" aria-valuetext={travel.toFixed(1) + " meters"}
          onChange={(e) => setTravel(e.target.valueAsNumber)} />
      </label>
      <div className="go2-verdict" aria-live="polite">
        <strong>{missed ? "Only A fits." : "Both corners fit."}</strong>{" "}
        {missed ? missed + " of " + returns.length + " returns at B land in open space." : "Turn the scan 180° and every point at B still hits a wall."}
      </div>
      <figcaption>Drag the slider until A sees the short wall. The orange points show what rules out B. I generated these rays from the lab outline to illustrate the ambiguity. A real scan also picks up furniture and noise.</figcaption>
    </figure>
  );
}

function PlacementChecks() {
  const checks = [
    ["Agreement", "At least 90% of guesses stay within 0.5 m and 20° of one another for three updates."],
    ["Wall fit", "The refined score reaches 0.40 or higher."],
    ["Firmness", "Shifting the pose by 0.3 m or turning it by 6° costs at least 0.08 in score."],
    ["Rival check", "No pose more than 1.5 m or 30° away scores within 0.15 of the winner."],
  ];
  return (
    <figure className="go2-figure">
      <header><strong>Pose acceptance criteria</strong></header>
      <ol className="go2-checks">
        {checks.map(([name, text]) => <li key={name}><strong>{name}</strong>{text}</li>)}
      </ol>
      <figcaption>All four checks must pass before I hand the pose to a 1,000-particle tracker. Otherwise the dog keeps looking. These are the latest settings, which changed over the course of the tests.</figcaption>
    </figure>
  );
}

function ScorePlot() {
  const scores = [
    { name: "Coarse grid", low: 0.61, high: 0.90, mean: 0.77 },
    { name: "Exact refinement", low: 0.93, high: 0.97, mean: 0.95 },
  ];
  const position = (value) => (value - 0.5) * 200 + "%";
  return (
    <figure className="go2-figure">
      <header><strong>Best wall fit</strong><span className="kicker">12 synthetic scans</span></header>
      <div className="go2-chart">
        {scores.map(({ name, low, high, mean }) => (
          <div key={name}>
            <div className="go2-score"><strong>{name}</strong><span>{low.toFixed(2)}–{high.toFixed(2)} · mean {mean}</span></div>
            <div className="go2-track" aria-hidden="true">
              <span style={{ left: position(low), right: "calc(100% - " + position(high) + ")" }} />
              <i style={{ left: position(mean) }} />
            </div>
          </div>
        ))}
        <div className="go2-axis" aria-hidden="true">{["0.5", "0.6", "0.7", "0.8", "0.9", "1.0"].map(tick => <span key={tick}>{tick}</span>)}</div>
      </div>
      <figcaption>I kept the best score for each scan. The bar shows the range of those 12 scores and the dot marks their mean.</figcaption>
    </figure>
  );
}

// The log gives ranges for some poses. Preserve them without inventing samples.
const runs = [
  {
    name: "A", points: "26 → 80", seed: "0.43",
    readings: [["First", [1.43], [9.51], "154°", "0.49"], ["Later", [1.42], [9.54], "154°", "0.53"]],
    note: "Tripling the point count barely moved the estimate. This was the highest settled fit of the four runs.",
  },
  {
    name: "B", points: "25 → 37", seed: "0.41",
    readings: [["Settled", [1.32], [9.63], "150°", "0.41"]],
    note: "The estimate was close to run A’s, but the connection dropped before I could collect a longer record.",
  },
  {
    name: "C", points: "81–87 → 28", seed: "0.37–0.44 → 0.50",
    readings: [["First", [1.26, 1.33], [9.52, 9.58], "166–168°", "0.44–0.48"], ["Restart", [3.70], [11.56], "58°", "0.49"]],
    note: "After a restart the estimate jumped several meters. The log still showed the old 0.50 threshold.",
  },
  {
    name: "D", points: "20 → 73–92", seed: "0.57 → 0.35–0.36",
    readings: [["First", [2.22], [1.45], "−83°", "0.37"], ["Later", [1.49, 1.55], [9.91, 9.93], "4–5°", "0.42–0.43"]],
    note: "A sparse first ring gave a strong initial score at the other end of the room. The later estimate returned to the cluster.",
  },
];

function readingText(value) {
  return Array.isArray(value) ? value.map(n => n.toFixed(2)).join("–") : value;
}

function EstimateCluster({ selected }) {
  // Zoom in on 70 × 40 cm of the floor plan. C's restart and D's
  // first reading fall outside this window and remain in the table.
  const across = z => 60 + (z - 9.4) * 500;
  const down = x => 35 + (x - 1.2) * 500;
  const labels = [[9.53, 1.49], [9.67, 1.33], [9.48, 1.30], [9.97, 1.53]];
  return (
    <svg className="go2-map go2-cluster" viewBox="0 0 439 276" role="img"
      aria-label="Four runs produced estimates near server x 1.4, z 9.7 meters. A and B are close to C. D settled slightly farther along the room.">
      <g fill="#d1deea" fontSize="13" textAnchor="middle">
        <text x="62" y="23">x (m) ↓</text>
        <text x="384" y="23">z (m) →</text>
        {[9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 10, 10.1].map(z => (
          <g key={z}>
            <line x1={across(z)} y1="35" x2={across(z)} y2="235" stroke="#355066" />
            <text x={across(z)} y="258">{z.toFixed(1)}</text>
          </g>
        ))}
        {[1.2, 1.3, 1.4, 1.5, 1.6].map(x => (
          <g key={x}>
            <line x1="60" y1={down(x)} x2="410" y2={down(x)} stroke="#355066" />
            <text x="32" y={down(x) + 5}>{x}</text>
          </g>
        ))}
      </g>
      {runs.map(({ name, readings }, i) => {
        const color = selected === i ? gold : mint;
        return (
          <g key={name} fill={color}>
            {readings.map(([stage, [x, xMax], [z, zMax]]) => {
              if (x < 1.2 || x > 1.6 || z < 9.4 || z > 10.1) return null;
              if (!xMax) return <circle key={stage} cx={across(z)} cy={down(x)} r="5" />;
              return <rect key={stage} x={across(z)} y={down(x)} width={across(zMax) - across(z)}
                height={down(xMax) - down(x)} stroke={color} strokeWidth="2" fillOpacity=".28" />;
            })}
            <text x={across(labels[i][0])} y={down(labels[i][1])} textAnchor="middle" fontWeight="bold" fontSize="16">{name}</text>
          </g>
        );
      })}
    </svg>
  );
}

function RunExplorer() {
  const [selected, setSelected] = useState(0);
  const run = runs[selected];
  return (
    <figure className="go2-figure">
      <header>
        <strong>Hardware logs</strong>
        <Switch label="Hardware run" options={runs.map(r => "Run " + r.name)} current={selected} onChange={setSelected} />
      </header>
      <EstimateCluster selected={selected} />
      <div className="go2-key">Each square is 10 cm across. Dots mark individual estimates and boxes show reported ranges. Run C’s restart and D’s first estimate fall outside this view.</div>
      <div aria-live="polite" aria-atomic="true">
        <div className="go2-pair">
          <div>Ring points<b>{run.points}</b></div>
          <div>Best score at seeding<b>{run.seed}</b></div>
        </div>
        <table className="go2-log">
          <caption>Run {run.name} · Server coordinates</caption>
          <thead>
            <tr><th scope="col">Reading</th>{run.readings.map(([stage]) => <th key={stage} scope="col">{stage}</th>)}</tr>
          </thead>
          <tbody>
            {["x (m)", "z (m)", "Heading", "Settled fit"].map((label, i) => (
              <tr key={label}><th scope="row">{label}</th>{run.readings.map(row => <td key={row[0]}>{readingText(row[i + 1])}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <div className="go2-verdict"><strong>No placement.</strong> {run.note}</div>
      </div>
      <figcaption>Early December 2026. Each reading is an estimate from the particle cloud. I haven’t measured the robot’s position against the walls yet.</figcaption>
    </figure>
  );
}

function LabMedia({ item, photo = false, children }) {
  return (
    <figure className={children ? "go2-media go2-stream" : "go2-media"} id={photo ? "project-media" : undefined}>
      {photo ? <img loading="lazy" width="800" height="600" src={item.src} alt={item.caption} />
        : <video controls playsInline src={item.src} preload={item.poster ? "none" : "metadata"}
            poster={item.poster} aria-label={item.caption} />}
      <figcaption>{item.caption}{children}</figcaption>
    </figure>
  );
}

export default function Go2Report({ project, media, children }) {
  // Deep links may have been requested before this module finished loading.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <article className="writeup go2-report">
      <div className="go2-heading">
        <div>
          <span className="kicker eyebrow">{project.dates} · Georgia Tech</span>
          <h1>{project.title}</h1>
          <p className="journey-intro">{project.introduction}</p>
          <div className="links">
            <a href="#chapter-4">Try the corner experiment ↓</a>
            <a href={project.links.github} target="_blank" rel="noreferrer">Code ↗</a>
          </div>
        </div>
        <LabMedia item={media[0]} />
      </div>
      <div className="go2-results">
        {project.results.map(({ value, label }) => (
          <div key={value}><strong>{value}</strong>{label}</div>
        ))}
      </div>
      <p className="go2-status">{project.outcome}</p>
      <div className="chips">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      {children({
        transmission: (
          <LabMedia item={media[2]}>
            <ol>
              <li><strong>ROS 2 client</strong>Keep position updates flowing while a scan is being processed.</li>
              <li><strong>LiDAR queue</strong>Pair each scan with the latest pose. Keep only the newest waiting scan.</li>
              <li><strong>Worker thread</strong>Decode and pack the points for the server.</li>
              <li><strong>3D dashboard</strong>Draw the robot and its surroundings on the shared map.</li>
            </ol>
          </LabMedia>
        ),
        frames: <FrameMap />,
        cloud: <LabMedia item={media[1]} photo />,
        corners: <CornerDemo />,
        checks: <PlacementChecks />,
        scores: <ScorePlot />,
        runs: <RunExplorer />,
      })}
    </article>
  );
}
