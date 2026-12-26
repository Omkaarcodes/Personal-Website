// Log dates are Git author dates. A file link opens the version in that commit.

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
    stack: ["Python", "ROS", "rosbridge", "WebSockets", "Protobuf"],
    links: { github: "https://github.com/LilG0053/RealityAPIServer" },
    outcome: "The dashboard can follow the Go2 through a 3D model of the lab while showing the LiDAR points it sees.",
    sections: [
      {
        heading: "Keeping the map in step with the robot",
        text: "A pose message gives me a position. A LiDAR scan gives me thousands of points. If I draw an older scan at the newest position, the room can appear to move as the dog walks. I paired each cloud with the position available when it arrived so the two could travel together.",
      },
      {
        heading: "Which frame should go next?",
        text: "My first working visualization refreshed at about five frames per second. I moved the work of decoding and packing scans to a worker thread so pose updates and heartbeats could continue. If several scans arrive while the worker is busy, the client keeps the newest one. That trades a complete recording for a more current view.",
      },
      {
        heading: "Finding the robot in a known room",
        text: "Streaming the robot’s reported position and independently locating it against the walls are separate problems. The later prototype searches for a convincing match against the room outline, then uses the robot’s motion to track that estimate. I still need to validate that revision on the dog.",
      },
    ],
    log: [
      {
        date: "2026-10-22",
        commit: "fd5d66abaec0f4f9b4a07d2afab7a0fd99cd0a75",
        title: "Get the dashboard reading again",
        detail: "Fixed a mismatch between the Protobuf messages the dashboard requested and the server’s responses. Added debugging output to trace the exchange.",
      },
      {
        date: "2026-10-23",
        commit: "888d255c4c0e44994e89b52bae27b3789eef3baf",
        title: "Establish a baseline",
        detail: "Got the point cloud on screen and recorded the roughly 5 Hz refresh rate.",
      },
      {
        date: "2026-10-30",
        commit: "64dfcba0c2c9b902b0a7b7f211a20b286c5bc6f8",
        title: "Keep slow scans out of the queue",
        detail: "Moved scan processing off the event loop and let incoming clouds replace an older waiting cloud.",
      },
      {
        date: "2026-11-22",
        commit: "ce1223fc77d26c0599f5e52cdc0bfb9c7c97b46b",
        title: "Separate the dog’s map",
        detail: "Added a dedicated occupancy grid to track which parts of the room the Go2 observed.",
      },
      {
        date: "2026-11-28",
        commit: "c9b430ae548f69dde2de8877b92cadd824547e95",
        title: "Prototype a second localization pass",
        detail: "Combined a room-wide search with Monte Carlo tracking on the robot-dog branch. Hardware validation remained open.",
      },
    ],
  },
  {
    id: "gas",
    demoLabel: "Gas localization",
    demo: "gas", // shows the gas-source demo inside this project
    title: "Confined-space gas diffusion localization",
    dates: "Jul 2026 – now",
    blurb: "Five simulated sensors feed a Bayesian estimate of a leak’s location. A* plots a route through the house to that estimate.",
    stack: ["C++", "Python", "Finite-difference PDEs", "Bayesian inference", "A*"],
    links: { github: "https://github.com/Omkaarcodes/Bayesian-plume-tracking" },
    outcome: "The prototype turns five noisy sensor streams into a map of likely leak locations and plots a route to its highest peak.",
    sections: [
      {
        heading: "Can a sensor tell which room the leak is in?",
        text: "I put a simulated leak in a kitchen and placed one sensor in each of four rooms and a fifth in the hallway. Two sensors can be close on a floor plan yet respond at very different times if the gas has to travel through a doorway.",
      },
      {
        heading: "Checking the physics first",
        text: "I built a 50 × 50 grid in C++. At each step, an open cell exchanges gas with its neighbors. Walls block that exchange. With a constant source in a sealed house, the total amount of gas should grow at a steady rate. Tracking that total gave me a check on how the solver handled walls.",
      },
      {
        heading: "Where the estimate can go wrong",
        text: "The Python filter scores every open cell against the readings. When one sensor dominates, several locations at the same distance can explain its reading. The filter’s distance model also ignores walls. A* respects the walls on the way to the most likely cell, so a valid route can still lead to the wrong room.",
      },
    ],
    log: [
      {
        date: "2026-08-11",
        commit: "66d78db828def831c791ee98ec70fbd4787793da",
        title: "Start with two rooms",
        detail: "Built a small layout to isolate the effect of a wall and its opening.",
      },
      {
        date: "2026-08-11",
        commit: "8f97e511c0e5d85b3af1b757d550ec165c6343ad",
        title: "Step the diffusion field forward",
        detail: "Implemented the finite-difference update to propagate concentration over time.",
      },
      {
        date: "2026-08-11",
        commit: "371c4860446d7cb4fd40f2522c4057baa7177ed4",
        title: "Make the spread visible",
        detail: "Expanded the layout and added a visualizer to watch the plume move through the house.",
      },
      {
        date: "2026-08-13",
        commit: "fe23c303fe62e88a566d6ca8f9452d844a8b2eb1",
        title: "Connect estimation to routing",
        detail: "Added the Bayesian estimate and an initial A* route to the most likely source cell.",
      },
      {
        date: "2026-08-25",
        commit: "2c3d019880c323d0a41f5173c35f65390ba388ec",
        title: "Account for repeated evidence",
        detail: "The August snapshot uses every fifteenth time step because adjacent readings are correlated. The plots track uncertainty alongside the estimated location.",
      },
    ],
  },
  {
    id: "paths",
    demoLabel: "Path planning",
    demo: "paths", // shows the interactive path-planning demo inside this project
    title: "Benchmarking safety-oriented path planners",
    dates: "Dec 2025 – Apr 2026",
    blurb: "I compared four FOAM variants with nine other planners across 4,081 simulated runs to see how much space they left around obstacles.",
    stack: ["Python", "NumPy", "Matplotlib", "Bash", "PowerShell"],
    links: { paper: "", github: "https://github.com/Omkaarcodes/PathBench-FOAM-Benchmark" },
    outcome: "Across 2,963 successful runs, median obstacle clearance was 1.810 for FOAM and 1.558 for the other planners.",
    sections: [
      {
        heading: "Two routes can both succeed",
        text: "A planner can reach the goal by skimming a wall or by leaving room for a steering error. I wanted to measure that difference. I compared four Probabilistic FOAM variants with nine other planners, including A* and RRT, on urban and non-urban maps in PathBench.",
      },
      {
        heading: "What changes between planners?",
        text: "FOAM represents open space with overlapping circles. I compared a baseline expansion strategy with three ways to choose where to expand next. One favors the goal, one favors wider circles, and one uses a heuristic to guide the search. The five custom urban maps included an open park and a crowded T-intersection.",
      },
      {
        heading: "Reading the results",
        text: "I counted all 4,081 attempts when looking at success. For clearance, I compared the 947 completed FOAM runs with the 2,016 completed runs from the other planners. The difference was statistically significant (Mann–Whitney U, p < 0.001). The study did not detect a significant group difference in success rate or runtime. Clearance is a proxy for safety in simulation. It does not establish how a vehicle would behave on a road.",
      },
    ],
    logNote: "I ran the study from December 2025 through April 2026. The dates below refer to the August release of the simulator, data and analysis.",
    log: [
      {
        date: "2026-08-12",
        commit: "054f1c07aafc8864a6bda11547c1c8efee32b0ea",
        file: "run_all_benchmarks.ps1",
        title: "Publish the benchmark runner",
        detail: "The PowerShell runner works through map and planner pairs, sets a seed, and saves checkpoints so a long batch can be inspected along the way.",
      },
      {
        date: "2026-08-12",
        commit: "054f1c07aafc8864a6bda11547c1c8efee32b0ea",
        file: "data/research_results/raw_runs.csv",
        title: "Publish the trial records",
        detail: "The CSV preserves the map, start and goal, planner, completion flag, runtime and clearance for each trial. Some failed runs still have clearance values, so the completion flag matters.",
      },
      {
        date: "2026-08-12",
        commit: "3ac70e85cb4fc6ddf9e9ad7392ab098eda956f13",
        title: "Document the comparison",
        detail: "Recorded the group definitions, urban layouts and statistical tests in the project README.",
      },
    ],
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
    stack: ["React", "Tailwind CSS", "Firebase", "Supabase", "Python", "Pandas"],
    links: { live: "https://amcpreparation-webapp.firebaseapp.com/", github: "https://github.com/Omkaarcodes/AMCPreparation_Web-App" },
    outcome: "More than 1,000 students have used AMCraft to practice with a bank of over 4,000 problems.",
    sections: [
      {
        heading: "From a timed attempt to a second try",
        text: "I wanted a student who missed a question during a mock exam to be able to find it again, explain the mistake and practice that topic. That meant connecting the exam screen, error journal, bookmarks and analytics around the same problems.",
      },
      {
        heading: "Getting the math onto the page",
        text: "A broken fraction can change the question a student thinks they’re answering. I used Pandas and Python regular expressions to clean the imported LaTeX, then rendered the expressions with KaTeX. Supabase holds the problem bank, and Firebase handles sign-in and hosting.",
      },
      {
        heading: "Keeping comparisons independent",
        text: "Adding a second chart exposed a problem with how the dashboard selected its data. Changing one view could affect the other. I gave the second chart its own data selection so a student can keep a topic overview visible while exploring difficulty or time in the other chart.",
      },
    ],
    log: [
      {
        date: "2025-08-05",
        commit: "77a2637ae23dcfa17ad8f84997d53d63b23eca0e",
        title: "Typeset practice questions",
        detail: "Integrated KaTeX into the problem explorer so students could read formatted math.",
      },
      {
        date: "2025-08-14",
        commit: "9b04ee879689f74d3307eaf61f50b5138835b05c",
        title: "Review missed questions",
        detail: "Added an error journal to the mock exam flow, including categories for mistakes and a custom option.",
      },
      {
        date: "2025-08-31",
        commit: "5da283c90a08446e0c6e0dc914b040fb9c156e0d",
        title: "Save problems for later",
        detail: "Added bookmarking to practice and the problem explorer so students could build a review list.",
      },
      {
        date: "2025-09-01",
        commit: "68a6c2b68e2d5fe93e567fabda15a275bf095ea0",
        title: "Compare problem sources",
        detail: "Added a source breakdown to the analytics page. The two charts still needed to work independently.",
      },
      {
        date: "2025-09-01",
        commit: "e61aaca3338fd1d185bdd3a5779002550315c0e7",
        title: "Separate the chart controls",
        detail: "Changed the second chart to build its series from its own selected view.",
      },
    ],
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
