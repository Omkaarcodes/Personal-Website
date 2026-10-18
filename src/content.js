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
    outcome: "Outcome: a reliable practice platform that has helped more than 1,000 students prepare for AMC exams.",
    bullets: [
      "Timed mock exams and automated grading that simulate real testing conditions; reached 1,000+ users.",
      "Structured a database of 4,000+ competition problems in Supabase, with Firebase handling authentication and hosting.",
      "Cleaned the dataset with Pandas, then wrote a Python/regex pipeline that normalizes LaTeX into KaTeX-compatible formats so problems render reliably.",
    ],
    stack: ["React", "Tailwind CSS", "Firebase", "Supabase", "Python", "Pandas"],
    links: { live: "https://amcpreparation-webapp.firebaseapp.com/", github: "https://github.com/Omkaarcodes/AMCPreparation_Web-App" },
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
    outcome: "Outcome: FOAM planners maintained comparable success and runtime while producing safer, higher-clearance routes.",
    bullets: [
      "Found a statistically significant obstacle-clearance advantage for FOAM algorithms (Mann-Whitney U, p < 0.001) with no cost to success rate or runtime, using chi-squared tests and two-way ANOVA.",
      "Ran 4,081 trials in a randomized-block design across 2D environments, using PathBench, an open-source pathfinding simulator.",
      "Implemented 4 Probabilistic FOAM variants (PFM, GBPF, RBPF, HPF), which sample and evaluate candidate paths to favor routes with greater obstacle clearance, across 5 custom urban occupancy-grid maps; automated trial execution with a Bash/PowerShell pipeline.",
    ],
    stack: ["Python", "NumPy", "Matplotlib", "Bash", "PowerShell"],
    links: { paper: "", github: "https://github.com/Omkaarcodes/PathBench-FOAM-Benchmark" },
    hardPart: "",
    iteration: "",
    stayed: "",
  },
  {
    id: "gas",
    demo: "gas", // shows the gas-source demo inside this project
    title: "Confined-space gas diffusion localization",
    dates: "Jul 2026 – now",
    blurb: "A C++ PDE solver, Bayesian source localization, and planned sensor sweeps.",
    outcome: "Outcome: a simulation pipeline that can estimate a hidden gas source and plan sensor measurements toward it.",
    bullets: [
      "Built a C++ finite-difference PDE solver for time-evolving gas concentration fields in confined spaces.",
      "Coupled it with a Bayesian source-localization pipeline and A*-based informative path planning that guides sensor sweeps toward the emission source.",
    ],
    stack: ["C++", "Finite-difference PDEs", "Bayesian inference", "A*"],
    links: { github: "https://github.com/Omkaarcodes/Bayesian-plume-tracking" },
    hardPart: "",
    iteration: "",
    stayed: "",
  },
];

export const liveProjects = [
  {
    id: "digital-design-onboarding-f26",
    title: "RV32I Processor Implementation",
    status: "Integration & verification",
    summary: "Building a small RV32I-style single-core processor that fetches instructions, executes the required instruction set, accesses SRAM, and halts cleanly on ebreak.",
    current: "Connecting the CPU implementation through cpu_top.sv and validating the complete processor with the provided memory controller, SRAM wrappers, and testbench.",
    next: "Run the smoke tests and full RTL tests through Cadence, then debug any integration or timing issues revealed by the processor testbench.",
    stack: ["SystemVerilog", "Verilog", "Cadence"],
    repo: "https://github.com/Omkaarcodes/Verilog-CPU",
    actionItems: [
      { label: "Connect the CPU modules through cpu_top.sv", done: true },
      { label: "Verify SRAM timing, load/store handshakes, and register writeback", done: false },
      { label: "Verify instruction fetch, decode, branches, and program-counter updates", done: false },
      { label: "Confirm ebreak halts cleanly without extra memory operations", done: false },
      { label: "Run smoke tests and inspect Cadence waveforms for integration issues", done: false },
      { label: "Document the final design and verification results", done: false },
    ],
  },
  {
    id: "robot-dog-reality-api",
    title: "Robot dog Reality API integration",
    status: "Lab testing",
    summary: "Bridging a robot dog’s ROS localization and LiDAR data into a Reality API (a local shared-environment representation of the Georgia Tech Extended Reality Lab), visualized through a dashboard.",
    current: "The dog client subscribes to the ROS pose topic through rosbridge, converts the coordinate system, and sends position updates and heartbeats to the Reality API server over WebSockets.",
    next: "Add LiDAR point-cloud streaming and visualization so the dashboard can update its local shared-environment representation alongside the robot’s position.",
    stack: ["Python", "ROS", "rosbridge", "WebSockets", "Protobuf"],
    repo: "https://github.com/LilG0053/RealityAPIServer",
    actionItems: [
      { label: "Confirm the client connects and the dog appears in the dashboard", done: true },
      { label: "Validate coordinate conversion and the server offset", done: false },
      { label: "Stream and visualize LiDAR point-cloud data in the dashboard", done: false },
      { label: "Verify heartbeat timeout behavior and resilience to connection issues", done: false },
      { label: "Test invalid pose data and document latency, dropped messages, and offsets", done: false },
    ],
  },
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