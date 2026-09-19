/*
  All editable site copy and media paths live here.

  MEDIA PATHS:
  Put files in /public/media and use paths such as "/media/headshot.webp".
  Leave a path as "" to show the built-in placeholder automatically.
*/

export const site = {
  name: "Omkaar Sampigeadi",
  eyebrow: "COMPUTER ENGINEERING · ROBOTICS · SIMULATION",
  tagline: "Computer engineering student building robots, simulations, and tools for learning.",
  locations: "Jersey City, NJ · Atlanta, GA",
  email: "omkaar.sampigeadi@gmail.com",
  linkedin: "https://linkedin.com/in/omkaar.sampigeadi",
  github: "https://github.com/omkaarcodes",
  resume: "", // TODO: replace — RESUME_PDF
  media: {
    headshot: "",
    secondaryPhoto: "",
    heroBackground: "",
    ogImage: "",
    favicon: "",
  },
  about: {
    paragraphs: [
      "Omkaar Sampigeadi is an incoming Computer Engineering student at Georgia Tech in the John H. Martinson Honors Program. His work spans robotics software, simulation, statistical analysis, and web development, with a focus on building systems that can be tested, measured, and improved.",
      "He has worked on competition robots, path-planning research, an AMC math-prep platform, and simulations for gas-source localization. He also develops engineering education programs, from hands-on robotics events to an Arduino curriculum for elementary school students in Kenya."
    ],
    currently: [
      "Georgia Institute of Technology — B.S. Computer Engineering, John H. Martinson Honors Program",
      "AMCraft — math competition preparation platform",
      "Confined-space gas diffusion localization simulations"
    ]
  },
  projects: [
    {
      id: "amcraft",
      title: "AMCraft",
      kicker: "MATH PREP PLATFORM",
      date: "June 2025 – Present",
      summary: "Built an end-to-end AMC preparation platform with timed exams, automated grading, and a structured database of 4,000+ problems; reached 1,000+ users.",
      tech: ["React", "Tailwind CSS", "Firebase", "Supabase", "Python", "Pandas"],
      highlights: [
        "Reached 1,000+ users with timed mock exams and automated grading that simulate real testing conditions.",
        "Built an end-to-end web platform for AMC math competition preparation, structuring a database of 4,000+ competition problems with Supabase and integrating Firebase APIs for user authentication and hosting.",
        "Cleaned and processed the 4,000+ problem dataset with Pandas, then built a Python/regex preprocessing pipeline to normalize LaTeX into KaTeX-compatible formats."
      ],
      links: {
        github: "",
        live: "", // TODO: replace — LIVE_SITE_LINK
        paper: ""
      },
      media: [
        { type: "image", src: "", alt: "AMCraft math preparation platform screenshot", caption: "SCREENSHOT 01: exam interface" },
        { type: "image", src: "", alt: "AMCraft problem database screenshot", caption: "SCREENSHOT 02: problem workflow" },
        { type: "image", src: "", alt: "AMCraft grading or analytics screenshot", caption: "SCREENSHOT 03: grading experience" },
        { type: "video", src: "", alt: "AMCraft product demo", caption: "DEMO VIDEO: product walkthrough" }
      ]
    },
    {
      id: "path-planning",
      title: "Benchmarking Safety-Oriented Path-Planning Algorithms",
      kicker: "RESEARCH · PATH PLANNING",
      date: "Dec 2025 – Apr 2026",
      summary: "Ran 4,081 simulation trials comparing probabilistic-FOAM planners against A* and RRT across 2D environments, finding a statistically significant obstacle-clearance advantage for FOAM algorithms.",
      tech: ["Python", "NumPy", "Matplotlib", "Bash", "PowerShell", "PathBench"],
      highlights: [
        "Found a statistically significant obstacle-clearance advantage for FOAM algorithms (Mann-Whitney U, p < 0.001) with no cost to success rate or runtime, via chi-squared and two-way ANOVA.",
        "Ran 4,081 simulation trials using a randomized-block design across 2D environments.",
        "Implemented 4 Probabilistic FOAM variants (PFM, GBPF, RBPF, HPF), 5 custom urban occupancy-grid maps, and a custom Bash/PowerShell automation pipeline."
      ],
      links: {
        github: "", // TODO: replace — GITHUB_LINK
        live: "",
        paper: "" // TODO: replace — PAPER_OR_POSTER_LINK
      },
      media: [
        { type: "image", src: "", alt: "Path-planning benchmark result plot", caption: "RESULT PLOT 01: comparative performance" },
        { type: "image", src: "", alt: "Path-planning obstacle-clearance result plot", caption: "RESULT PLOT 02: obstacle clearance" },
        { type: "image", src: "", alt: "Path-planning urban map result plot", caption: "RESULT PLOT 03: urban environments" },
        { type: "video", src: "", alt: "Path-planning simulation animation", caption: "SIMULATION: planner trajectories" }
      ]
    },
    {
      id: "gas-localization",
      title: "Confined-Space Gas Diffusion Localization Simulations",
      kicker: "SIMULATION · INFERENCE",
      date: "July 2025 – Present",
      summary: "Built a C++ finite-difference PDE solver for evolving gas concentration fields, coupled to Bayesian source localization and A*-based informative path planning.",
      tech: ["C++", "Finite-Difference PDE", "Bayesian Inference", "A*"],
      highlights: [
        "Built a C++ finite-difference PDE solver modeling time-evolving gas concentration fields in confined spaces.",
        "Coupled the solver with a Bayesian source-localization pipeline.",
        "Added A*-based informative path planning to actively guide sensor sweeps toward the emission source."
      ],
      links: {
        github: "", // TODO: replace — GITHUB_LINK
        live: "",
        paper: ""
      },
      media: [
        { type: "video", src: "", alt: "Gas concentration field simulation over time", caption: "SIMULATION ANIMATION: concentration field over time" },
        { type: "image", src: "", alt: "Gas localization computational pipeline diagram", caption: "DIAGRAM: PDE solver → Bayesian inference → A* path planner" }
      ]
    }
  ],
  experience: [
    {
      role: "Programmer & Strategy Lead",
      organization: "Questionable Engineering — FIRST Robotics Competition Team 9015",
      dates: "2023 – Present",
      location: "Jersey City, NJ",
      bullets: [
        "Test Infrastructure & Systems Integration: Saved 15 hours of combined repair time during competitions by directing 40+ on-field validation cycles across two seasons to diagnose sensor, encoder, and localization failures; integrated autonomous behavior across 5 robot subsystems and coordinated with mechanical subteams to validate hardware constraints within 6-week build timelines.",
        "Software Architecture & CI/CD: Architected and maintained a Java robotics codebase supporting 12–15 autonomous routines across the 2024 and 2025 seasons using WPILib, PathPlanner, and Choreo, with continuous-integration checks gating merges; reviewed 50+ GitHub pull requests and mentored 7 programmers through structured code review and software onboarding.",
        "Quantitative Competition Strategy: Developed quantitative alliance-selection models from 1,000+ match-level performance observations across 50+ teams and 4 events, collected and modeled in Google Sheets.",
        "Engineering Outreach: Delivered 200 hours of hands-on instruction in programming, drivetrain control, and iterative engineering to 2,000+ students via interactive XRP robot-soccer and LEGO maze challenges across 4 Liberty Science Center events."
      ],
      media: [
        { type: "image", src: "", alt: "FRC Team 9015 competition robot", caption: "TEAM PHOTO: competition robot" },
        { type: "image", src: "", alt: "FRC Team 9015 pit work", caption: "TEAM PHOTO: pit work" },
        { type: "image", src: "", alt: "FRC Team 9015 at competition", caption: "TEAM PHOTO: competition" },
        { type: "image", src: "", alt: "FRC Team 9015 outreach", caption: "TEAM PHOTO: outreach" },
        { type: "image", src: "", alt: "FRC Team 9015 robot close-up", caption: "TEAM PHOTO: robot detail" },
        { type: "video", src: "", alt: "FRC robot autonomous routine", caption: "ROBOT VIDEO: autonomous routine" }
      ]
    },
    {
      role: "Arduino Program Developer",
      organization: "Upendo United Foundation Initiative",
      dates: "May – Sep 2025",
      location: "Kenya / Remote",
      bullets: [
        "Planned, developed, and delivered an Arduino curriculum and coordinated prototyping and circuit construction for 150 elementary school participants in Kenya, enabling 24 final project submissions."
      ],
      media: [
        { type: "image", src: "", alt: "Arduino program participants in Kenya", caption: "KENYA PHOTO: classroom" },
        { type: "image", src: "", alt: "Arduino project construction in Kenya", caption: "KENYA PHOTO: prototyping" },
        { type: "image", src: "", alt: "Arduino curriculum activity in Kenya", caption: "KENYA PHOTO: activity" },
        { type: "image", src: "", alt: "Arduino project presentation in Kenya", caption: "KENYA PHOTO: presentations" },
        { type: "image", src: "", alt: "Arduino circuit construction in Kenya", caption: "KENYA PHOTO: circuits" },
        { type: "image", src: "", alt: "Arduino program group in Kenya", caption: "KENYA PHOTO: program" }
      ]
    }
  ],
  outreach: {
    stats: [
      { value: 200, suffix: " hrs", label: "hands-on instruction" },
      { value: 2000, suffix: "+", label: "students reached" },
      { value: 4, suffix: "", label: "Liberty Science Center events" },
      { value: 150, suffix: "", label: "Kenya participants" },
      { value: 24, suffix: "", label: "final Arduino projects" }
    ],
    media: [
      { src: "", alt: "Liberty Science Center robotics outreach", caption: "Liberty Science Center · XRP robot-soccer" },
      { src: "", alt: "Liberty Science Center LEGO maze challenge", caption: "Liberty Science Center · LEGO maze" },
      { src: "", alt: "Robotics outreach instruction", caption: "Outreach · hands-on instruction" },
      { src: "", alt: "Kenya Arduino program", caption: "Kenya · Arduino curriculum" },
      { src: "", alt: "Kenya student prototyping", caption: "Kenya · prototyping" },
      { src: "", alt: "Kenya final project activity", caption: "Kenya · final projects" }
    ]
  },
  skills: [
    { group: "Programming & Tools", items: ["Python", "C++", "Java", "TypeScript", "Bash", "Git", "Linux", "CI/CD (robotics build pipeline)"] },
    { group: "Data Science", items: ["NumPy", "Pandas", "Matplotlib", "Bayesian Inference", "Numerical Simulation with Discrete PDE Methods", "Statistical Hypothesis Testing (ANOVA, Mann-Whitney U)"] },
    { group: "Systems & Test", items: ["Test Infrastructure (on-field validation cycles)", "Database (Supabase/Firebase)", "React"] },
    { group: "Web", items: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Supabase"] }
  ],
  education: {
    school: "Georgia Institute of Technology",
    degree: "B.S. Computer Engineering",
    honors: "John H. Martinson Honors Program",
    expected: "Expected May 2029",
    location: "Atlanta, GA",
    logo: ""
  }
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "outreach", label: "Impact" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];
