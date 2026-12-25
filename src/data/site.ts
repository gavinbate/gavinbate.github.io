// All page content lives here. Edit this file to change text.

export const rockets: { id: string; name: string; text: string[]; img?: { src: string; w: number; h: number; alt: string } }[] = [
  {
    id: 'hydra',
    name: 'Clustered hybrid rocket "Hydra Mini"',
    img: { src: 'media/rocketry/hydra-1.jpg', w: 84, h: 142, alt: 'Hydra Mini on the launch tower' },
    text: [
      'Hydra Mini is the first student-built clustered hybrid rocket. At ignition, we successfully lit our central Contrail M1491 hybrid engine alongside a J642 booster, with two additional boosters air-starting moments later. This sequence led to the shearing of the launch lugs and subjected the rocket to an incredible 21.2 Gs of peak drag deceleration off the rail.',
      'I designed the avionics bay, performed a significant amount of sanding on the airframe, and assembled our launch mount from scrap about 10 minutes prior to leaving the pad.',
    ],
  },
  {
    id: 'hells-kitchen',
    name: 'Engine test stand "Hell\'s Kitchen"',
    text: [
      'For my work on the Ground Support Equipment (GSE) subteam, I designed the thrust structure for our new horizontal hybrid/liquid rocket engine test stand.',
      'The stand is designed to be disassembled for easier storage and transportation, with flat weldments held together with ¼ inch steel gussets. The stand is securely bolted to a steel girder structure embedded in the ground, which is designed to absorb and distribute the full thrust load directly into the ground. The stand is also positioned directly against two concrete blocks, which can also serve as backups in absorbing the horizontal thrust force.',
      'I conducted Finite Element Analysis using SOLIDWORKS to verify the structural integrity of the stand under load, and it performed exceptionally well during our recent full static fire, showing no signs of damage or deformation following the test.',
    ],
  },
  {
    id: 'heartbreak',
    name: 'Educational rocket "Heartbreak"',
    img: { src: 'media/rocketry/heartbreak-1.jpg', w: 140, h: 106, alt: 'Heartbreak, a pink and black rocket, on a workbench' },
    text: [
      'My first custom medium-power rocket. It flew an Aerotech G80T motor, and reached about Mach 0.7. The nosecone and fin assemblies were designed in Solidworks and 3D printed. I flew this rocket at an event in Southern Washington with the UBCO rocketry team.',
    ],
  },
  {
    id: 'mainsail',
    name: 'Liquid rocket engine "Mainsail"',
    text: ['The Mainsail engine is our first liquid propulsion project, using nitrous oxide and isopropyl alcohol as propellants. Ablative combustion chamber cooling was chosen for simplicity and reliability, utilizing a phenolic liner and nozzle. I’m working on the plumbing for the engine, including the propellant feed, fill, and safety systems.'],
  },
];
// The rocketry node text.
export const rocketOverview = 'I currently hold the role Vice President Operations of the Aerospace Engineering Design Team at UBCO. I lead marketing, events, merchandise, and outreach. I’m also a member of the fluid systems subteam, working on the propellant fill and feed system for our liquid rocket engine.';

// Graphic design works. Replace with real images: put files in public/gd/ and add an img path.
export const graphics = ['gd-1', 'gd-2', 'gd-3', 'gd-4', 'gd-5', 'gd-6'];

// ---- Map layout ----
// Positions follow Gavin's sketch. Units: 1 unit = 1% of the header art's width, so the whole map scales with the centre.
// x, y: top-left corner; w, h: size. kind: 'img' (image place), 'text' (text box), 'fig' (big figure), 'clip' (engine video).
// m: a phone position (up to 700px wide), where the desktop place would not fit the screen.
export type M = { x: number; y: number; w?: number; h?: number };
export type Bx = { x: number; y: number; w: number; h: number; kind: 'img' | 'text' | 'fig' | 'clip'; src?: string; alt?: string; m?: M };

// Space systems: its one project, LSS_LAB.
export const spaceProject = 'LSS_LAB';
// Space systems: four images around one text box. The line enters under the text box.
export const spaceBoxes: Bx[] = [
  { x: 420, y: 158, w: 166, h: 110, m: { x: 593, y: 151, w: 110, h: 72 }, kind: 'img', src: 'media/space/lss-1.jpg', alt: 'LSS_LAB simulation plots: adsorbed CO2 and H2O mass, pressure and temperature' },
  { x: 593, y: 196, w: 96, h: 72, m: { x: 593, y: 229, w: 56, h: 42 }, kind: 'img', src: 'media/space/lss-2.jpg', alt: 'LSS_LAB system diagram' },
  { x: 533, y: 276, w: 53, h: 33, m: { x: 655, y: 229, w: 48, h: 20 }, kind: 'img' },
  { x: 455, y: 276, w: 71, h: 35, m: { x: 655, y: 252, w: 48, h: 19 }, kind: 'img' },
  { x: 593, y: 276, w: 95, h: 55, kind: 'text' },
];

// Rocketry: one group per project, two images above one text box. Groups hang off one trunk that runs west.
export const rocketGroups: { id: string; x: number; y: number }[] = [
  { id: 'heartbreak', x: -20, y: 330 },
  { id: 'hells-kitchen', x: -70, y: 610 },
  { id: 'hydra', x: 190, y: 700 },
  { id: 'mainsail', x: 120, y: 190 },
]
// The rocketry node: the centre line ends here and the project lines leave it.
export const rocketNode = { x: 320, y: 500, w: 110, h: 70 };

// About: one text box with a small image to its right.
export const aboutBoxes: Bx[] = [{ x: 560, y: 608, w: 108, h: 55, m: { x: 560, y: 608, w: 72 }, kind: 'text' }, { x: 677, y: 608, w: 40, h: 40, m: { x: 640, y: 608 }, kind: 'img' }];

// Robotics: a column of rows, each an image with a short text box. Add or remove rows here.
export const roboticsAt = { x: 856, y: 690 };
// Gavin's isometric gear drawings: a row across the top of the area, and a cluster at the side.
export const roboticsArt = [
  { src: 'media/robotics/gears.png', x: 872, y: 645, w: 75, h: 34 },
  { src: 'media/robotics/gears2.png', x: 1060, y: 726, w: 31, h: 29 },
];
export const roboticsRows: { title: string; img?: string; text?: string[] }[] = [
  { title: 'FRC Robot "Stampede Breakfast"', img: 'media/robotics/stampede-1.jpg' },
  { title: 'FTC Robot "Limiting Factor"', img: 'media/robotics/limiting-1.jpg' },
  { title: 'FPV Hexapedal Robot', img: 'media/robotics/hexapod-1.jpg' },
  { title: 'FTC Robot "Guesswork"', img: 'media/robotics/guesswork-1.jpg' },
  { title: 'Quadrupedal Robot', img: 'media/robotics/quadruped-1.jpg' },
  { title: 'CouchBot', img: 'media/robotics/couchbot-1.jpg' },
];

// Graphic design: the pink node, and groups of one text box and four images. Add or remove groups here.
// from: the node edge the group's line leaves ('top', 'right' or 'bottom'). enter: the box index the line enters,
// on its left side. Box positions are relative to the group's x, y.
export const gdNode = { x: 863, y: 226, w: 93, h: 56, m: { x: 880, y: 226, w: 62 } };
// Gavin's isometric drawing of a pot of design tools, to the left of the node.
export const gdArt = [{ src: 'media/designtools.png', x: 818, y: 237, w: 30, h: 36 }];
export const gdGroups: { id: string; title: string; label: string; note?: string; x: number; y: number; from: 'top' | 'right' | 'bottom'; enter: number; boxes: Bx[] }[] = [
  { id: 'gd-1', title: 'UBCO Aerospace website', label: 'aerospace website', note: 'I was tasked with updating our team’s website and bringing it up to date with current projects.', x: 945, y: 22, from: 'top', enter: 0, boxes: [
    { x: 0, y: 0, w: 92, h: 62, kind: 'img' }, { x: 0, y: 68, w: 53, h: 36, kind: 'text' },
    { x: 59, y: 68, w: 53, h: 36, kind: 'img' }, { x: 19, y: 112, w: 53, h: 36, kind: 'img' }, { x: 81, y: 109, w: 33, h: 23, kind: 'img' } ] },
  { id: 'gd-2', title: 'Dragon Lady livery', label: 'dragon lady', x: 1245, y: 90, from: 'right', enter: 1, boxes: [
    { x: 60, y: 0, w: 72, h: 49, kind: 'img' }, { x: 0, y: 42, w: 53, h: 36, kind: 'text' },
    { x: 60, y: 55, w: 53, h: 35, kind: 'img' }, { x: 119, y: 55, w: 54, h: 35, kind: 'img' }, { x: 0, y: 84, w: 53, h: 35, kind: 'img' } ] },
  { id: 'gd-5', title: 'UBCO Aerospace merchandise', label: 'aerospace merch', x: 1440, y: 225, from: 'right', enter: 2, boxes: [
    { x: 26, y: 0, w: 53, h: 35, kind: 'img' }, { x: 86, y: 0, w: 53, h: 35, kind: 'img' }, { x: 0, y: 43, w: 53, h: 36, kind: 'text' },
    { x: 59, y: 43, w: 53, h: 35, kind: 'img' }, { x: 17, y: 85, w: 105, h: 35, kind: 'img' } ] },
  { id: 'gd-3', title: 'UBCO Motorsports merchandise', label: 'motorsports merch', x: 1172, y: 320, from: 'right', enter: 2, boxes: [
    { x: 26, y: 0, w: 53, h: 35, kind: 'img' }, { x: 86, y: 0, w: 53, h: 35, kind: 'img' }, { x: 0, y: 43, w: 53, h: 36, kind: 'text' },
    { x: 59, y: 43, w: 53, h: 35, kind: 'img' }, { x: 17, y: 85, w: 105, h: 35, kind: 'img' } ] },
  { id: 'gd-4', title: 'Misc.', label: 'misc.', x: 1330, y: 525, from: 'bottom', enter: 2, boxes: [
    { x: 26, y: 0, w: 53, h: 36, kind: 'img' }, { x: 86, y: 0, w: 53, h: 36, kind: 'img' }, { x: 0, y: 45, w: 53, h: 36, kind: 'text' },
    { x: 59, y: 45, w: 53, h: 36, kind: 'img' }, { x: 17, y: 87, w: 105, h: 35, kind: 'img' } ] },
];
// Where the centre of the hub sits on the sketch, and the sketch's size.
export const hubAt = { x: 758, y: 475 };
export const mapSize = { w: 1500, h: 830 };

export const pos = (b: { x: number; y: number; w?: number; h?: number; m?: M }) =>
  `--x:${b.x};--y:${b.y}` + (b.w ? `;--bw:${b.w}` : '') + (b.h ? `;--bh:${b.h}` : '') +
  (b.m ? `;--mx:${b.m.x};--my:${b.m.y}` + (b.m.w ? `;--mbw:${b.m.w}` : '') + (b.m.h ? `;--mbh:${b.m.h}` : '') : '');
