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

// Listed newest first (by start date). Put new projects at the top.
export const projects = [
  {
    id: "robot-dog",
    shortTitle: "Robot dog",
    title: "Robot dog Reality API integration",
    dates: "2026",
    blurb: "I streamed position and LiDAR data from a Unitree Go2 into a 3D model of the lab so you can follow the robot as it moves.",
    outcome: "Outcome: the dashboard shows the robot's position and LiDAR data inside a shared model of the lab.",
    bullets: [
      "Bridged the robot dog's ROS data into the Reality API server using rosbridge and WebSockets.",
      "Streamed LiDAR point-cloud data to the dashboard for visualization.",
    ],
    stack: ["Python", "ROS", "rosbridge", "WebSockets", "Protobuf"],
    links: { github: "https://github.com/LilG0053/RealityAPIServer" },
    hardPart: "",
    iteration: "",
    stayed: "",
  },
  {
    id: "gas",
    demoLabel: "Gas localization",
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
  {
    id: "paths",
    demoLabel: "Path planning",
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
    id: "amcraft",
    title: "AMCraft",
    preview: {
      animation: "/media/amcraft.gif",
      still: "/media/amcraft-still.gif",
      alt: "AMCraft dashboard, number theory practice with a hint, mock exam setup, progress charts, error journal and saved problems",
    },
    dates: "Jun 2025 – now",
    blurb: "I built a practice platform for AMC math competitions with timed exams, automatic grading and typeset equations.",
    metrics: [
      { value: "1,000+", label: "Students" },
      { value: "4,000+", label: "Practice problems" },
    ],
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
    page: "robot-dog", // writeup page at /projects/robot-dog
    title: "Robot dog Reality API integration",
    status: "Complete",
    summary: "Bridging a robot dog’s ROS localization and LiDAR data into a Reality API (a local shared-environment representation of the Georgia Tech Extended Reality Lab), visualized through a dashboard.",
    current: "The dog client sends position and LiDAR data to the Reality API server, and the dashboard displays them in a model of the lab.",
    next: "All checklist goals are complete.",
    stack: ["Python", "ROS", "rosbridge", "WebSockets", "Protobuf"],
    repo: "https://github.com/LilG0053/RealityAPIServer",
    actionItems: [
      {
        label: "Confirm the client connects and the dog appears in the dashboard",
        done: true,
      },
      {
        label: "Validate coordinate conversion and the server offset",
        done: true,
      },
      {
        label: "Stream and visualize LiDAR point-cloud data in the dashboard",
        done: true,
      },
      {
        label: "Verify heartbeat timeout behavior and resilience to connection issues",
        done: true,
      },
      {
        label: "Test invalid pose data and document latency, dropped messages, and offsets",
        done: true,
      },
    ],
  },
];

// Each entry gets its own page at /projects/<slug>, linked from "Photos & media".
// Put files in public/media. To add a project, copy one entry and edit it.
// Leave dates as "" to hide it. Move an entry between the two lists to regroup it.
export const writeups = [
  {
    slug: "robot-dog",
    title: "Robot dog mapping and position tracking",
    cover: "/media/LIDAR Map Dog.jpg",
    summary: "LiDAR mapping and position data from a Unitree Go2.",
    dates: "2026",
    writeup: [
      "GTXR Robotics gave me a different way to ask the same question I had asked on an FRC field: how do I make a machine understand where it is? I learned to connect sensor data, position transmission, and physical movement into one chain of evidence. The work was still full of imperfect readings and debugging, but each map made the robot’s invisible understanding a little more visible.",
    ],
    media: [
      { src: "/media/LIDAR Map Dog.jpg", caption: "LiDAR point cloud from the Unitree Go2." },
      { src: "/media/Robot Dog Moving.mp4", caption: "The Unitree Go2 in the lab." },
      { src: "/media/Position Trasmission Logs.mp4", caption: "Position data being transmitted from the dog." },
    ],
  },
  {
    slug: "robot-pcb",
    title: "Robot electronics PCB",
    cover: "/media/pcb-render.png",
    summary: "A board for connectors, switches and status LEDs.",
    dates: "",
    writeup: [
      "Designing these boards has taught me to treat wiring as an interface rather than an afterthought. I organized connectors, switches, and status LEDs so that the system could be understood while it was being built, tested, and repaired. The layout is an exercise in translating a messy physical system into something readable enough for another person to trust.",
    ],
    media: [
      { src: "/media/pcb-render.png", caption: "Board render: labeled connectors, switches and LEDs." },
      { src: "/media/pcb-layout-dark.png", caption: "Layout review of component placement and connections." },
      { src: "/media/pcb-layout-blue.png", caption: "Switch, LED and connector routing." },
    ],
  },
];

// Earlier work, listed under "High school".
export const highSchool = [
  {
    slug: "frc-9015",
    title: "FRC Team 9015",
    cover: "/media/robot-build.jpg",
    summary: "Building, testing and repairing competition robots.",
    dates: "2023 onward",
    writeup: [
      "FRC taught me that a robot is never finished when it first works. In the shop and at competitions, I learned to turn mechanical failures, wiring problems, and missed shots into questions I could test instead of frustrations I could only feel. Every iteration made the machine more reliable, but it also made me more comfortable building in public, failing quickly, and trying again.",
      "My earlier FRC electronics work taught me that reliability often lives in details that never make it into a competition highlight. I learned to trace power and signal paths, work within hardware constraints, and make repairs while the clock was running. The most useful lesson was that good wiring is not just neat; it gives the whole team a better chance of understanding what failed.",
    ],
    media: [
      { src: "/media/99a96a4816ec72b13b98-gallery-v1.mp4", caption: "Our robot for the 2026 season, REBUILT." },
      { src: "/media/robot-build.jpg", caption: "Shooter prototype testing." },
      { src: "/media/lego-outreach.jpg", caption: "Testing mechanisms in the shop." },
      { src: "/media/frc-robot-wiring2.webp", caption: "Drivetrain and electronics layout." },
      { src: "/media/FRC-Robot -wiring1.webp", caption: "Power and control wiring." },
      { src: "/media/robot-assembly.jpg", caption: "Tracing connections up close." },
    ],
  },
  {
    slug: "oscar",
    title: "Oscar the Trashcan",
    cover: "/media/robot-repair.jpg",
    summary: "A motorized lid driven by a linear actuator.",
    dates: "",
    writeup: [
      "Added a linear actuator to Oscar's existing motor system and wired a 24V-to-5V relay interface, so a button press could raise and lower the lid.",
    ],
    media: [
      { src: "/media/robot-repair.jpg", caption: "Linear actuator and relay board." },
      { src: "/media/sensor-hardware.jpg", caption: "Wiring the electronics." },
      { src: "/media/robot-trashcan wiring.webp", caption: "Electronics on the workbench." },
    ],
  },
  {
    slug: "outreach",
    title: "Outreach and teaching",
    cover: "/media/lsc-xrp-outreach.jpg",
    summary: "XRP robot soccer and an Arduino summer program.",
    dates: "",
    writeup: [
      "Organized programming and assembly activities for an XRP robot-soccer exhibit at Liberty Science Center that welcomed more than 200 parents and children.",
      "Teaching Arduino in the summer program changed how I understood the transfer of technical knowledge. A circuit that felt obvious to me could still be an unopened door for a student seeing it for the first time, so I learned to slow down, ask better questions, and let students discover what broke.",
    ],
    media: [
      { src: "/media/lsc-xrp-outreach.jpg", caption: "XRP robot soccer at Liberty Science Center." },
      { src: "/media/robot-wiring.jpg", caption: "Students driving through the LEGO maze." },
      { src: "/media/67fc92f49dc873ac859d-gallery-v1.webp", caption: "Arduino lesson with Upendo United Foundation." },
      { src: "/media/c2ced73e15cb055a1e70-gallery-v1.webp", caption: "Students at the summer program." },
    ],
  },
];
