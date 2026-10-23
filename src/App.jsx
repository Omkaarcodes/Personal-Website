import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Hero3D from "./components/Hero3D";
import PathLab from "./components/PathLab";
import GasLab, { prefetchGasModel } from "./components/GasLab";
import { site, projects, liveProjects, gallery } from "./content";

function useTheme() {
  // Light by default. The moon/sun button switches, and the choice is remembered.
  const [theme, setTheme] = useState(() => {
    try { const s = localStorage.getItem("omkaar-theme"); if (s === "dark" || s === "light") return s; } catch (e) { /* storage unavailable */ }
    return "light";
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("omkaar-theme", next); } catch (e) { /* ignore */ }
  };
  return [theme, toggle];
}

function Nav({ theme, toggle }) {
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#top" className="brand">Omkaar Sampigeadi</a>
        <span className="nav-mid">Hi There! 👋</span>
        <nav className="nav-links" aria-label="Primary">
          <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <span className="vr" aria-hidden="true" />
          <button className="icon-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Projects({ theme }) {
  const [open, setOpen] = useState(null);
  return (
    <ul className="acc-list">
      {projects.map((p) => {
        const isOpen = open === p.id;
        return (
          <li key={p.id} className={`acc ${isOpen ? "open" : ""}`}>
            <button className="acc-head" aria-expanded={isOpen} aria-controls={`acc-${p.id}`} onClick={() => setOpen(isOpen ? null : p.id)}>
              <span className="acc-date">{p.dates}</span>
              <span className="acc-title">
                <b>{p.title}</b>
                <small>{p.blurb}</small>
                {p.demo && <em className="demo-tag">Live demo inside</em>}
              </span>
              <span className="acc-x" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div className="acc-body" id={`acc-${p.id}`} role="region" aria-label={p.title}>
              <div className="acc-clip">
                <div className="acc-inner">
                  <ul className="bullets">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  {p.outcome && <p className="project-outcome">{p.outcome}</p>}
                  <div className="notes">
                    {p.hardPart && <div><h4>The hard part</h4><p>{p.hardPart}</p></div>}
                    {p.iteration && <div><h4>What I changed</h4><p>{p.iteration}</p></div>}
                    {p.stayed && <div><h4>What stayed with me</h4><p>{p.stayed}</p></div>}
                  </div>
                  <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  <div className="links">
                    {p.links.live && <a href={p.links.live} target="_blank" rel="noreferrer">Live site ↗</a>}
                    {p.links.paper && <a href={p.links.paper} target="_blank" rel="noreferrer">Paper ↗</a>}
                    {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer">Code and More Details ↗</a>}
                  </div>
                </div>
                {isOpen && p.demo && (
                  <div className="acc-demo">
                    <p className="demo-label">Try it: a simplified version that runs in your browser</p>
                    {p.demo === "paths" && <PathLab theme={theme} />}
                    {p.demo === "gas" && <GasLab theme={theme} />}
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Page scroll lock used while the tracker fills the screen. Pads for the scrollbar so the page behind doesn't jump.
function lockScroll() {
  const sbw = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  if (sbw > 0) document.body.style.paddingRight = `${sbw}px`;
}
function unlockScroll() {
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
}

const ZOOM_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function LiveProjectTracker() {
  const [expandedProjects, setExpandedProjects] = useState(() => new Set());
  const [railPosition, setRailPosition] = useState(0); // 0 = everything hidden, 100 = everything revealed
  const [dragging, setDragging] = useState(false);
  const [thumbR, setThumbR] = useState(24); // thumb radius in px, measured
  const [stageW, setStageW] = useState(0); // stage inner width in px, measured
  // "idle" -> "in" (zooming to full screen) -> "full" -> "out" (zooming back) -> "done"
  const [phase, setPhase] = useState("idle");
  const [slotHeight, setSlotHeight] = useState(null);
  const draggingRef = useRef(false); // ref so pointermove never reads a stale value
  const startedRef = useRef(false);
  const fromRectRef = useRef(null);
  const outAnimRef = useRef(null);
  const slotRef = useRef(null);
  const stageRef = useRef(null);
  const listRef = useRef(null);
  const thumbRef = useRef(null);
  const zoomed = phase === "in" || phase === "full" || phase === "out";

  // The rail travels from thumbR to (width - thumbR), so the thumb is never cut off at either end.
  const railBounds = () => {
    const stage = stageRef.current;
    const rect = stage.getBoundingClientRect();
    return {
      start: rect.left + stage.clientLeft + thumbR,
      travel: Math.max(1, stage.clientWidth - 2 * thumbR),
    };
  };

  const positionFromEvent = (event) => {
    const { start, travel } = railBounds();
    return Math.min(100, Math.max(0, ((event.clientX - start) / travel) * 100));
  };

  // Measure the stage and the thumb.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const thumb = thumbRef.current;
    if (!stage || !thumb) return undefined;
    const measure = () => {
      setStageW(stage.clientWidth);
      setThumbR((thumb.offsetWidth || 48) / 2);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(thumb);
    return () => ro.disconnect();
  }, []);

  // Clip the list in pixels, using the same rail geometry as the thumb, so the visible edge
  // and the rail line always match. Everything LEFT of the rail is revealed.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const list = listRef.current;
    if (!stage || !list) return undefined;
    const apply = () => {
      const s = stage.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      const start = s.left + stage.clientLeft + thumbR;
      const travel = Math.max(0, stage.clientWidth - 2 * thumbR);
      const railX = start + (railPosition / 100) * travel;
      list.style.clipPath = `inset(0 ${Math.max(0, l.right - railX)}px 0 0)`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(stage);
    ro.observe(list);
    return () => ro.disconnect();
  }, [railPosition, thumbR]);

  // ---- Zoom intro -------------------------------------------------------
  // Once, when the tracker scrolls into view: it grows to cover the screen. Dragging the
  // rail all the way to the right shrinks it back into the page.
  useEffect(() => {
    const slot = slotRef.current;
    if (!slot || startedRef.current) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      startedRef.current = true;
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || startedRef.current) return;
      startedRef.current = true;
      io.disconnect();
      const rect = stageRef.current.getBoundingClientRect();
      fromRectRef.current = rect;
      setSlotHeight(rect.height); // hold the page layout while the stage leaves the flow
      setPhase("in");
    }, { threshold: 0.6 });
    io.observe(slot);
    return () => io.disconnect();
  }, []);

  // Grow to full screen.
  useLayoutEffect(() => {
    if (phase !== "in") return;
    const stage = stageRef.current;
    const from = fromRectRef.current;
    lockScroll();
    const anim = stage.animate(
      [
        { top: `${from.top}px`, left: `${from.left}px`, width: `${from.width}px`, height: `${from.height}px` },
        { top: "0px", left: "0px", width: `${document.documentElement.clientWidth}px`, height: `${window.innerHeight}px` },
      ],
      { duration: 700, easing: ZOOM_EASE }
    );
    anim.onfinish = () => setPhase("full");
  }, [phase]);

  // Fully revealed -> shrink back into the page.
  useEffect(() => {
    if (phase === "full" && railPosition >= 99.5) setPhase("out");
  }, [phase, railPosition]);

  useLayoutEffect(() => {
    if (phase !== "out") return;
    const stage = stageRef.current;
    const to = slotRef.current.getBoundingClientRect();
    const anim = stage.animate(
      [
        { top: "0px", left: "0px", width: `${document.documentElement.clientWidth}px`, height: `${window.innerHeight}px` },
        { top: `${to.top}px`, left: `${to.left}px`, width: `${to.width}px`, height: `${to.height}px` },
      ],
      { duration: 600, easing: ZOOM_EASE, fill: "forwards" }
    );
    outAnimRef.current = anim;
    anim.onfinish = () => {
      setPhase("done");
      setSlotHeight(null);
      unlockScroll();
    };
  }, [phase]);

  // Drop the held end-state in the same commit that puts the stage back in the page flow (no flicker).
  useLayoutEffect(() => {
    if (phase === "done") outAnimRef.current?.cancel();
  }, [phase]);

  // Escape skips the intro.
  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (event) => { if (event.key === "Escape") setRailPosition(100); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  // Never leave the page scroll-locked.
  useEffect(() => unlockScroll, []);

  // ---- Dragging ---------------------------------------------------------
  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button, a, input")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    setDragging(true);
    setRailPosition(positionFromEvent(event));
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    setRailPosition(positionFromEvent(event));
  };

  const endDrag = (event) => {
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    draggingRef.current = false;
    setDragging(false);
  };

  const toggleProject = (projectId) => {
    setExpandedProjects((current) => {
      const next = new Set(current);
      if (next.has(projectId)) next.delete(projectId);
      else next.add(projectId);
      return next;
    });
  };

  const railLeft = thumbR + Math.max(0, stageW - 2 * thumbR) * (railPosition / 100); // px
  const zoomStyle = zoomed
    ? { position: "fixed", inset: 0, width: "auto", height: "auto", maxWidth: "none", maxHeight: "none", margin: 0, zIndex: 9999, boxSizing: "border-box" }
    : null;

  return (
    <div className="tracker">
      <div className="tracker-meta">
        <span><i aria-hidden="true" />Updated October 2026</span>
        <span>{liveProjects.length} active projects</span>
      </div>
      <div ref={slotRef} style={slotHeight ? { height: slotHeight } : undefined}>
        <div
          ref={stageRef}
          className="tracker-rail-stage"
          style={{
            touchAction: "pan-y",
            userSelect: "none",
            WebkitUserSelect: "none",
            cursor: dragging ? "ew-resize" : undefined,
            ...zoomStyle,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={() => { draggingRef.current = false; setDragging(false); }}
        >
          {(phase === "in" || phase === "full") && (
            <button
              type="button"
              onClick={() => setRailPosition(100)}
              style={{ position: "absolute", top: 16, right: 16, zIndex: 5, font: "inherit", fontSize: "0.8rem", padding: "6px 12px", border: "1px solid currentColor", background: "transparent", color: "inherit", cursor: "pointer" }}
            >
              Skip ↘
            </button>
          )}
          <div className="tracker-reveal-control">
            <div className="tracker-reveal-labels">
              <span>Drag horizontally to reveal projects</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={railPosition}
              style={{ pointerEvents: "none" }}
              aria-label="Move project reveal rail horizontally"
              aria-valuetext={`${Math.round(railPosition)}% of the project area is revealed`}
              onChange={(event) => setRailPosition(Number(event.target.value))}
            />
            <div className="tracker-reveal-track" style={{ left: `${railLeft}px`, pointerEvents: "none" }} aria-hidden="true" />
            <span ref={thumbRef} className="tracker-reveal-thumb" style={{ left: `${railLeft}px`, pointerEvents: "none" }} aria-hidden="true">&lt;&gt;</span>
          </div>
          <div
            className="tracker-list"
            ref={listRef}
            // Keep the cards inside the rail's travel range, so 0% hides everything and 100% reveals everything.
            style={{ paddingLeft: thumbR + 12, paddingRight: thumbR + 12 }}
          >
            {liveProjects.map((project) => {
              const isExpanded = expandedProjects.has(project.id);
              const remainingItems = project.actionItems?.filter((item) => !item.done).length ?? 0;
              return (
                <article className={`tracker-card ${isExpanded ? "is-expanded" : ""}`} key={project.id}>
                  <div className="tracker-card-head">
                    <div>
                      <span className="tracker-status"><i aria-hidden="true" />{project.status}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <button
                      className="tracker-toggle"
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`${project.id}-details`}
                      onClick={() => toggleProject(project.id)}
                    >
                      {isExpanded ? "Minimize" : "Maximize"}
                      <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                    </button>
                  </div>
                  <div className="tracker-preview">
                    <span className="tracker-preview-graphic" aria-hidden="true"><i /><i /><i /></span>
                    <span>{project.stack.slice(0, 2).join(" · ")}</span>
                  </div>
                  <p className="tracker-summary">{project.summary}</p>
                  <div
                    id={`${project.id}-details`}
                    className={`tracker-details-reveal ${isExpanded ? "is-expanded" : ""}`}
                    style={{ maxHeight: isExpanded ? "2000px" : "0px", opacity: isExpanded ? 1 : 0 }}
                  >
                    <dl className="tracker-details">
                      <div><dt>Right now</dt><dd>{project.current}</dd></div>
                      <div><dt>Next up</dt><dd>{project.next}</dd></div>
                    </dl>
                    <div className="chips">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
                    {project.repo && <div className="links"><a href={project.repo} target="_blank" rel="noreferrer">Repository ↗</a></div>}
                    {project.actionItems && (
                      <section className="verification" aria-labelledby={`${project.id}-actions-title`}>
                        <div className="verification-head">
                          <div>
                            <span className="tracker-status"><i aria-hidden="true" />Project checklist</span>
                            <h4 id={`${project.id}-actions-title`}>Remaining action items</h4>
                          </div>
                          <span className="verification-count">{remainingItems} remaining</span>
                        </div>
                        <ul className="action-list">
                          {project.actionItems.map((item) => (
                            <li className={item.done ? "done" : ""} key={item.label}>
                              <span className="action-check" aria-hidden="true">{item.done ? "✓" : ""}</span>
                              <span>{item.label}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const isVideo = (g) => g.type === "video" || /\.(mp4|webm|mov)$/i.test(g.src || "");

function RoboticsAlbum({ items, onClose }) {
  const storyItems = items.filter((g) => g.subsection === "GTXR Robotics");
  const groups = [...new Set(items.filter((g) => g.subsection !== "GTXR Robotics").map((g) => g.subsection || ""))].map((subsection) => ({
    title: subsection || "A Glimpse at my FRC Journey",
    items: items.filter((g) => (g.subsection || "") === subsection && g.subsection !== "GTXR Robotics"),
    description: items.find((g) => (g.subsection || "") === subsection)?.description,
  }));
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <div className="story-modal album-modal" role="dialog" aria-modal="true" aria-labelledby="robotics-album-title" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="story-modal-panel">
        <div className="story-modal-header">
          <div>
            <span className="media-story-step">Robotics</span>
            <h3 id="robotics-album-title">A collection of things that move</h3>
          </div>
          <button className="lb-close story-close" onClick={onClose} aria-label="Close Robotics album">×</button>
        </div>
        <div className="album-content">
          <p className="album-intro">
            A visual archive of building, testing, repairing, and teaching robotics.
            Each project is a small record of how an idea became something physical.
          </p>
          {storyItems.length > 0 && (
            <button className="album-story-card" onClick={() => setStoryOpen((open) => !open)} aria-expanded={storyOpen}>
              <span>
                <small>Featured story</small>
                <b>GTXR Robotics</b>
                <em>From LIDAR mapping to position transmission (in progress)</em>
              </span>
              <span className="album-story-arrow" aria-hidden="true">{storyOpen ? "−" : "+"}</span>
            </button>
          )}
          {storyOpen && (
            <div className="album-inline-story">
              <p className="media-story-lede">{storyItems[0]?.description || "A robotics workflow from environmental mapping to motion validation."}</p>
              {storyItems.map((g, index) => (
                <article className="media-story-item" key={g.src}>
                  <div className="media-story-copy">
                    <span className="media-story-step">0{index + 1}</span>
                    <h5>{g.step || `Step ${index + 1}`}</h5>
                    {g.caption && <p>{g.caption}</p>}
                  </div>
                  <div className="media-story-media">
                    <figure>
                      {isVideo(g) ? (
                        <video src={g.src} controls playsInline preload="metadata" aria-label={g.alt} />
                      ) : (
                        <img src={g.src} alt={g.alt} loading="lazy" />
                      )}
                      {g.caption && <figcaption>{g.caption}</figcaption>}
                    </figure>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="album-archive">
            {groups.map((group) => (
              <section className="album-group" key={group.title}>
                <div className="album-archive-heading">
                  <h4>{group.title}</h4>
                </div>
                {group.description && <p className="album-group-description">{group.description}</p>}
                <div className="album-grid">
                  {group.items.map((g) => (
                    <figure key={g.src}>
                      {isVideo(g) ? (
                        <video src={g.src} controls playsInline preload="metadata" aria-label={g.alt} />
                      ) : (
                        <img src={g.src} alt={g.alt} loading="lazy" />
                      )}
                      {g.caption && <figcaption>{g.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MediaAlbum({ title, description, items, onClose }) {
  const groups = [...new Set(items.map((g) => g.subsection || ""))].map((subsection) => ({
    title: subsection || "Archive",
    items: items.filter((g) => (g.subsection || "") === subsection),
    description: items.find((g) => (g.subsection || "") === subsection)?.description,
  }));

  return (
    <div className="story-modal album-modal" role="dialog" aria-modal="true" aria-labelledby="media-album-title" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="story-modal-panel">
        <div className="story-modal-header">
          <div>
            <span className="media-story-step">{title}</span>
            <h3 id="media-album-title">{title} systems and design</h3>
          </div>
          <button className="lb-close story-close" onClick={onClose} aria-label={`Close ${title} album`}>×</button>
        </div>
        <div className="album-content">
          <p className="album-intro">{description}</p>
          <div className="album-archive">
            {groups.map((group) => (
              <section className="album-group" key={group.title}>
                <div className="album-archive-heading">
                  <span className="media-story-step">{group.title}</span>
                  <h4>{group.title}</h4>
                </div>
                {group.description && <p className="album-group-description">{group.description}</p>}
                <div className="album-grid">
                  {group.items.map((g) => (
                    <figure key={g.src}>
                      {isVideo(g) ? (
                        <video src={g.src} controls playsInline preload="metadata" aria-label={g.alt} />
                      ) : (
                        <img src={g.src} alt={g.alt} loading="lazy" />
                      )}
                      {g.caption && <figcaption>{g.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MediaGallery() {
  const items = gallery.filter((g) => g.src);
  const [album, setAlbum] = useState(null);
  const [previewIndex, setPreviewIndex] = useState(0);
  const sections = ["Robotics", "Electronics"].map((title) => ({
    title,
    items: items.filter((g) => g.tag === title),
  }));
  const previewItems = [
    items.find((g) => g.src.includes("robot-build")),
    items.find((g) => g.src.includes("robot-assembly")),
    items.find((g) => g.src.includes("lsc-xrp")),
    items.find((g) => g.src.includes("pcb-render")),
    items.find((g) => g.src.includes("LIDAR")),
  ].filter(Boolean);

  useEffect(() => {
    if (previewItems.length < 2) return undefined;
    const interval = window.setInterval(() => {
      setPreviewIndex((current) => (current + 1) % previewItems.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [previewItems.length]);

  if (!items.length) {
    return (
      <div className="media-scroll">
        <div className="media-empty">
          <div className="ghost-grid" aria-hidden="true">
            {["Robots", "Research", "Teaching", "Robots", "Research", "Teaching"].map((t, i) => (
              <div key={i} className="ghost"><span>{i === 3 ? "Video" : "Photo"} · {t}</span></div>
            ))}
          </div>
          <p>
            Photos and videos go here. Drop files into <code>public/media/</code> and list them under
            {" "}<code>gallery</code> in <code>src/content.js</code>. This placeholder disappears as soon as you add one.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="media-teaser">
        <div className="media-teaser-copy">
          <p className="kicker">A glimpse</p>
          <h3>See the work in context.</h3>
          <p>
            A few moments from building, repairing, teaching, and testing.
            Explore the albums for the full visual archive.
          </p>
        </div>
        <div className="media-teaser-gallery" aria-label="Selected work photos">
          {previewItems.map((item, index) => (
            <button
              className={`media-teaser-card ${index === previewIndex ? "is-active" : ""}`}
              type="button"
              key={item.src}
              onClick={() => setAlbum({ title: item.tag, items: sections.find((section) => section.title === item.tag)?.items || [] })}
              aria-label={`Explore more ${item.tag.toLowerCase()} media`}
              aria-hidden={index !== previewIndex}
              tabIndex={index === previewIndex ? 0 : -1}
            >
              <img src={item.src} alt="" loading="lazy" />
            </button>
          ))}
          <div className="media-teaser-dots" aria-label="Choose a preview photo">
            {previewItems.map((item, index) => (
              <button
                type="button"
                className={index === previewIndex ? "is-active" : ""}
                key={item.src}
                onClick={() => setPreviewIndex(index)}
                aria-label={`Show preview photo ${index + 1}`}
                aria-pressed={index === previewIndex}
              />
            ))}
          </div>
        </div>
        <button className="media-teaser-link" type="button" onClick={() => setAlbum({ title: "Robotics", items: sections[0].items })}>
          Explore the full archive <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="media-scroll" tabIndex={0} role="region" aria-label="Photo and video gallery, scrollable">
        {sections.map(({ title, items: sectionItems }) => sectionItems.length > 0 && (
          title === "Robotics" ? (
            <div className="media-section media-section-launch" key={title}>
              <button className="media-album-trigger" onClick={() => setAlbum({ title, items: sectionItems })} aria-haspopup="dialog">
                <span>{title}</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          ) : (
            <div className="media-section media-section-launch" key={title}>
              <button className="media-album-trigger" onClick={() => setAlbum({ title, items: sectionItems })} aria-haspopup="dialog">
                <span>{title}</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          )
        ))}
      </div>
      {album && (album.title === "Robotics" ? (
        <RoboticsAlbum items={album.items} onClose={() => setAlbum(null)} />
      ) : (
        <MediaAlbum
          title={album.title}
          items={album.items}
          description="A visual archive of circuit design, sensor hardware, and the electronics that make robotic systems reliable."
          onClose={() => setAlbum(null)}
        />
      ))}
    </>
  );
}

function Work({ theme }) {
  const secRef = useRef(null);
  // Start building the gas model in the background once this section is near the viewport.
  useEffect(() => {
    const el = secRef.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { prefetchGasModel(); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="work" className="section alt" ref={secRef}>
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">The work</p>
          <h2>What I’ve built.</h2>
          <p className="sec-copy">A selection of finished work across robotics, simulation, and web development.</p>
        </header>
        <Projects theme={theme} />
      </div>
    </section>
  );
}

function LiveProjects() {
  return (
    <section id="live-projects" className="section">
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">In motion</p>
          <h2>What I’m building now.</h2>
          <p className="sec-copy">Drag across the rail to move through the projects currently taking shape.</p>
        </header>
        <LiveProjectTracker />
      </div>
    </section>
  );
}

function Media() {
  const mediaCount = gallery.filter((g) => g.src).length;

  return (
    <section id="media" className="section">
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">Photos &amp; media</p>
          <h2>A visual archive of my work.</h2>
          <p className="sec-copy">
            Browse moments from robotics, electronics, research, and teaching.
            
          </p>
        </header>
        <MediaGallery />
      </div>
    </section>
  );
}

const terminalCommands = [
  { command: "resume", description: "get my resume link" },
  { command: "email", description: "get my email link" },
  { command: "github", description: "get my GitHub link" },
  { command: "linkedin", description: "get my LinkedIn link" },
  { command: "clear", description: "clear the terminal" },
];

function ContactTerminal({ open }) {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => setReady(true), 650);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (open && ready) inputRef.current?.focus();
  }, [open, ready]);

  const runCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      return;
    }

    const commandKey = command.includes("github")
      ? "github"
      : command.includes("linkedin")
        ? "linkedin"
        : command.includes("resume")
          ? "resume"
          : command.includes("email") || command.includes("mail")
            ? "email"
            : command;
    const response = (() => {
      switch (commandKey) {
        case "--help":
        case "help":
          return terminalCommands.map(({ command: name, description }) => `  ${name.padEnd(9)} ${description}`);
        case "resume":
          if (!site.resume) return ["  resume    not available yet — email me and I’ll send it over."];
          window.open(site.resume, "_blank", "noopener,noreferrer");
          return [{ text: `  ${site.resume}`, href: site.resume }];
        case "email":
          window.open(`mailto:${site.email}`, "_blank", "noopener,noreferrer");
          return [{ text: `  mailto:${site.email}`, href: `mailto:${site.email}` }];
        case "github":
          window.open(site.github, "_blank", "noopener,noreferrer");
          return [{ text: `  ${site.github}`, href: site.github }];
        case "linkedin":
          window.open(site.linkedin, "_blank", "noopener,noreferrer");
          return [{ text: `  ${site.linkedin}`, href: site.linkedin }];
        default:
          return [`  command not found: ${command}`, "  try --help for a list of commands."];
      }
    })();

    setHistory((current) => [...current, { command, response }]);
    setInput("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runCommand(input);
  };

  return (
    <div className={`contact-terminal ${open ? "is-open" : ""}`} onClick={() => inputRef.current?.focus()}>
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>contact.sh</span>
      </div>
      <div className="terminal-screen" aria-live="polite">
        <div className="terminal-line terminal-muted">Last login: today · omkaar@portfolio</div>
        <div className="terminal-line">Hi! I’m Omkaar’s contact terminal.</div>
        <div className="terminal-line">Ask for a link or type <button type="button" className="terminal-command" onClick={() => { setInput("--help"); inputRef.current?.focus(); }}>--help</button> to see what’s available.</div>
        {ready && history.map(({ command, response }, index) => (
          <div className="terminal-entry" key={`${command}-${index}`}>
            <div className="terminal-line"><span className="terminal-prompt">omkaar@portfolio:~$</span> {command}</div>
            {response.map((line, responseIndex) => (
              <div className="terminal-line terminal-output" key={`${line.text || line}-${responseIndex}`}>
                {typeof line === "string" ? line : <a className="terminal-link" href={line.href} target={line.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{line.text}</a>}
              </div>
            ))}
          </div>
        ))}
        {ready ? (
          <form className="terminal-form" onSubmit={handleSubmit}>
            <label className="terminal-prompt" htmlFor="contact-command">omkaar@portfolio:~$</label>
            <input
              ref={inputRef}
              id="contact-command"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck="false"
              autoFocus
            />
          </form>
        ) : <div className="terminal-line terminal-muted">initializing contact interface...</div>}
      </div>
    </div>
  );
}

function Contact() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <section id="contact" className="contact-wrap">
      <div className={`contact-widget ${terminalOpen ? "is-open" : ""}`}>
        <div className="mobile-contact" aria-label="Contact information">
          <b>Contact Omkaar</b>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          {site.resume && <a href={site.resume} target="_blank" rel="noreferrer">Resume ↗</a>}
        </div>
        {terminalOpen && (
          <div id="contact-terminal" className="contact-popover">
            <div className="contact-popover-head">
              <span>
                <b>About me / contact</b>
                <small>Ask for my links or resume</small>
              </span>
              <button type="button" onClick={() => setTerminalOpen(false)} aria-label="Close contact terminal">×</button>
            </div>
            <ContactTerminal open={terminalOpen} />
          </div>
        )}
        <button
          className="contact-launcher"
          type="button"
          aria-expanded={terminalOpen}
          aria-controls="contact-terminal"
          onClick={() => setTerminalOpen((open) => !open)}
        >
          <span className="contact-launcher-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="presentation">
              <path d="M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4.5 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
              <path d="M7.5 10h9M7.5 13h5" />
            </svg>
          </span>
          <span>
            <b>{terminalOpen ? "Close contact" : "For More Information & Contact"}</b>
            <small>{terminalOpen ? "Return to the page" : "Get my links, resume, and info"}</small>
          </span>
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggle] = useTheme();
  return (
    <div id="top">
      <Nav theme={theme} toggle={toggle} />
      <main>
        <Hero3D theme={theme} resumeUrl={site.resume} />
        <Work theme={theme} />
        <LiveProjects />
        <Media />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}