// Log dates are Git author dates. A file link opens the version in that commit.

export const site = {
  name: "Omkaar Sampigeadi",
  email: "osampigeadi3@gatech.edu",
  linkedin: "https://www.linkedin.com/in/omkaar-sampigeadi",
  github: "https://github.com/omkaarcodes",
  resume: "/media/Omkaar_Resume.pdf",
};

// The lead project gets its own section above the scrolling projects.
export const projects = [
  {
    id: "robot-dog",
    featured: true,
    category: "Robot localization",
    title: "Where did the robot dog start?",
    dates: "October–December 2026",
    blurb: "I could see our Unitree Go2 across the lab. On the dashboard it was about 11 meters away from where I thought it stood.",
    challenge: "At Georgia Tech’s Extended Reality Lab, I built a system that matches the dog’s LiDAR scans to a floor plan. When a short scan fits two corners equally well, the system keeps both guesses until the dog walks far enough to tell them apart.",
    nextQuestion: "With a full view in simulation, my system placed the dog within 9 cm on all 156 starts. On hardware, all four runs produced similar estimates, but none passed every check. I’m setting up a Hesai X16 to see if a clearer view of the walls helps.",
    stack: ["ROS 2", "Python", "LiDAR", "Particle filters", "D* Lite"],
    links: { github: "https://github.com/LilG0053/RealityAPIServer" },
    introduction: "The dashboard showed how far our Unitree Go2 walked and when it turned. On one run, it put the dog about 11 meters from where I could see it standing. I wanted to carry it to any corner of the lab, switch it on and have it figure out where it was.",
    outcome: "I can stream the dog’s motion and scans into a live 3D map. I’m still working on global localization, finding its position and heading without a starting hint. My next steps are to measure its position independently and test a Hesai X16 LiDAR.",
    results: [
      { value: "156 / 156", label: "Full-view simulated starts within 9 cm in the first sweep" },
      { value: "5 / 195", label: "Wrong placements on weak or medium simulated scans" },
      { value: "0 / 4", label: "Hardware runs with an accepted starting pose" },
    ],
    revision: "c59271bd50a0a2cfd92538d18b1a5b5e0276cc30",
    sections: [
      {
        heading: "Getting the Go2 on screen",
        paragraphs: [
          "At Georgia Tech’s Extended Reality Lab, I work on the Reality API server team. Our dashboard puts several robots on a shared floor plan. A TurtleBot and a Unitree Go2 can report their motion over WebSockets, but each has its own idea of where the room begins.",
          "In October I adapted a ROS 2 client for the dog and taught the server to read its messages. I sent just the position and orientation first. Together they’re called a pose. Starting small helped me trace a mismatch in the Protobuf messages before I added thousands of LiDAR points to each update.",
          "The first point cloud refreshed about five times a second. If the dog turned between scans, pairing an old scan with a new heading could make the walls swing. I gave poses and scans separate queues, paired each incoming scan with the latest available pose and moved the expensive point processing to a worker thread. A fresh scan could replace a waiting one instead of joining a backlog.",
          "We merged the integration on November 8. I could follow a walk across the screen. I still couldn’t pick the robot up, put it in another corner and trust the dot on the map. Any obstacle the dog saw would land in the wrong place too.",
        ],
        figure: "transmission",
        file: "clients/robot-dog/dog_client.py",
      },
      {
        heading: "The 11-meter mistake",
        paragraphs: [
          "Odometry measures motion from wherever the dog powered on. If it walks two meters forward, that tells me how far it moved. It doesn’t tell me which two meters of the room it crossed. To answer that, I need to place its local origin on the floor plan and work out which way its axes point.",
          "On the bad run, the server reported a long-axis coordinate of 0.98 m. My visual estimate was about 14 m on the dashboard. Those numbers use different origins. The dashboard adds 0.10 m to the server’s x coordinate and 2 m to its z coordinate. Once I converted the estimate back to server coordinates, I got about 12 m.",
          "I’d restricted the search to a 3 m window around a starting hint in the wrong frame. The hint was about 12 m from the dog. The search never even considered my end of the room. A second mistake let the weak result through. I’d effectively disabled the check that asks whether nudging a proposed pose makes its score worse.",
          "I started labeling every printed coordinate with its frame. I also dropped the starting hint. A system that needs to be told the dog is near the door will fail as soon as someone carries it across the room.",
        ],
        figure: "frames",
        file: "map/room.py",
      },
      {
        heading: "What the LiDAR could see",
        paragraphs: [
          "I initially blamed the scan. Our TurtleBot takes a flat slice through the room at one height and matches it against a map built from earlier scans. The Go2 sends a 3D cloud. Roughly 97% of its returns hit the floor. A floor point looks much the same in either corner.",
          "I combined up to eight recent frames, kept points between 0.3 and 10 m away, and took the nearest return in each two-degree slice around the dog. That gave me a top-down ring of potential wall points. At startup I often had just 20 to 30 usable points. Building a reliable map from that would be a tough first assignment for a robot that didn’t yet know where it was.",
          "We already had the room’s wall geometry. I used it as the reference and kept the grid of obstacles the dog observed separate. Otherwise I could end up grading a pose against a map drawn using that very pose.",
          "I widened the height band to include points up to 1.6 m above the dog’s pose. After walking, the dog could collect about 85 points. The fit barely changed. I’d found a way to get more data, but my first explanation no longer held up.",
        ],
        figure: "cloud",
        file: "map/algorithms/pointcloud.py",
      },
      {
        heading: "Two corners, one scan",
        paragraphs: [
          "My first attempt at searching the whole room made a new mistake. With the simulated range limited to three meters, the localizer confidently chose the opposite corner. Rotate a short view by half a turn and two perpendicular walls there look almost identical.",
          "I changed the question from “Which pose wins?” to “Is there another place in the room that explains this scan almost as well?” I kept several answers alive and let the dog’s next few steps supply evidence that the first scan couldn’t.",
        ],
        figure: "corners",
      },
      {
        heading: "When to trust a match",
        paragraphs: [
          "I scored possible positions every 20 cm, trying a new heading every five degrees. At each pose I projected the ring onto a grid of 5 cm cells. Points close to known walls raised the score. I then refined the eight strongest distinct candidates with a branch-and-bound search. It skips regions that can’t beat the best score already found.",
          "I seeded 4,000 particles, each a guess at the dog’s position and heading. I put 60% near the refined candidates and left the rest spread across other plausible poses. As the dog moved, I moved the guesses using odometry and gave more weight to those that explained the next scan.",
          "If the particles bunched up in one corner, that told me they agreed. They could all be wrong together. Before accepting a pose I checked four things.",
        ],
        figure: "checks",
      },
      {
        heading: "The grid missed the best fit",
        paragraphs: [
          "I’d spent a lot of time worrying about how few points the dog could see. Then I tried keeping the scan fixed and changing only the search. I generated 12 synthetic rings at random spots, each with 30 points and 3 cm of noise.",
          "A good alignment can fall between two grid positions. On the same scans, the coarse search understated the best fit by 0.05 to 0.35. For a real scan scoring just under 0.50, even the smallest of those differences could matter. Refining eight candidates took about 0.04 seconds, so I switched to the refined score for the placement decision.",
        ],
        figure: "scores",
      },
      {
        heading: "What passed in simulation",
        paragraphs: [
          "In my first sweep with full rings, all 156 starting poses landed within 9 cm. In a symmetric corner, the revised localizer could wait until the dog walked far enough to see a distinguishing feature.",
          "A broader sweep of 248 runs exposed the limits. Among the 195 runs with weak or medium rings, five committed to a wrong pose. Some particle clouds got stuck. I added a rule that starts over from a newer ring after roughly three seconds of poor fit.",
          "Those sweeps describe earlier versions. After changing the fit threshold and adding exact refinement, I reran the five focused placement tests. They passed, though one occasionally fails because the tracker’s random seed varies. I haven’t repeated either full sweep on that version.",
        ],
      },
      {
        heading: "Four runs in the lab",
        paragraphs: [
          "In the early December logs, I kept seeing the same cluster near server coordinates (1.4, 9.7) m. After the dog moved, every run had an estimate within roughly 40 cm of that spot. The headings varied because restarting the dog reset its odometry axes.",
          "The particles often agreed almost completely. Their best settled fit reached only 0.53. In synthetic trials where the scan matched the room model, a good pose could score above 0.9. A fit score measures how well the points line up with the walls. It isn’t a probability that the answer is correct.",
        ],
        figure: "runs",
      },
      {
        heading: "Which version did I test?",
        paragraphs: [
          "I saw the dog appear to land in the right place for a moment and then jump away. The logs showed stable groups of particles being discarded at fits around 0.43 to 0.44. The old threshold was 0.50. I’d lowered it to 0.40, so why was the server still starting over?",
          "I couldn’t confirm which file ran in C and D. I suspect the old reset rule contributed to the jump, but I haven’t proved it. After losing time to stale settings three times, I added a startup message that prints the loaded file and its key constants.",
          "I also started saving every initial search and placement decision. My offline tool ranks competing poses, identifies which walls a ring touches and compares the coarse and refined searches on the same recording. It can mirror a ring to test for a flipped axis. I haven’t run that check on a real recording yet.",
        ],
      },
      {
        heading: "From a position to a path",
        paragraphs: [
          "Once the dog knows where it is, how does it get to the other side of the room? The pathfinding branch gave me a place to look at that problem in isolation. Its test dashboard draws the room over a 10 cm grid, colors cells by occupancy and refreshes the grid once a second. The Python scratch file explores Dijkstra’s algorithm with eight possible moves from a cell.",
          "Separately, I built a D* Lite planner for the dog. If an obstacle appears, the planner can repair an existing route. Its map combines the room outline, obstacles seen repeatedly by the robot and obstacles marked by hand. I widened the blocked regions to leave clearance, then smoothed the route into a handful of waypoints.",
          "I’d claimed that repairing a route would save a lot of search work halfway through a walk. I measured that case and had to take the claim back. Across full simulated walks, D* Lite expanded about a third as many nodes as rerunning A* at every step. Elapsed time was about the same.",
          "The D* Lite planner passed 39 tests, including comparisons with A* after random map changes. My next step is to bring the grid work and the planner into the Go2’s live server and client. I also need to measure the dog’s actual radius. The 35 cm in the model is an estimate.",
        ],
        file: "pathfinding-tests",
        source: "https://github.com/LilG0053/RealityAPIServer/tree/56a34bf3bca72b07c9c71b05ae31ffec35b02fe0/pathfinding-tests",
      },
      {
        heading: "The measurement I skipped",
        paragraphs: [
          "I can tell you the repeated estimate is about 2.5 m from where I thought the dog was. I can’t call that a 2.5 m localization error. My reference position was an eyeball estimate. I should have measured from the center of the dog to two walls on day one.",
          "That’s my next test. I’ll record the measured position, confirm which version is running and replay the real scan offline. If the fit stays low, I want to overlay the points on the room outline and see whether I’m matching furniture, an outdated wall or a coordinate offset.",
          "I’m setting up a Hesai X16 LiDAR module for the Go2. I want to see whether sampling more points gives me a clearer view of the walls. I haven’t measured an improvement yet, and a cleaner scan won’t fix the wrong floor plan.",
          "This time I want to set a target before changing the code again. Can the system place the dog within 30 cm of a measured position in nine out of ten starts? That would tell me a lot more than another screenshot of a convincing dot.",
        ],
      },
    ],
    logNote: "These links follow the public robot-dog and pathfinding branches through November. The later experiments and hardware results come from my December lab notes.",
    log: [
      {
        date: "2026-10-15",
        commit: "9368baf5e703deb31b0a77362fe2209313fd6700",
        title: "Connect the Go2 client",
        detail: "Started adapting the client to send the dog’s position to the Reality API server.",
      },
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
        date: "2026-11-08",
        commit: "395ec862c097060f291e052258932835556442f3",
        title: "Merge the dog integration",
        detail: "The team merged the robot-dog branch into the shared server. The next round of work focused on scan alignment.",
      },
      {
        date: "2026-11-20",
        commit: "56a34bf3bca72b07c9c71b05ae31ffec35b02fe0",
        title: "Isolate the pathfinding experiments",
        detail: "The pathfinding branch added a room and occupancy viewer with a Python scratch file for testing neighboring cells and movement costs.",
      },
      {
        date: "2026-11-22",
        commit: "ce1223fc77d26c0599f5e52cdc0bfb9c7c97b46b",
        title: "Separate the dog’s map",
        detail: "Added a dedicated occupancy grid to track which parts of the room the Go2 observed.",
      },
      {
        date: "2026-11-24",
        commit: "3205c889250ff5aa3df97ace406cf61a50ff1f62",
        title: "Match the scan to the room",
        detail: "Worked on finding the dog’s position against the known floor plan.",
      },
      {
        date: "2026-11-28",
        commit: "c9b430ae548f69dde2de8877b92cadd824547e95",
        title: "Prototype a second localization pass",
        detail: "Combined a room-wide search with Monte Carlo tracking. This November snapshot predates the hardware runs and refinement experiments in the writeup.",
      },
    ],
  },
  {
    id: "paths",
    category: "Algorithms & autonomy",
    demoLabel: "Path planning",
    demo: "paths", // shows the interactive path-planning demo inside this project
    title: "Benchmarking safety-oriented path planners",
    dates: "Dec 2025 – Apr 2026",
    blurb: "I compared four FOAM variants with nine other planners across 4,081 simulated runs to see how much space they left around obstacles.",
    stack: ["Python", "NumPy", "Matplotlib", "Bash", "PowerShell"],
    links: { paper: "", github: "https://github.com/Omkaarcodes/PathBench-FOAM-Benchmark" },
    outcome: "Across 2,963 successful runs, median obstacle clearance was 1.810 for FOAM and 1.558 for the other planners.",
    introduction: "I wanted to take on a path-planning project. I started with a question I could answer by looking at two routes on the same map. If both planners reach the destination, how do I decide which route I’d rather give a robot? One might cut close to every corner. The other might leave the robot room to drift a little before it hits anything.",
    revision: "3ac70e85cb4fc6ddf9e9ad7392ab098eda956f13",
    sections: [
      {
        heading: "Turning that question into an experiment",
        paragraphs: [
          "I used PathBench so I could put different algorithms on the same maps and collect their routes in one format. A* gave me a familiar grid search. RRT gave me a planner that samples points and grows a tree toward them. I wanted to see what would change if the planner explicitly represented how much open space surrounded each point.",
          "That led me to Probabilistic FOAM. Picture a circle centered on the start. Its radius depends on the distance to the nearest obstacle. Pick a point on that circle, work out how much room is around it and grow another circle. Keep track of which circle each new one came from. When the search reaches the goal, those links give you a route back to the start.",
        ],
        file: "src/algorithms/classic/sample_based/probabilistic_foam_pfm.py",
      },
      {
        heading: "Four ways to choose the next circle",
        paragraphs: [
          "I implemented four variations in PathBench’s sampling-based planner directory. The baseline, PFM, expands one generation of circles at a time. That explores multiple directions, including some that lead away from the destination. The goal-biased version, GBPF, occasionally aims directly toward the goal.",
          "The radius-biased version, RBPF, gives a larger circle a greater chance of being picked for expansion. A wide hallway therefore attracts more of the search. The heuristic version, HPF, keeps a priority queue of candidates so it can account for the cost of the route so far and the distance still to go. A narrow doorway is an interesting test for all four. The widest available space may lead nowhere, and the small opening may be the only way through.",
        ],
        file: "src/algorithms/classic/sample_based/probabilistic_foam_hpf.py",
      },
      {
        heading: "Making the comparison repeatable",
        paragraphs: [
          "I added five urban layouts, including a parking lot, a city park and a T-intersection. I kept the existing non-urban maps in the study. The final data covers 21 maps and 13 planners. I used the map and trial as a way to compare different approaches to the same start and goal.",
          "I automated the batches in PowerShell. The runner passes a seed to PathBench, sets a time limit for each planner and map pair, and periodically backs up the accumulated rows. The file keeps the start, goal, completion flag, runtime and route measurements together. Those fields mattered when I went back to see why a run looked unusual.",
        ],
        file: "run_all_benchmarks.ps1",
      },
      {
        heading: "A failed route can still have a clearance score",
        paragraphs: [
          "Take the first recorded Urban City Grid trial from (11, 16) to (8, 2). A* and the goal-biased FOAM planner both reached the destination with almost the same clearance. Three other FOAM variants in that set stopped short. Each still had a numerical clearance value. Counting those values as completed routes would have changed the comparison.",
          "I kept all 4,081 attempts for the success question. For the route comparison I filtered on reaching the goal. That left 947 FOAM routes and 2,016 routes from the other planners. For each recorded position, PathBench finds the nearest obstacle and averages those distances along the route. A single tight squeeze can get lost in that average.",
        ],
        file: "src/algorithms/basic_testing.py",
      },
      {
        heading: "What I could conclude",
        paragraphs: [
          "The median of those route averages was 1.810 grid units for FOAM and 1.558 for the other planners. The clearance difference was statistically significant in the group comparison (Mann–Whitney U, p < 0.001). The success-rate and runtime tests did not detect a significant group difference. That leaves open the possibility of smaller differences or tradeoffs on a particular map.",
          "The strongest result I can defend is about the space around completed routes in these simulations. For a physical robot I’d also want the tightest point along each route and the width of the robot itself. A path with plenty of space on average can still fail at one doorway.",
        ],
        file: "README.md",
      },
    ],
  },
  {
    id: "gas",
    category: "Simulation & estimation",
    demoLabel: "Gas localization",
    demo: "gas", // shows the gas-source demo inside this project
    title: "Confined-space gas diffusion localization",
    dates: "Jul 2026 – now",
    blurb: "Five simulated sensors feed a Bayesian estimate of a leak’s location. A* plots a route through the house to that estimate.",
    stack: ["C++", "Python", "Finite-difference PDEs", "Bayesian inference", "A*"],
    links: { github: "https://github.com/Omkaarcodes/Bayesian-plume-tracking" },
    outcome: "The prototype turns five noisy sensor streams into a map of likely leak locations and plots a route to its highest peak.",
    introduction: "Imagine a leak in a kitchen and a sensor on the other side of the wall. On a floor plan the two might be a meter apart. To reach the sensor, the gas has to travel out through a doorway, along the hall and back into the next room. I built a simulation to see how much five sensors could tell me about the source when the layout gets in the way.",
    revision: "2c3d019880c323d0a41f5173c35f65390ba388ec",
    sections: [
      {
        heading: "Starting with a wall and a doorway",
        paragraphs: [
          "I started in C++ with a grid and a two-room layout. On August 11 I added the rule that moves concentration between cells. Each open cell looks at the four cells next to it. A difference in concentration drives diffusion. I read every value from the old grid and wrote the next state into a second grid so the order of the updates wouldn’t give the gas a preferred direction.",
          "The interesting case was a cell beside a wall. If I treated the wall as a neighbor with zero concentration, gas would disappear into it. Instead, the wall returns the current cell’s own value. The difference across that boundary is zero. With a constant source in a sealed house, the total amount of gas should rise at a steady rate. That gave me a way to check the solver before trusting the pictures.",
        ],
        file: "diffusion.cpp",
      },
      {
        heading: "Building a house I could measure",
        paragraphs: [
          "I expanded the grid to a four-room house with a central hallway. The simulator uses 50 rows and 50 columns. I put the source in the kitchen, a sensor in the far corner of that room, one sensor in each of the other rooms and one in the hall. I added random noise to the measurements so a tiny signal would be hard to distinguish from background variation.",
          "The visualizer made the delay obvious. I could watch concentration build near the kitchen while distant sensors still showed little more than noise. I kept the full concentration snapshots separate from the sensor readings. That way I could inspect what actually happened without handing the estimator the answer.",
        ],
        file: "visualizer.py",
      },
      {
        heading: "Working backward from five readings",
        paragraphs: [
          "On August 13 I wrote the first Python version of the estimator. I treated every open cell as a possible source. For each candidate I predicted what the sensors should read, gave more weight to locations that better explained the readings, and rescaled all the weights to add up to one. The result was a probability map I could update as the simulation advanced.",
          "Two readings a moment apart contain much of the same information. Counting every one as fresh evidence could make the map look precise too early. I used every fifteenth time step and plotted entropy, a measure of how spread out the possibilities were. A falling curve told me the filter was narrowing its choices. It couldn’t tell me whether the winning cell was correct.",
        ],
        file: "bayesian_belief.py",
      },
      {
        heading: "Sending a route to the best guess",
        paragraphs: [
          "I passed the most likely cell to A*. The planner starts at the front door and moves one grid square at a time through open space. I plotted the estimated destination and the true source with different markers. That makes two kinds of failure easy to separate. A route can navigate every doorway correctly and still end in the wrong room.",
          "The difference comes back to the kitchen wall. The planner knows where the openings are. The filter’s prediction uses straight-line distance. If only one sensor has a strong signal, several points along an arc can explain it almost equally well.",
        ],
        file: "path-planning.py",
        sourceRevision: "fe23c303fe62e88a566d6ca8f9452d844a8b2eb1",
      },
      {
        heading: "What the calibration changed",
        paragraphs: [
          "In the August 25 revision I fitted the signal strength and decay distance to the logged readings. I let the predicted signal grow with time because the source keeps adding gas to the house. The fit also gives a second estimate of the source position to compare with the peak of the probability map.",
          "The calibration work left an integration issue. The routing script still calls the earlier filter functions after a rename. The August 13 prototype shows the original handoff. Before comparing the calibrated version against it, I’d reconnect those functions and replay the same sensor log. That would isolate the effect of calibration from changes in the simulated noise.",
        ],
        file: "bayesian_belief.py",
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
    id: "amcraft",
    category: "Software & education",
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
    introduction: "I wanted to build the practice tool I would have liked while preparing for the AMC. After the clock stopped, I wanted to find a missed question again, figure out why I missed it and practice the same idea later. I built AMCraft around that sequence, starting with a single question a visitor could try on the landing page.",
    revision: "45c45a14633727e6c05f5ee6d382ddbc2775a51a",
    sections: [
      {
        heading: "Getting the first question on screen",
        paragraphs: [
          "In July 2025 I set up React, TypeScript and Vite. My first interactive demo lived on the landing page, before I had a student dashboard. I could work on the sequence of choosing an answer, asking for a hint and reading the explanation without requiring anyone to create an account.",
          "Even getting that page to render took a few attempts. On July 11 I tried changing the React entry point while working through the Vite and Tailwind setup. I got the page running locally that day and tested a Firebase Hosting deployment the next day. Then I reorganized the components so the login forms, menus and practice screens could share the same controls.",
        ],
        file: "client/src/components/ui/InteractiveDemo.tsx",
      },
      {
        heading: "Giving a student somewhere to return",
        paragraphs: [
          "I added sign-in and sign-up pages, connected Firebase Authentication and worked through email verification, resending the verification message and password recovery. Once students could return to the same account, the dashboard needed to remember what they had actually done.",
          "The routes in App.tsx show how the app grew. The public demo stays open to visitors. The dashboard, mock exams, saved problems, error journal and analytics sit behind a sign-in check. They share the same progress and problem history, so a question answered on one page can appear in a chart on another.",
        ],
        file: "App.tsx",
      },
      {
        heading: "Turning a dataset into practice questions",
        paragraphs: [
          "The data work lives in a separate repository. I wrote a Python tool that reads problem sections and solutions from the Art of Problem Solving wiki. In the dataset notebook I removed duplicate problem IDs and filtered out NuminaMath entries that lacked an answer or solution. I also excluded proofs from that automatically graded set. A text comparison can’t judge a proof.",
          "Combining sources meant giving their columns consistent names and keeping track of where each problem came from. Then I had to get the notation right. A fraction with the wrong grouping can turn into a different question. I cleaned the LaTeX with Python and added KaTeX to the problem explorer in August so I could display the math in the browser.",
        ],
        file: "AMC_Dataset.ipynb",
        source: "https://github.com/Omkaarcodes/AMCraft_DataFiltration/blob/3313fa99148a9feea0138c6ac6cc544ba0963e51/AMC_Dataset.ipynb",
      },
      {
        heading: "What happens when the clock stops",
        paragraphs: [
          "I built the exam setup around the contests. Picking AMC 10 or AMC 12 sets 25 questions and 75 minutes. Choosing AIME switches to 15 questions and 180 minutes. During the exam, answers are tied to problem IDs so the submission code can match each response with its question.",
          "On submission the app normalizes the student’s answer and the stored answer, compares them and records each attempt. One detail matters when reading the analytics. This version divides the elapsed exam time by the number of questions. That gives an average pace for the exam. It can’t tell a student which particular problem took ten minutes.",
        ],
        file: "client/src/pages/Dashboard/Practice.tsx",
      },
      {
        heading: "Building the review loop",
        paragraphs: [
          "In mid-August I added the error journal to the mock exam flow. A student could record whether they misunderstood a concept, ran out of time or had another reason for missing a question. Later that month I added bookmarks. The distinction matters because a student might solve a question correctly and still want to revisit a clever solution.",
          "I moved XP and problem tracking into shared React contexts. The problem manager handles loading and saving statistics, while the XP code keeps track of changes waiting to be saved. That gave the dashboard, exam page and analytics a common record to work from.",
        ],
        file: "client/src/components/ProblemManager.ts",
      },
      {
        heading: "Two charts, two different questions",
        paragraphs: [
          "By September I could group attempts by source as well as by topic. I ran into a problem when two charts on the analytics page were tied together. A student looking at the topic overview should be able to change the second chart to a difficulty breakdown without losing the first view.",
          "I separated the second chart’s selection and the code that builds its data. Now a student can compare those views, filter the saved library to a subject like geometry and open a problem again. That last step is the reason I wanted the analytics in the first place.",
        ],
        file: "client/src/pages/ProblemAnalyticsPage.tsx",
      },
    ],
    log: [
      {
        date: "2025-07-11",
        commit: "6535d9a84c2308b6b98b234cebf202e2fa1c4fad",
        title: "Render the landing page locally",
        detail: "Got the page running in Vite after working through the Tailwind setup.",
      },
      {
        date: "2025-07-12",
        commit: "7d2d043b5a59d8a4b4573bc516ae05d768c189c1",
        title: "Test a hosted build",
        detail: "Verified the landing page on Firebase Hosting.",
      },
      {
        date: "2025-07-14",
        commit: "ddbcafc9d3406109e990e194ba0196e49af062cf",
        title: "Verify student accounts",
        detail: "Connected email verification to the Firebase sign-up flow.",
      },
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
        date: "2025-08-17",
        commit: "540d159d4798080ab4f49ed9f8bf9e05e1c75e9c",
        title: "Share XP across pages",
        detail: "Moved XP tracking into a React context that different screens could read.",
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


export const processor = {
  title: "Building a RISC‑V processor",
  summary: "My first Go2 dashboard refreshed about five times a second. In a separate project, I’m exploring timing one clock cycle at a time. I’m building a single-core processor in SystemVerilog that supports a subset of RV32I instructions.",
  current: "A memory read takes several cycles. I’m checking that the CPU waits for the data before using it.",
  repo: "https://github.com/Omkaarcodes/Verilog-CPU",
  actionItems: [
    { label: "Connect the CPU modules through cpu_top.sv", done: true },
    { label: "Verify SRAM timing, load/store handshakes, and register writeback", done: false },
    { label: "Verify instruction fetch, decode, branches, and program-counter updates", done: false },
    { label: "Confirm ebreak halts cleanly without extra memory operations", done: false },
    { label: "Run smoke tests and inspect Cadence waveforms for integration issues", done: false },
    { label: "Document the final design and verification results", done: false },
  ],
};

// Match a featured project’s id to add media to its page.
export const writeups = [
  {
    slug: "robot-dog",
    title: "Robot dog localization",
    cover: "/media/go2-lab.webp",
    summary: "Matching the Go2’s LiDAR scans to the lab floor plan.",
    dates: "2026",
    media: [
      { src: "/media/Robot Dog Moving.mp4", poster: "/media/go2-lab.webp", caption: "The Unitree Go2 in the lab." },
      { src: "/media/LIDAR Map Dog.jpg", caption: "The Go2’s point cloud beside its camera view. The wide blue patch is the floor. I needed the much thinner vertical edges for localization." },
      { src: "/media/Position Trasmission Logs.mp4", caption: "Position updates from the Go2 before I matched them to the lab floor plan." },
    ],
  },
  {
    slug: "robot-pcb",
    category: "Electronics design",
    cardTitle: "Ground box PCB",
    title: "PCB and Electronics Projects",
    cover: "/media/pcb-render.png",
    summary: "A teammate and I designed the board that lets Georgia Tech Experimental Rocketry’s ground crew monitor six subsystems.",
    dates: "",
    writeup: [
      "Georgia Tech Experimental Rocketry (GTXR) is a student team within Georgia Tech’s Ramblin’ Rocket Club. Our goal is to be the first collegiate team to launch a two-stage rocket to the Kármán line, the boundary of space 100 km above Earth.",
      "My part of that mission is on the ground. A teammate and I designed the ground box PCB so mission control could monitor and shunt six rocket subsystems independently. Each has its own switch and status lights.",
    ],
    milestones: [
      {
        title: "Replacing the original perfboard",
        detail: "Our club needed to replace a ground box system that had been designed in just a few days on a piece of perfboard. A teammate and I took on the redesign together, moving the circuit onto a custom PCB.",
      },
      {
        title: "First review · Component selection",
        detail: "Our first design review caught two problems with the P-channel MOSFETs we’d picked for the switches. They were out of stock, and even if we could source them, their current ratings fell short of what the ground box needed.",
      },
      {
        title: "Second review · Board layout",
        detail: "For the second review, we looked closely at the paths the traces took across the board. The feedback focused on sharp bends and spots where we’d routed power traces too close together.",
      },
      {
        title: "Fabrication",
        detail: "After both reviews, we had the custom board fabricated.",
      },
    ],
    media: [
      {
        src: "/media/pcb-render.png",
        caption: "The board render shows the printed labels for each switch and its red and green status LEDs.",
        fullSize: true,
      },
      {
        src: "/media/pcb-layout-blue.png",
        caption: "With the copper fill hidden, red and blue traces show the routing on the two board layers.",
        fullSize: true,
      },
      {
        src: "/media/pcb-layout-dark.png",
        caption: "The blue copper fill reveals the clearances around the pads and four mounting holes.",
        fullSize: true,
      },
    ],
  },
  {
    slug: "frc-9015",
    category: "Robotics & controls",
    title: "FRC Team 9015",
    cover: "/media/robot-build.jpg",
    summary: "From wiring a wooden shooter prototype to programming autonomous routines and mentoring teammates.",
    dates: "2023–2026",
    writeup: [
      "The year I started high school, my school cut its robotics program. I found a way back into robotics in Jersey City with Questionable Engineering, Team 9015 in the FIRST Robotics Competition. I joined in the fall of 2023.",
      "One of my first builds was the wooden shooter in the gallery below. For the 2024 game, CRESCENDO, we had to launch orange foam rings. I helped fit the flywheel rollers into a frame we’d laser-cut from wood, wired the testbed and worked on the code that spun the rollers. We could try a shot while the rest of the robot was still on the drawing board.",
      "In 2025, I started working on what the whole robot would do before the drivers took over. By the end of our second week, we had a full-size prototype. I ran autonomous routines on it and tested how quickly the funnel and shooter could handle pieces of white PVC pipe, the game pieces we called coral.",
      "By my last season, I was splitting my time between programming and match strategy. I reviewed code and mentored seven programmers. I also helped recruit students across Hudson County. In three months, five new programmers and seven new mechanical teammates joined us. I knew how easily I could have missed out on all of this if I’d only looked for a team at my own school.",
    ],
    media: [
      { src: "/media/99a96a4816ec72b13b98-gallery-v1.mp4", caption: "Our robot for the 2026 season, REBUILT." },
      { src: "/media/robot-build.jpg", caption: "Our wooden CRESCENDO shooter prototype with a foam ring between the rollers." },
      { src: "/media/lego-outreach.jpg", caption: "Our 2025 prototype carrying a piece of coral on the practice field." },
      { src: "/media/frc-robot-wiring2.webp", caption: "Drivetrain and electronics layout." },
      { src: "/media/FRC-Robot -wiring1.webp", caption: "Power and control wiring." },
      { src: "/media/robot-assembly.jpg", caption: "Tracing connections up close." },
    ],
  },
  {
    slug: "oscar",
    category: "Electromechanical systems",
    title: "Oscar the Trashcan",
    cover: "/media/robot-repair.jpg",
    summary: "I wired a relay and linear actuator into Oscar’s motor system so a button press could lift the lid.",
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
    summary: "My high school cut its robotics program the year I arrived. I found a team in Jersey City, and I wanted other kids to get that chance earlier. I helped start workshops at the public library and taught Arduino at a summer camp. At Liberty Science Center, I put kids in the driver’s seat for a game of soccer with the same type of XRP robot I started with.",
    title: "Outreach and teaching",
    cover: "/media/lsc-xrp-outreach.jpg",
    dates: "",
    writeup: [
      "Elementary school kids would wander into our makerspace and ask about the “battle bots” we were building. I’d almost missed out on robotics when my school cut its program, and here were kids who wanted to get started years earlier than I had.",
      "I helped start a workshop series at the Jersey City Public Library where 300 students built catapults, lit up their names with Arduino circuits and programmed robots to draw with dry-erase markers. One student’s catapult fell apart three times. I asked, “What do you think broke first?” He spent the next 25 minutes inspecting it and reinforcing it with rubber bands until it launched.",
      "When I began planning Arduino lessons for Upendo United Foundation’s summer camp, I went back to RetroBit Arcade, a game console I’d built with a partner. I wired the joysticks and LCD and wrote the code. We’d spent so much time on what went inside the case that we had to go back and make it longer just to fit the wiring.",
      "One piece of that project made a good starting point for a lesson. How does a physical movement become a number in a program? In the online class pictured below, the input was a knob. I shared a Tinkercad circuit alongside the line of Arduino code that read the knob’s position. It’s the same idea behind reading a joystick.",
      "At Liberty Science Center, I organized a two-day robot soccer exhibit and led the programming and assembly of the XRP robots. More than 200 parents and children joined us.",
    ],
    media: [
      { src: "/media/lsc-xrp-outreach.jpg", caption: "XRP robot soccer at Liberty Science Center." },
      { src: "/media/robot-wiring.jpg", caption: "Students driving through the LEGO maze." },
      { src: "/media/67fc92f49dc873ac859d-gallery-v1.webp", caption: "Reading a potentiometer with an Arduino Uno in Tinkercad." },
      { src: "/media/c2ced73e15cb055a1e70-gallery-v1.webp", caption: "Joining the Upendo United Foundation summer classroom by video call." },
    ],
  },
];
