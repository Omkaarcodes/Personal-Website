/*
  All editable copy lives here. Facts come from your resume.

  Optional fields on each project — hardPart, iteration, stayed — only render
  when you fill them in. They are the most valuable parts of a write-up
  and only you can write them: what was actually hard, what you changed
  after something failed, and what you'd do differently.
*/

export const site = {
  name: "Omkaar Sampigeadi",
  email: "osampigeadi3@gatech.edu",
  linkedin: "https://www.linkedin.com/in/omkaar-sampigeadi",
  github: "https://github.com/omkaarcodes",
  resume: "/media/Omkaar_Resume.pdf",
};

export const projects = [
  {
    id: "amcraft",
    title: "AMCraft",
    dates: "Jun 2025 – now",
    blurb: "A timed-exam platform for AMC math prep, used by 1,000+ people.",
    bullets: [
      "Timed mock exams and automated grading that simulate real testing conditions; reached 1,000+ users.",
      "Structured a database of 4,000+ competition problems in Supabase, with Firebase handling authentication and hosting.",
      "Cleaned the dataset with Pandas, then wrote a Python/regex pipeline that normalizes LaTeX into KaTeX-compatible formats so problems render reliably.",
    ],
    stack: ["React", "Tailwind CSS", "Firebase", "Supabase", "Python", "Pandas"],
    links: { live: "https://amcpreparation-webapp.firebaseapp.com/", github: "" },
    hardPart: "",
    iteration: "",
    stayed: "",
  },
  {
    id: "paths",
    demo: "paths", // shows the interactive path-planning demo inside this project
    title: "Benchmarking safety-oriented path planners",
    dates: "Dec 2025 – Apr 2026",
    blurb: "4,081 simulation trials comparing probabilistic-FOAM planners against A* and RRT.",
    bullets: [
      "Found a statistically significant obstacle-clearance advantage for FOAM algorithms (Mann-Whitney U, p < 0.001) with no cost to success rate or runtime, using chi-squared tests and two-way ANOVA.",
      "Ran 4,081 trials in a randomized-block design across 2D environments, using PathBench, an open-source pathfinding simulator.",
      "Implemented 4 Probabilistic FOAM variants (PFM, GBPF, RBPF, HPF) and 5 custom urban occupancy-grid maps, and automated trial execution with a Bash/PowerShell pipeline.",
    ],
    stack: ["Python", "NumPy", "Matplotlib", "Bash", "PowerShell"],
    links: { paper: "", github: "" },
    hardPart: "",
    iteration: "",
    stayed: "",
  },
  {
    id: "gas",
    demo: "gas", // shows the gas-source demo inside this project
    title: "Confined-space gas diffusion localization",
    dates: "Jul 2025 – now",
    blurb: "A C++ PDE solver, Bayesian source localization, and planned sensor sweeps.",
    bullets: [
      "Built a C++ finite-difference PDE solver for time-evolving gas concentration fields in confined spaces.",
      "Coupled it with a Bayesian source-localization pipeline and A*-based informative path planning that guides sensor sweeps toward the emission source.",
    ],
    stack: ["C++", "Finite-difference PDEs", "Bayesian inference", "A*"],
    links: { github: "" },
    hardPart: "",
    iteration: "",
    stayed: "",
  },
];

export const liveProjects = [
  {
    id: "digital-design-onboarding-f26",
    title: "Digital Design Onboarding F26",
    status: "Integration & verification",
    progress: 80,
    summary: "Building a small RV32I-style single-core processor that fetches instructions, executes the required instruction set, accesses SRAM, and halts cleanly on ebreak.",
    current: "Connecting the CPU implementation through cpu_top.sv and validating the complete processor with the provided memory controller, SRAM wrappers, and testbench.",
    next: "Run the smoke tests and full RTL tests through Cadence, then debug any integration or timing issues revealed by the processor testbench.",
    stack: ["SystemVerilog", "RV32I", "SRAM", "Cadence"],
    repo: "https://github.com/Omkaarcodes/Verilog-CPU",
    actionItems: [
      { label: "Connect the implemented CPU modules through src/verilog/cpu/cpu_top.sv", done: false },
      { label: "Confirm instruction SRAM request and response timing across multiple cycles", done: false },
      { label: "Verify lw and sw address generation and data SRAM handshakes", done: false },
      { label: "Verify register writeback and confirm x0 remains hardwired to zero", done: false },
      { label: "Verify taken and not-taken beq behavior and program-counter updates", done: false },
      { label: "Confirm ebreak enters a stable halt state without extra memory operations", done: false },
      { label: "Run make smoke to validate the testbench and simulator wiring", done: false },
      { label: "Run make regress and resolve failures across all 12 processor tests", done: false },
      { label: "Inspect Cadence waveforms in SimVision for any timing or integration issues", done: false },
      { label: "Save the final regression summary and document the completed design", done: false },
    ],
  },
];

export const experience = [
  {
    role: "Programmer & Co-Strategy Lead", // adjust to your exact title
    org: "Questionable Engineering, FIRST Robotics Competition Team 9015",
    dates: "2023 – 2026", // adjust to your actual dates
    place: "Jersey City, NJ",
    items: [
      ["Test infrastructure", "Saved 15 hours of combined repair time during competitions by directing 40+ on-field validation cycles across two seasons to diagnose sensor, encoder, and localization failures. Integrated autonomous behavior across 5 robot subsystems and worked with mechanical subteams to validate hardware constraints inside 6-week build timelines."],
      ["Software architecture", "Architected and maintained a Java codebase supporting 12–15 autonomous routines across the 2024 and 2025 seasons (WPILib, PathPlanner, Choreo) with CI checks gating merges. Reviewed 50+ pull requests and mentored 7 programmers through code review and onboarding."],
      ["Competition strategy", "Built quantitative alliance-selection models from 1,000+ match-level observations across 50+ teams and 4 events, collected and modeled in Google Sheets."],
      ["Outreach", "Delivered 200 hours of hands-on instruction in programming, drivetrain control, and iterative engineering to 2,000+ students through XRP robot-soccer and LEGO maze challenges at 4 Liberty Science Center events."],
    ],
  },
  {
    role: "Arduino Program Developer",
    org: "Upendo United Foundation Initiative",
    dates: "May – Sep 2025",
    place: "Kenya / Remote",
    items: [
      ["Curriculum", "Planned, developed, and delivered an Arduino curriculum and coordinated prototyping and circuit construction for 150 elementary school participants in Kenya, leading to 24 final project submissions."],
    ],
  },
];

export const stats = [
  ["200", "hours of hands-on instruction"],
  ["2,000+", "students reached"],
  ["150", "students tutored in STEM"],
];

export const skills = [
  ["Languages & tools", "Python, C++, Java, TypeScript, Bash, Git, Linux, CI/CD"],
  ["Data & simulation", "NumPy, Pandas, Matplotlib, Bayesian inference, finite-difference PDE methods, hypothesis testing (ANOVA, Mann-Whitney U-Test)"],
  ["Web Development", "React, Tailwind CSS, Firebase, Supabase"],
];

// Photos and videos for the "Photos & media" tab.
// Put files in public/media and reference them as "/media/name.jpg".
//   tag     - used for the domain filter buttons ("Robotics" or "Electronics")
//   subsection - optional subgroup heading within a domain
//   alt     - short description for screen readers (required for photos)
//   caption - optional line shown under the item
// Videos: use a .mp4 or .webm file; they play in place with controls.
export const gallery = [
  { src: "/media/robot-build.jpg", alt: "Students and mentors working on a LEGO maze activity", tag: "Robotics", description: "FRC taught me that a robot is never finished when it first works. In the shop and at competitions, I learned to turn mechanical failures, wiring problems, and missed shots into questions I could test instead of frustrations I could only feel. Every iteration made the machine more reliable, but it also made me more comfortable building in public, failing quickly, and trying again.", caption: "Shooter prototype testing: a laser-cut wood and spare-parts testbed used to evaluate flywheel rollers and wiring before the final FRC design." },
  { src: "/media/robot-assembly.jpg", alt: "Robot assembly work in progress", tag: "Robotics", caption: "Robot wiring: connecting power and signal paths while integrating a linear actuator into Oscar the Trashcan’s existing motor system." },
  { src: "/media/robot-repair.jpg", alt: "A student repairing electronics on a competition robot", tag: "Robotics", caption: "Robot wiring: connecting power and signal paths while integrating a linear actuator into Oscar the Trashcan’s existing motor system." },
  { src: "/media/robot-wiring.jpg", alt: "Close-up of wiring and electronics inside a robot", tag: "Robotics", caption: "LEGO maze outreach at Liberty Science Center, where students explored robotics through a guided, hands-on engineering challenge."
 },
  { src: "/media/lego-outreach.jpg", alt: "Students and mentors working on a LEGO maze activity", tag: "Robotics", caption: "Robot assembly: building and testing mechanisms before integrating them into a competition-ready system." },
  { src: "/media/lsc-xrp-outreach.jpg", alt: "Students and mentors gathered around an XRP robot-soccer activity", tag: "Robotics", caption: "XRP robot-soccer outreach: organizing the programming and assembly activities for an exhibit that welcomed more than 200 parents and children." },
  { src: "/media/99a96a4816ec72b13b98-gallery-v1.mp4", alt: "FRC robot demonstration", tag: "Robotics", caption: "Our robot for the 2026 FIRST Robotics Competition, REBUILT." },
  { src: "/media/67fc92f49dc873ac859d-gallery-v1.webp", alt: "Arduino lesson and circuit simulation during a summer robotics program", tag: "Robotics", subsection: "Arduino Summer Camp w/ Upendo United Foundation", description: "Teaching Arduino in the summer program changed how I understood the transfer of technical knowledge. A circuit that felt obvious to me could still be an unopened door for a student seeing it for the first time, so I learned to slow down, ask better questions, and let students discover what broke.", caption: "" },
  { src: "/media/c2ced73e15cb055a1e70-gallery-v1.webp", alt: "Students working on computers during an Arduino summer program", tag: "Robotics", subsection: "Arduino Summer Camp w/ Upendo United Foundation", caption: "" },
  { src: "/media/pcb-render.png", alt: "Rendered circuit board layout for robot electronics", tag: "Electronics", subsection: "Current Electronics Work", description: "Designing these boards has taught me to treat wiring as an interface rather than an afterthought. I organized connectors, switches, and status LEDs so that the system could be understood while it was being built, tested, and repaired. The layout is an exercise in translating a messy physical system into something readable enough for another person to trust.", caption: "PCB design: planning labeled connectors, switches, LEDs, and signal paths before assembling the physical electronics." },
  { src: "/media/pcb-layout-dark.png", alt: "Dark-theme PCB layout showing robot electronics connections", tag: "Electronics", subsection: "Current Electronics Work", caption: "PCB layout review: checking the board’s component placement and connections to make the wiring easier to build and debug." },
  { src: "/media/pcb-layout-blue.png", alt: "Blue-theme PCB layout showing robot electronics connections", tag: "Electronics", subsection: "Current Electronics Work", caption: "Circuit planning: documenting switch, LED, and connector routes for a clearer and more reliable electronics build." },
  { src: "/media/sensor-hardware.jpg", alt: "Sensor hardware wired on a workbench", tag: "Electronics", subsection: "FRC Electronics Experiences", description: "My earlier FRC electronics work taught me that reliability often lives in details that never make it into a competition highlight. I learned to trace power and signal paths, work within hardware constraints, and make repairs while the clock was running. The most useful lesson was that good wiring is not just neat; it gives the whole team a better chance of understanding what failed.", caption: "Linear-actuator electronics: wiring a 24V-to-5V relay interface so a button press could raise and lower Oscar the Trashcan’s lid." },
  { src: "/media/FRC-Robot -wiring1.webp", alt: "Wiring inside an FRC competition robot", tag: "Electronics", subsection: "FRC Electronics Experiences", caption: "" },
  { src: "/media/frc-robot-wiring2.webp", alt: "FRC robot wiring and electronics", tag: "Electronics", subsection: "FRC Electronics Experiences", caption: "" },
  { src: "/media/robot-trashcan wiring.webp", alt: "Robot wiring for Oscar the Trashcan", tag: "Electronics", subsection: "FRC Electronics Experiences", caption: "" },
  { src: "/media/LIDAR Map Dog.jpg", alt: "LIDAR map generated from a robot dog", tag: "Robotics", subsection: "GTXR Robotics", description: "GTXR Robotics gave me a different way to ask the same question I had asked on an FRC field: how do I make a machine understand where it is? I learned to connect sensor data, position transmission, and physical movement into one chain of evidence. The work was still full of imperfect readings and debugging, but each map made the robot’s invisible understanding a little more visible.", step: "LIDAR mapping", caption: "Visualization of LIDAR point cloud from data transmitted by the Unitree Go2 Robot Dog (proof of functionality)." },
  { src: "/media/Position Trasmission Logs.mp4", alt: "Position transmission logs from a robot dog", tag: "Robotics", subsection: "GTXR Robotics", step: "Position transmission", caption: "Processing and analyzing position data from the Unitree Go2 Robot Dog to improve navigation and control." },
];