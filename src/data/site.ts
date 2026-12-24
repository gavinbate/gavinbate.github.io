// All page content lives here. Edit this file to change text.

export const rockets = [
  {
    id: 'hydra',
    name: 'Clustered hybrid rocket "Hydra Mini"',
    figure: '1652 m',
    text: [
      'Launched and recovered near Timmins, ON, on 19 August 2025. HYDRA is described as the first clustered hybrid rocket launched from Canadian soil.',
      'Max speed 173.96 m/s, about Mach 0.5. Peak drag deceleration 21.2 G off the rail. The launch lugs sheared at ignition, but the airframe held. The trajectory corrected after two boosters air-started.',
    ],
  },
  {
    id: 'hells-kitchen',
    name: 'Engine test stand "Hell\'s Kitchen"',
    figure: '25 kN',
    text: [
      'Thrust structure for a horizontal hybrid and liquid engine test stand, built for the Ground Support Equipment subteam.',
      'Flat weldments joined with ¼ in steel gussets. It comes apart for storage and transport. A steel girder in the ground anchors it, and two concrete blocks back it up. FEA in SOLIDWORKS checked the design, and a full static fire left no damage.',
    ],
  },
  {
    id: 'heartbreak',
    name: 'Educational rocket "Heartbreak"',
    figure: 'G80T',
    text: [
      "Gavin's first custom medium-power rocket, on an Aerotech G80T motor. Simulation put it near Mach 0.5.",
      'He designed the nosecone and fins in SOLIDWORKS and 3D printed them. It flew in Southern Washington with the UBCO rocketry team.',
    ],
  },
  {
    id: 'mainsail',
    name: 'Liquid rocket engine "Mainsail"',
    figure: 'LRE',
    text: ['Placeholder: Mainsail project details go here.'],
  },
];

// Graphic design works. Replace with real images: put files in public/gd/ and add an img path.
export const graphics = ['gd-1', 'gd-2', 'gd-3', 'gd-4', 'gd-5', 'gd-6'];

// ---- Map layout ----
// Positions follow Gavin's sketch. Units: 1 unit = 1% of the header art's width, so the whole map scales with the centre.
// x, y: top-left corner; w, h: size. kind: 'img' (image place), 'text' (text box), 'fig' (big figure), 'clip' (engine video).
export type Bx = { x: number; y: number; w: number; h: number; kind: 'img' | 'text' | 'fig' | 'clip' };

// Space systems: its one project, LSS_LAB.
export const spaceProject = 'LSS_LAB';
// Space systems: four images around one text box. The line enters under the text box.
export const spaceBoxes: Bx[] = [
  { x: 503, y: 195, w: 83, h: 55, kind: 'img' },
  { x: 593, y: 207, w: 41, h: 20, kind: 'img' },
  { x: 593, y: 236, w: 53, h: 33, kind: 'img' },
  { x: 515, y: 259, w: 71, h: 35, kind: 'img' },
  { x: 593, y: 276, w: 95, h: 55, kind: 'text' },
];

// Rocketry: one group per project, two images above one text box. Groups hang off one trunk that runs west.
export const rocketGroups: { id: string; x: number; y: number }[] = [
  { id: 'heartbreak', x: 148, y: 380 },
  { id: 'hells-kitchen', x: 60, y: 617 },
  { id: 'hydra', x: 342, y: 698 },
  { id: 'mainsail', x: 330, y: 362 },
];
// The rocketry node: the centre line ends here and the project lines leave it.
export const rocketNode = { x: 320, y: 500, w: 110, h: 70 };

// About: one text box with a small image to its right.
export const aboutBoxes: Bx[] = [{ x: 560, y: 608, w: 108, h: 55, kind: 'text' }, { x: 677, y: 608, w: 40, h: 40, kind: 'img' }];

// Robotics: a column of rows, each an image with a short text box. Add or remove rows here.
export const roboticsAt = { x: 856, y: 690 };
// Gavin's isometric gear drawings: a row across the top of the area, and a cluster at the side.
export const roboticsArt = [
  { src: 'media/robotics/gears.png', x: 872, y: 645, w: 75, h: 34 },
  { src: 'media/robotics/gears2.png', x: 1010, y: 726, w: 31, h: 29 },
];
export const roboticsRows: { title: string; text?: string[] }[] = [
  { title: 'FRC Robot "Stampede Breakfast"' },
  { title: 'FTC Robot "Limiting Factor"' },
  { title: 'FPV Hexapedal Robot' },
  { title: 'FTC Robot "Guesswork"' },
  { title: 'Quadrupedal Robot' },
  { title: 'CouchBot' },
];

// Graphic design: the pink node, and groups of one text box and four images. Add or remove groups here.
// from: the node edge the group's line leaves ('top', 'right' or 'bottom'). enter: the box index the line enters,
// on its left side. Box positions are relative to the group's x, y.
export const gdNode = { x: 863, y: 226, w: 93, h: 56 };
// Gavin's isometric drawing of a pot of design tools, to the left of the node.
export const gdArt = [{ src: 'media/designtools.png', x: 818, y: 237, w: 30, h: 36 }];
export const gdGroups: { id: string; title: string; label: string; x: number; y: number; from: 'top' | 'right' | 'bottom'; enter: number; boxes: Bx[] }[] = [
  { id: 'gd-1', title: 'UBCO Aerospace website', label: 'aerospace website', x: 945, y: 22, from: 'top', enter: 0, boxes: [
    { x: 0, y: 0, w: 92, h: 62, kind: 'img' }, { x: 0, y: 68, w: 53, h: 36, kind: 'text' },
    { x: 59, y: 68, w: 53, h: 36, kind: 'img' }, { x: 19, y: 112, w: 53, h: 36, kind: 'img' }, { x: 81, y: 109, w: 33, h: 23, kind: 'img' } ] },
  { id: 'gd-2', title: 'Dragon Lady livery', label: 'dragon lady', x: 1245, y: 90, from: 'right', enter: 1, boxes: [
    { x: 60, y: 0, w: 72, h: 49, kind: 'img' }, { x: 0, y: 42, w: 53, h: 36, kind: 'text' },
    { x: 60, y: 55, w: 53, h: 35, kind: 'img' }, { x: 119, y: 55, w: 54, h: 35, kind: 'img' }, { x: 0, y: 84, w: 53, h: 35, kind: 'img' } ] },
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

export const pos = (b: { x: number; y: number; w?: number; h?: number }) =>
  `--x:${b.x};--y:${b.y}` + (b.w ? `;--bw:${b.w}` : '') + (b.h ? `;--bh:${b.h}` : '');
