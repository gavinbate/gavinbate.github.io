// All page content lives here. Edit this file to change text.

export const rockets = [
  {
    code: 'B-01', name: 'Launch Canada 2025: Hydra', hot: true,
    text: 'Launched and recovered near Timmins, ON, on 19 August 2025. Described as the first clustered hybrid rocket launched from Canadian soil. The launch lugs sheared at ignition. The airframe held, and the trajectory corrected after two boosters air-started.',
    stats: [['1652 m', 'apogee'], ['173.96', 'm/s max'], ['21.2 G', 'drag decel']],
    rows: [['Altitude', 100, '≈5400 ft'], ['Speed', 50, '≈Mach 0.5']],
  },
  {
    code: 'B-02', name: "Hell's Kitchen: 25 kN test stand",
    text: 'Thrust structure for a horizontal hybrid and liquid engine test stand, built for the Ground Support Equipment subteam. Flat weldments with ¼ in steel gussets. It comes apart for storage and transport. A steel girder in the ground anchors it, and two concrete blocks back it up.',
    stats: [['25 kN', 'rating'], ['¼ in', 'gussets'], ['0', 'damage after fire']],
    rows: [['FEA', 100, 'SOLIDWORKS'], ['Static fire', 100, 'passed']],
  },
  {
    code: 'B-03', name: 'Heartbreak',
    text: "Gavin's first custom medium-power rocket. He designed the nosecone and fins in SOLIDWORKS and 3D printed them. It flew in Southern Washington with the UBCO rocketry team.",
    stats: [['G80T', 'Aerotech motor'], ['0.5', 'Mach, sim'], ['1st', 'custom build']],
    rows: [['Nosecone', 100, '3D print'], ['Fins', 100, '3D print']],
  },
] as const;

export const designSteps = [
  ['what did we do?', 'The team picked a real problem, reviewed existing fixes, generated new ones and used data to choose one to prototype.'],
  ['vibration test', "A phone accelerometer on a bumpy road showed vibration above the safe limit for the trailer's lab instruments."],
  ['prototype', 'An off-the-shelf kit in a rugged case, with new instructions. Gavin wrote a Python program to guide tests, record results and export them to a spreadsheet.'],
  ['team', 'Three members, regular meetings, shared work and kept minutes. Problems stayed rare and short.'],
] as const;

export const finalists = [
  { name: 'testing kit', pick: true, rows: [['Precision', 45, 'lower'], ['Cost', 15, 'low'], ['Usability', 90, 'high']] },
  { name: 'mobile lab trailer', pick: false, rows: [['Precision', 95, 'high'], ['Cost', 95, 'high'], ['Road safe', 30, 'failed']] },
] as const;

// Replace these labels with real images: put files in public/gd/ and add an src.
export const graphics = ['dragon lady info video', 'GD-02', 'GD-03', 'GD-04', 'GD-05', 'GD-06', 'GD-07', 'GD-08', 'GD-09', 'GD-10', 'GD-11', 'GD-12'];
