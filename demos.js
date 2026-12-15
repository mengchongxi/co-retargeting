// Use native speed by default. For an explicitly shortened pair, encodedSpeed
// gives each original duration divided by the corresponding encoded duration.
window.projectDemos = [
  {
    title: 'Stepping over a rail', source: 'Unitree G1', target: '42 modules',
    description: 'The robot shifts its weight to one side and braces both hands on the rail. The left leg crosses first, then the right.',
    reference: 'eba6e545702e/acp_rss_2/acp-b6939d0f603ae05f',
    left: 'assets/motion/01-rail-left.mp4',
    right: 'assets/motion/01-rail-right.mp4',
    poster: 'assets/motion/01-rail.webp'
  },
  {
    title: 'Climbing a 60 cm box', source: 'Unitree Go2', target: '34 modules',
    description: 'Both quadrupeds plant their front feet on the box and lift their hind legs onto the top.',
    reference: '892bfc24e238/codesign-02',
    left: 'assets/motion/02-climb-left.mp4',
    right: 'assets/motion/02-climb-right.mp4',
    poster: 'assets/motion/02-climb.webp'
  },
  {
    title: 'Crawling under low beams', source: 'Unitree G1', target: '32 modules',
    description: 'The G1 crawls beneath the beams. Cube bends all four legs to keep its body low through the same passage.',
    reference: '52161defb5eb/instinct_acp/acp-40ac990e9f4b585c',
    left: 'assets/motion/03-crawl-left.mp4',
    right: 'assets/motion/03-crawl-right.mp4',
    poster: 'assets/motion/03-crawl.webp'
  },
  {
    title: 'Delivering a straw', source: 'PandaOmron', target: '34 modules',
    description: 'The arm takes a straw from a drawer to a cup. In the Cube simulation, the gripper attaches to the handle and straw at preset times.',
    reference: '5902971395a4/robocasa_3wheel/expert13',
    encodedSpeed: {source: 57.7 / 20, cube: 96.167 / 20},
    left: 'assets/motion/04-straw-20s-left.mp4',
    right: 'assets/motion/04-straw-20s-right.mp4',
    poster: 'assets/motion/04-straw.webp'
  },
  {
    title: 'Leaping up three steps', source: 'Unitree Go2', target: '33 modules',
    description: 'Both quadrupeds jump across three gaps, landing on a higher platform each time. Their footfalls differ.',
    reference: '4a860a0e70dd/locomotion_complex_50/expert067',
    left: 'assets/motion/05-steps-left.mp4',
    right: 'assets/motion/05-steps-right.mp4',
    poster: 'assets/motion/05-steps.webp'
  }, // 01–05
  {
    title: 'Crossing uneven rails', source: 'Unitree Go2W', target: '33 modules',
    description: 'Each robot adjusts its legs as the higher rail switches from one side to the other, then back again.',
    reference: 'd2334e957b8e/locomotion_extreme_50/expert119',
    left: 'assets/motion/06-rails-left.mp4',
    right: 'assets/motion/06-rails-right.mp4',
    poster: 'assets/motion/06-rails.webp'
  }, // 06
  {
    title: 'Crossing narrow posts', source: 'Unitree G1', target: '44 modules',
    description: 'Both humanoids step from post to post, shifting their weight onto one foot before lifting the other.',
    reference: 'bed06e12d4ef/instinct_acp/acp-d29af793d92c902c',
    left: 'assets/motion/07-pillars-left.mp4',
    right: 'assets/motion/07-pillars-right.mp4',
    poster: 'assets/motion/07-pillars.webp'
  },
  {
    title: 'Steps and ramps', source: 'TRON1A', target: '25 modules',
    description: 'TRON1A and Cube step up and turn onto a narrow ramp. This excerpt slows the demonstration to show each foot placement.',
    reference: '514febe53948/locomotion_extreme_50/expert102',
    // Take 5% to 30% of both runs and play that interval over 20 seconds.
    encodedSpeed: {source: 43.782 * 0.25 / 20, cube: 315.3 * 0.25 / 20},
    cubeSpeeds: [5, 6, 315.3 / 40],
    left: 'assets/motion/08-ramps-quarter-left.mp4',
    right: 'assets/motion/08-ramps-quarter-right.mp4',
    poster: 'assets/motion/08-ramps-quarter.webp'
  },
  {
    title: 'Cleaning a trumpet', source: 'Galaxea R1 Pro', target: '56 modules',
    description: 'Cube tracks the two-arm cleaning motion in a simplified scene. Objects attach to the grippers at preset times. The simulation does not test independent grasping.',
    reference: 'b19a2eb3394b/bimanual_mobile/expert66',
    encodedSpeed: {source: 102.933333 / 20, cube: 102.933 / 20},
    left: 'assets/motion/09-trumpet-left.mp4',
    right: 'assets/motion/09-trumpet-right.mp4',
    poster: 'assets/motion/09-trumpet.webp'
  },
  {
    title: 'River valley flight', source: 'Flightmare', target: '11 modules',
    description: 'Two quadrotors follow a survey route along the riverbanks. This clip shows the first 20 seconds of the 40-second flight at the original speed.',
    reference: 'bb9dd21ccc27/flight_50/expert006',
    left: 'assets/motion/10-flight-left.mp4',
    right: 'assets/motion/10-flight-right.mp4',
    poster: 'assets/motion/10-flight.webp'
  }, // 07–10
  {
    title: 'Narrow passage', source: 'Unitree Go2W', target: '33 modules',
    description: 'The robots drive along two uneven ridges and through a narrow opening. Cube adjusts the distance between its wheels to fit the route.',
    reference: '341199f22f98/locomotion_extreme_50/expert148',
    left: 'assets/motion/11-ridges-left.mp4',
    right: 'assets/motion/11-ridges-right.mp4',
    poster: 'assets/motion/11-ridges.webp'
  }, // 11
  {
    title: 'Rocky switchback', source: 'Unitree Go2W', target: '41 modules',
    description: 'Both wheeled quadrupeds follow a winding valley through scattered rocks, then turn back along the stony bank.',
    reference: '41b000192e5a/locomotion_extreme_50/expert134',
    left: 'assets/motion/12-rocks-left.mp4',
    right: 'assets/motion/12-rocks-right.mp4',
    poster: 'assets/motion/12-rocks.webp'
  }, // 12
  {
    title: 'One-hand vault', source: 'Unitree G1', target: '80 modules',
    description: 'Cube plants one palm on the low box and lifts its four wheels over the obstacle in sequence.',
    reference: '330b42eb4623/acp_rss_3/acp-08eb7ae21e587243',
    left: 'assets/motion/13-vault-left.mp4',
    right: 'assets/motion/13-vault-right.mp4',
    poster: 'assets/motion/13-vault.webp'
  }, // 13
  {
    title: 'Getting back up', source: 'Unitree G1', target: '52 modules',
    description: 'After leaning back, Cube braces against the ground and pushes up to stand on four legs.',
    reference: 'de566901a94a/acp_rss_3/acp-99198f7688db7992',
    left: 'assets/motion/14-recovery-left.mp4',
    right: 'assets/motion/14-recovery-right.mp4',
    poster: 'assets/motion/14-recovery.webp'
  }, // 14
  {
    title: 'Carrying a box', source: 'Unitree G1', target: '49 modules',
    description: 'Cube grips the box between its palms, takes 14 steps and sets it down before releasing it.',
    reference: '7941f053095b/h1-astra-07-v2',
    left: 'assets/motion/15-box-left.mp4',
    right: 'assets/motion/15-box-right.mp4',
    poster: 'assets/motion/15-box.webp'
  }, // 15
  {
    title: 'Leaving a bridge', source: 'TRON1A', target: '21 modules',
    description: 'The point-foot TRON1A and Cube cross a narrow bridge over a pit, then turn left to step onto the far platform.',
    reference: '70fb73d962ba/locomotion_complex_50/expert084',
    left: 'assets/motion/16-bridge-left.mp4',
    right: 'assets/motion/16-bridge-right.mp4',
    poster: 'assets/motion/16-bridge.webp'
  }, // 16
  {
    title: 'From run to walk', source: 'Unitree G1', target: '48 modules',
    description: 'Cube turns the run into a walk, shifting its weight between feet. The G1 prepares before moving, so the clips start and end together but individual steps differ.',
    reference: '5120d929ae1e/acp_rss_1/acp-069155d659fd2b88',
    // The 12 s demonstration and 21.396 s simulation each play over 20 s.
    encodedSpeed: {source: 12 / 20, cube: 21.396 / 20},
    left: 'assets/motion/17-steps-left.mp4',
    right: 'assets/motion/17-steps-right.mp4',
    poster: 'assets/motion/17-steps.webp'
  }, // 17
  {
    title: 'Clearing a 3 m cliff', source: 'DJI M600 Pro', target: '31 modules',
    description: 'A simplified DJI Matrice 600 Pro and Cube M6 fly through the trees and clear a 3 m cliff. Both flights use closed-loop simulation.',
    reference: 'hex_forest.html#003',
    left: 'assets/motion/18-hex-cliff-left.mp4',
    right: 'assets/motion/18-hex-cliff-right.mp4',
    poster: 'assets/motion/18-hex-cliff.webp'
  }, // 18
  {
    title: 'Doorway and step', source: 'Unitree Go2W', target: '15 modules',
    description: 'Both robots pass through a 53 cm doorway and climb onto a 12 cm platform. Cube stops first and holds its final pose.',
    reference: 'ac1c0547d5a7/h1-astra-02-v1',
    left: 'assets/motion/19-narrow-left.mp4',
    right: 'assets/motion/19-narrow-right.mp4',
    poster: 'assets/motion/19-narrow.webp'
  }, // 19
  {
    title: 'Down twin rails', source: 'Unitree G1', target: '59 modules',
    description: 'Cube rides down two sloping rails on side wheels. Once its feet reach the ground, it keeps moving with alternating steps.',
    reference: '129fc94095d8/acp_rss_3/acp-25f539c8fb834d1f',
    left: 'assets/motion/20-slide-left.mp4',
    right: 'assets/motion/20-slide-right.mp4',
    poster: 'assets/motion/20-slide.webp'
  }, // 20
  {
    title: 'Moving a kettle', source: 'PandaOmron', target: '33 modules',
    description: 'The arm turns a stove knob and carries the kettle to the table. The simulation uses timed gripper attachments and checks where the kettle settles. It does not verify that the burner is off.',
    reference: '4843086e32c7/robocasa_3wheel/expert36',
    // The complete trajectories are encoded to play over 20 seconds.
    encodedSpeed: {source: 65.50 / 20, cube: 134.035 / 20},
    cubeSpeeds: [8, 10, 12],
    left: 'assets/motion/21-kettle-left.mp4',
    right: 'assets/motion/21-kettle-right.mp4',
    poster: 'assets/motion/21-kettle.webp'
  }, // 21
  {
    title: 'Walking with arm swing', source: 'Unitree G1', target: '46 modules',
    description: 'Cube swings its arms as it takes all twelve steps from the demonstration. It finishes by balancing on its right foot for one second.',
    reference: '1f04530b171b/codesign-05',
    left: 'assets/motion/22-walk-left.mp4',
    right: 'assets/motion/22-walk-right.mp4',
    poster: 'assets/motion/22-walk.webp'
  }, // 22
  {
    title: 'Climbing a ladder', source: 'Unitree G1', target: '61 modules',
    description: 'The G1 is still climbing when the demonstration ends. In an extended simulation, Cube climbs from the ground and plants all four claws on a 1.35 m platform.',
    reference: 'c966899e7f31/acp_rss_3/acp-9ca93997ee5016a0',
    cubeReference: 'RSS 3-18 / platform fast',
    encodedSpeed: {source: 3.06 / 20, cube: 42.453 / 20},
    left: 'assets/motion/23-ladder-left.mp4',
    right: 'assets/motion/23-ladder-right.mp4',
    poster: 'assets/motion/23-ladder.webp'
  }, // 23
  {
    title: 'A spring-loaded door', source: 'ANYmal D + DynaArm', shortSource: 'ANYmal D', target: '34 modules',
    description: 'ANYmal D uses a DynaArm to push the door open. Cube presses the handle with a rounded tip, walks through and lets the door swing shut.',
    reference: 'f54d1a401aab/codesign-08',
    left: 'assets/motion/24-door-left.mp4',
    right: 'assets/motion/24-door-right.mp4',
    poster: 'assets/motion/24-door.webp'
  }, // 24
  {
    title: 'Moving a long board', source: 'Willow Garage PR2', shortSource: 'PR2', target: '33 modules',
    description: 'The PR2 and Cube transfer a board between two raised platforms. Cube carries it 1.41 m and releases it once the second platform supports it.',
    reference: 'da6758dc9cbf/bench-03-19f1e66e4dfb',
    left: 'assets/motion/25-plank-left.mp4',
    right: 'assets/motion/25-plank-right.mp4',
    poster: 'assets/motion/25-plank.webp'
  }, // 25
  {
    title: 'Standing long jump', source: 'Unitree G1', target: '44 modules',
    description: 'Both humanoids jump from a standstill across a 1.075 m gap. Cube lands on both feet and regains its balance.',
    reference: 'bed06e12d4ef/acp_rss_2/acp-d8a9d7b709c301d8',
    left: 'assets/motion/26-standing-jump-left.mp4',
    right: 'assets/motion/26-standing-jump-right.mp4',
    poster: 'assets/motion/26-standing-jump.webp'
  }, // 26
  {
    title: 'Weaving past walls', source: 'Unitree Go2W', target: '35 modules',
    description: 'The robots weave around six staggered walls, changing lanes as they cross alternating ramps and ledges.',
    reference: '7a610f8b6f44/locomotion_extreme_50/expert141',
    // Source 0.50–55.30 s and Cube 0.683–88.517 s each play over 20 s.
    encodedSpeed: {source: 54.8 / 20, cube: 87.834 / 20},
    left: 'assets/motion/27-walls-left.mp4',
    right: 'assets/motion/27-walls-right.mp4',
    poster: 'assets/motion/27-walls.webp'
  }, // 27
  {
    title: 'Posts and a low gate', source: 'Upkie', target: '20 modules',
    description: 'Upkie and Cube change lanes twice to weave around posts, then lower their bodies to pass under a gate. Their wheel contact timing differs.',
    reference: '05dfd3a75856/locomotion_complex_50/expert099',
    // Both complete 36.84 s runs are encoded to play over 20 seconds.
    encodedSpeed: {source: 36.84 / 20, cube: 36.84 / 20},
    left: 'assets/motion/28-slalom-left.mp4',
    right: 'assets/motion/28-slalom-right.mp4',
    poster: 'assets/motion/28-slalom.webp'
  }, // 28
  {
    title: 'Filling a bowl', source: 'PandaOmron', target: '33 modules',
    description: 'The arm takes a bowl from a cabinet and places raw meat inside. The simulation uses timed gripper attachments to test how closely Cube follows the motion.',
    reference: '8164e8082668/robocasa_3wheel/expert26',
    left: 'assets/motion/29-bowl-left.mp4',
    right: 'assets/motion/29-bowl-right.mp4',
    poster: 'assets/motion/29-bowl.webp'
  }, // 29
  {
    title: 'Around a wall', source: 'TRON1A', target: '24 modules',
    description: 'Both robots balance on two wheels as they round the end of a long wall and return along the other side.',
    reference: '7ebd68986cec/locomotion_complex_50/expert095',
    left: 'assets/motion/30-wall-left.mp4',
    right: 'assets/motion/30-wall-right.mp4',
    poster: 'assets/motion/30-wall.webp'
  }, // 30
  {
    title: 'Forest flight', source: 'Flightmare', target: '9 modules',
    description: 'Both quadrotors weave through the trees along a 50.9 m route. Cube clears the nearest obstacle by 10.3 cm.',
    reference: '71cd9a1ddd77/flight_50/expert019',
    left: 'assets/motion/31-forest-left.mp4',
    right: 'assets/motion/31-forest-right.mp4',
    poster: 'assets/motion/31-forest.webp'
  }, // 31
  {
    title: 'Through narrow gaps', source: 'TRON1A', target: '25 modules',
    description: 'The bipeds take ramps, turns and steps on a route with seven narrow openings. This clip shows the first 100 seconds of the Cube run.',
    reference: '514febe53948/locomotion_extreme_50/expert118',
    // At 100 s on the Cube clock, the stored reference clock reads 20.644391 s.
    encodedSpeed: {source: 20.644391072734212 / 20, cube: 5},
    left: 'assets/motion/32-gates-left.mp4',
    right: 'assets/motion/32-gates-right.mp4',
    poster: 'assets/motion/32-gates.webp'
  }, // 32
  {
    title: 'Under a low gate', source: 'Unitree Go2W', target: '33 modules',
    description: 'Both wheeled quadrupeds climb onto a platform, roll off the far edge and drive under a low gate.',
    reference: 'd2334e957b8e/locomotion_complex_50/expert053',
    left: 'assets/motion/33-gate-left.mp4',
    right: 'assets/motion/33-gate-right.mp4',
    poster: 'assets/motion/33-gate.webp'
  }, // 33
  {
    title: 'Crossing sideways', source: 'Unitree Go2', target: '37 modules',
    description: 'Both quadrupeds keep facing forward as they cross the gap twice, moving sideways between rails of different heights.',
    reference: '1f543ea7d6a9/locomotion_extreme_50/expert111',
    left: 'assets/motion/34-rails-left.mp4',
    right: 'assets/motion/34-rails-right.mp4',
    poster: 'assets/motion/34-rails.webp'
  }, // 34
  {
    title: 'Squeezing through', source: 'Unitree G1', target: '49 modules',
    description: 'The G1 turns sideways to pass through a narrow gap. Cube uses its narrow body to follow the same route.',
    reference: '0b9c8dc78ed0/instinct_acp/acp-49cc95be29f99e40',
    left: 'assets/motion/35-slot-left.mp4',
    right: 'assets/motion/35-slot-right.mp4',
    poster: 'assets/motion/35-slot.webp'
  }, // 35
  {
    title: 'Serving coffee', source: 'PandaOmron', target: '34 modules',
    description: 'The arm carries a cup of fresh coffee to a breakfast plate. In the simplified kitchen, the cup attaches to the Cube gripper at a preset time. The test measures motion tracking only.',
    reference: 'c99bd95a0aec/robocasa_3wheel/expert01',
    left: 'assets/motion/36-coffee-left.mp4',
    right: 'assets/motion/36-coffee-right.mp4',
    poster: 'assets/motion/36-coffee.webp'
  }, // 36
  {
    title: 'Descending stairs', source: 'Unitree G1', target: '44 modules',
    description: 'The G1 walks down the steps. Cube follows a different route to the lower platform.',
    reference: '9c2a64069c1f/instinct_acp/acp-14edaf8b8930ce06',
    left: 'assets/motion/37-stairs-left.mp4',
    right: 'assets/motion/37-stairs-right.mp4',
    poster: 'assets/motion/37-stairs.webp'
  }, // 37
  {
    title: 'Storing food', source: 'PandaOmron', target: '34 modules',
    description: 'The arm puts away two breakfast items. In the simplified kitchen, timed gripper attachments let Cube follow the motion. The test does not assess autonomous grasping.',
    reference: 'c99bd95a0aec/robocasa_3wheel/expert24',
    // Both full runs are encoded to play over 20 seconds.
    encodedSpeed: {source: 35.15 / 20, cube: 58.583 / 20},
    left: 'assets/motion/38-breakfast-left.mp4',
    right: 'assets/motion/38-breakfast-right.mp4',
    poster: 'assets/motion/38-breakfast.webp'
  }, // 38
  {
    title: 'Turning under a beam', source: 'Unitree G1', target: '35 modules',
    description: 'The G1 turns while lying face down under a beam. Cube stays low on four legs and turns about 100 degrees.',
    reference: '20177b07e467/acp_rss_3/acp-51fc24d89f6dc59d',
    left: 'assets/motion/39-low-turn-left.mp4',
    right: 'assets/motion/39-low-turn-right.mp4',
    poster: 'assets/motion/39-low-turn.webp'
  }, // 39
  {
    title: 'Arch and slalom', source: 'TRON1A', target: '21 modules',
    description: 'TRON1A walks under an arch and climbs two steps on flat feet. In the second run it uses point feet to weave between posts and step onto a platform.',
    reference: '70fb73d962ba/locomotion_complex_50/expert090',
    secondReference: '70fb73d962ba/locomotion_complex_50/expert086',
    cutAt: 9.8,
    left: 'assets/motion/40-tron-left.mp4',
    right: 'assets/motion/40-tron-right.mp4',
    poster: 'assets/motion/40-tron.webp'
  }, // 40
  {
    title: 'Scanning items', source: 'ARX Lift2', target: '57 modules',
    description: 'Cube tracks four checkout cycles with simulated loads at both grippers. The items follow their original paths and sometimes appear apart from the grippers.',
    reference: '972b357b3b5d/bimanual_mobile/expert95',
    // Both clips cover the first 180 seconds at 9×.
    encodedSpeed: {source: 9, cube: 9},
    cubeSpeeds: [10, 12, 15, 18],
    left: 'assets/motion/41-scan-left.mp4',
    right: 'assets/motion/41-scan-right.mp4',
    poster: 'assets/motion/41-scan.webp'
  }, // 41
  {
    title: 'Jumping onto a box', source: 'Unitree G1', target: '46 modules',
    description: 'Both humanoids jump forward onto a 47 cm box and steady themselves on both feet. Cube finishes within a centimetre of its target.',
    reference: 'fc855f3c4be7/instinct_acp/acp-a7027a586e75adb0',
    left: 'assets/motion/42-box-jump-left.mp4',
    right: 'assets/motion/42-box-jump-right.mp4',
    poster: 'assets/motion/42-box-jump.webp'
  }, // 42
  {
    title: 'Placing a tangerine', source: 'PandaOmron', target: '33 modules',
    description: 'Both robots carry a tangerine from the fridge to a tray. The fruit attaches to the Cube gripper at a preset time, so the test measures motion tracking only.',
    reference: '8164e8082668/robocasa_3wheel/expert06',
    left: 'assets/motion/43-tangerine-left.mp4',
    right: 'assets/motion/43-tangerine-right.mp4',
    poster: 'assets/motion/43-tangerine.webp'
  }, // 43
  {
    title: 'Down a 30° ramp', source: 'Unitree Go2W', target: '33 modules',
    description: 'Both robots drive down from a 40 cm platform onto level ground. Each of Cube’s four wheels can steer independently.',
    reference: '9070db653fbf/locomotion_base_50/expert035',
    left: 'assets/motion/44-ramp-left.mp4',
    right: 'assets/motion/44-ramp-right.mp4',
    poster: 'assets/motion/44-ramp.webp'
  }, // 44
  {
    title: 'Stepping up', source: 'Unitree G1', target: '46 modules',
    description: 'The G1 steps onto the platform. Cube reaches the same platform with a different approach. Its motion passes the route and endpoint checks but misses the original tracking target.',
    reference: '46e3c9009d38/instinct_acp/acp-603d1caac6c2b701',
    left: 'assets/motion/45-step-left.mp4',
    right: 'assets/motion/45-step-right.mp4',
    poster: 'assets/motion/45-step.webp'
  }, // 45
  {
    title: 'Crossing a beam', source: 'Unitree G1', target: '44 modules',
    description: 'The G1 spreads its arms for balance. Cube uses a new sequence of steps to cross the same narrow beam.',
    reference: '9c2a64069c1f/instinct_acp/acp-533889fff4315ecd',
    left: 'assets/motion/46-bridge-left.mp4',
    right: 'assets/motion/46-bridge-right.mp4',
    poster: 'assets/motion/46-bridge.webp'
  }, // 46
  {
    title: 'Sorting vegetables', source: 'Galaxea R1 Pro', target: '58 modules',
    description: 'Cube tracks the sorting motion with a simulated load at each gripper. This test does not assess autonomous grasping or sorting success.',
    reference: '8c3b25b3fa79/bimanual_mobile/expert60',
    encodedSpeed: {source: 5, cube: 5},
    left: 'assets/motion/47-vegetables-left.mp4',
    right: 'assets/motion/47-vegetables-right.mp4',
    poster: 'assets/motion/47-vegetables.webp'
  }, // 47
  {
    title: 'From stones to steps', source: 'Unitree G1', target: '46 modules',
    description: 'Both humanoids step from narrow posts onto wider platforms. Cube finishes 1.7 cm from its target.',
    reference: 'b5ee826d46e3/instinct_acp/acp-7b774414a2b3a3f0',
    left: 'assets/motion/48-stones-left.mp4',
    right: 'assets/motion/48-stones-right.mp4',
    poster: 'assets/motion/48-stones.webp'
  }, // 48
  {
    title: 'Under and over', source: 'Unitree G1', target: '42 modules',
    description: 'Cube ducks under the crossbar, brushing a post with its right arm and leg. In the second run it braces both hands on the rail and swings one leg over at a time.',
    reference: 'eba6e545702e/acp_rss_2/acp-55b3ea0722ea331d',
    secondReference: 'eba6e545702e/acp_rss_2/acp-b9769a4873109aa2',
    cutAt: 9.3,
    left: 'assets/motion/49-door-rail-left.mp4',
    right: 'assets/motion/49-door-rail-right.mp4',
    poster: 'assets/motion/49-door-rail.webp'
  }, // 49
  {
    title: 'Jumping into a squat', source: 'Unitree G1', target: '36 modules',
    description: 'The G1 lifts one knee before jumping. Its feet leave the platform 420 ms apart. Cube’s feet leave just 37 ms apart, and it lands in a squat.',
    reference: 'a699f719a3e0/acp_rss_1/acp-ba7e8db2f72c5b04',
    left: 'assets/motion/50-knee-jump-left.mp4',
    right: 'assets/motion/50-knee-jump-right.mp4',
    poster: 'assets/motion/50-knee-jump.webp'
  } // 50
];
