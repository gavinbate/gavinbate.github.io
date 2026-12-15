// All page content lives here. Edit this file to change text.

export const nav = [
  ['rocketry', '#rocketry'],
  ['robotics', '#robotics'],
  ['design projects', '#design-projects'],
  ['graphic design', '#graphic-design'],
] as const;

export const rockets = [
  {
    name: 'Launch Canada 2025: Hydra',
    figure: '1652 m',
    text: [
      'Launched and recovered near Timmins, ON, on 19 August 2025. HYDRA is described as the first clustered hybrid rocket launched from Canadian soil.',
      'Max speed 173.96 m/s, about Mach 0.5. Peak drag deceleration 21.2 G off the rail. The launch lugs sheared at ignition, but the airframe held. The trajectory corrected after two boosters air-started.',
    ],
  },
  {
    name: "Hell's Kitchen: 25 kN test stand",
    figure: '25 kN',
    text: [
      'Thrust structure for a horizontal hybrid and liquid engine test stand, built for the Ground Support Equipment subteam.',
      'Flat weldments joined with ¼ in steel gussets. It comes apart for storage and transport. A steel girder in the ground anchors it, and two concrete blocks back it up. FEA in SOLIDWORKS checked the design, and a full static fire left no damage.',
    ],
  },
  {
    name: 'Heartbreak',
    figure: 'G80T',
    text: [
      "Gavin's first custom medium-power rocket, on an Aerotech G80T motor. Simulation put it near Mach 0.5.",
      'He designed the nosecone and fins in SOLIDWORKS and 3D printed them. It flew in Southern Washington with the UBCO rocketry team.',
    ],
  },
];

export const design = [
  ['The problem', 'Mining-related water contamination in British Columbia. The team reviewed existing fixes, generated new ones and used data to pick one to prototype.'],
  ['Two finalists', 'A testing kit: easy to use, low cost, lower precision than a lab. A mobile water lab trailer: high precision, high cost.'],
  ['The test', "A phone accelerometer on a bumpy road showed vibration above the safe limit for the trailer's instruments. The kit won."],
  ['The prototype', 'An off-the-shelf kit in a rugged case, with new instructions. Paper records slowed tests down, so Gavin wrote a Python program to guide each test, record results and export a spreadsheet.'],
  ['The team', 'Three people did a project meant for five, in three months. They met often, split the work and kept minutes.'],
] as const;

// Replace with real images: put files in public/gd/ and render <img> tags.
export const graphicsCount = 6;
