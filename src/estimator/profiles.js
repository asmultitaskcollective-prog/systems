// Trade profiles. Each one is only data: the lines a trade prices, the options that change the
// labour or the whole job, and fixed extras. The engine (engine.js) does the same maths for all.
// Rates and quantities are EXAMPLES in metric units and £; the user replaces them with their own.
// kind: material (waste + markup apply) | labour (labour options apply) | other (equipment, hire, fees)

const L = (id, label, unit, kind, rate, qty, hint = '') => ({ id, label, unit, kind, rate, qty, hint });
const X = (id, label, amount, on = false) => ({ id, label, amount, on });

const HEIGHT = {
  id: 'height', label: 'Height and access', appliesTo: 'labour',
  choices: [{ label: 'Ground floor / single storey', factor: 1 }, { label: 'Two storeys', factor: 1.2 }, { label: 'Three storeys or more', factor: 1.45 }],
};
const URGENCY = {
  id: 'urgency', label: 'When', appliesTo: 'labour',
  choices: [{ label: 'Standard booking', factor: 1 }, { label: 'Next day', factor: 1.25 }, { label: 'Evening, weekend or emergency', factor: 1.5 }],
};
const CONDITION = (label = 'Condition of the surface') => ({
  id: 'condition', label, appliesTo: 'labour',
  choices: [{ label: 'Good', factor: 1 }, { label: 'Fair: some preparation', factor: 1.15 }, { label: 'Poor: heavy preparation', factor: 1.35 }],
});
const FREQUENCY = {
  id: 'frequency', label: 'How often', appliesTo: 'all',
  choices: [{ label: 'One-off', factor: 1 }, { label: 'Monthly (regular customer)', factor: 0.9 }, { label: 'Weekly or fortnightly', factor: 0.85 }],
};

export const INDUSTRIES = [
  { id: 'exterior', name: 'Roofing and exteriors' },
  { id: 'building', name: 'Building and groundworks' },
  { id: 'interior', name: 'Interiors and finishing' },
  { id: 'mep', name: 'Plumbing, heating and electrical' },
  { id: 'outdoor', name: 'Gardens and outdoor' },
  { id: 'cleaning', name: 'Cleaning and property care' },
  { id: 'home', name: 'Home services' },
];

export const PROFILES = [
  // ---------- Roofing and exteriors ----------
  {
    id: 'gutters', industry: 'exterior', name: 'Gutters and downpipes',
    example: 'Replace 14 m of uPVC guttering and 2 downpipes on a two-storey semi.',
    items: [
      L('gutter', 'Guttering', 'm', 'material', 9, 14, 'Per metre of gutter run'),
      L('downpipe', 'Downpipes', 'each', 'material', 32, 2),
      L('fittings', 'Corners, outlets and end caps', 'each', 'material', 7, 6),
      L('fit', 'Fitting labour', 'm', 'labour', 14, 14),
    ],
    options: [HEIGHT, { id: 'material', label: 'Gutter type', appliesTo: 'all', choices: [{ label: 'uPVC', factor: 1 }, { label: 'Aluminium', factor: 1.6 }, { label: 'Cast iron', factor: 2.4 }] }],
    extras: [X('removal', 'Remove and dispose of old gutters', 60, true), X('scaffold', 'Scaffold tower hire', 120), X('guards', 'Gutter guards', 80)],
    wastePct: 5, minimumCharge: 120,
  },
  {
    id: 'roof-repairs', industry: 'exterior', name: 'Roof repairs',
    example: 'Replace 15 slipped tiles and repoint the ridge on a pitched roof.',
    items: [
      L('tiles', 'Replacement tiles or slates', 'each', 'material', 4.5, 15),
      L('ridge', 'Ridge repointing', 'm', 'labour', 28, 8),
      L('felt', 'Felt or membrane patch', 'm2', 'material', 12, 3),
      L('labour', 'Roofer labour', 'hour', 'labour', 45, 6),
    ],
    options: [HEIGHT, { id: 'pitch', label: 'Roof type', appliesTo: 'labour', choices: [{ label: 'Pitched, normal', factor: 1 }, { label: 'Steep pitch', factor: 1.25 }, { label: 'Flat roof', factor: 0.9 }] }],
    extras: [X('scaffold', 'Scaffolding', 450), X('skip', 'Waste and skip', 90, true), X('survey', 'Drone or roof survey photos', 60)],
    wastePct: 10, minimumCharge: 180,
  },
  {
    id: 'exterior-painting', industry: 'exterior', name: 'Exterior painting',
    example: 'Paint the front and side walls of a house and the wooden window frames.',
    items: [
      L('walls', 'Masonry walls', 'm2', 'labour', 9, 85, 'Wall area to paint'),
      L('paint', 'Masonry paint', 'm2', 'material', 1.8, 85, 'Two coats, per m² covered'),
      L('frames', 'Window and door frames', 'each', 'labour', 45, 8),
      L('fascia', 'Fascias and soffits', 'm', 'labour', 8, 16),
    ],
    options: [HEIGHT, CONDITION()],
    extras: [X('access', 'Access equipment hire', 150), X('wash', 'Pressure-wash before painting', 120)],
    wastePct: 10, minimumCharge: 250,
  },
  {
    id: 'windows-doors', industry: 'exterior', name: 'Windows and doors',
    example: 'Supply and fit 4 uPVC casement windows and a composite front door.',
    items: [
      L('windows', 'Windows (supply)', 'each', 'material', 420, 4),
      L('doors', 'Doors (supply)', 'each', 'material', 1100, 1),
      L('fitwin', 'Window fitting', 'each', 'labour', 140, 4),
      L('fitdoor', 'Door fitting', 'each', 'labour', 220, 1),
      L('trims', 'Trims, sills and finishing', 'each', 'material', 35, 5),
    ],
    options: [{ id: 'glass', label: 'Glazing', appliesTo: 'all', choices: [{ label: 'Double glazed', factor: 1 }, { label: 'Triple glazed', factor: 1.2 }] }, HEIGHT],
    extras: [X('removal', 'Remove and dispose of old frames', 75, true), X('survey', 'Final measure visit', 0)],
    wastePct: 0, minimumCharge: 300,
  },
  {
    id: 'fascias', industry: 'exterior', name: 'Fascias and soffits',
    example: 'Replace 18 m of fascia and soffit boards with uPVC.',
    items: [
      L('fascia', 'Fascia boards', 'm', 'material', 16, 18),
      L('soffit', 'Soffit boards', 'm', 'material', 14, 18),
      L('fit', 'Fitting labour', 'm', 'labour', 20, 18),
      L('vents', 'Vents and trims', 'each', 'material', 6, 10),
    ],
    options: [HEIGHT],
    extras: [X('removal', 'Strip and dispose of old boards', 80, true), X('scaffold', 'Scaffolding', 450)],
    wastePct: 5, minimumCharge: 250,
  },

  // ---------- Building and groundworks ----------
  {
    id: 'driveways', industry: 'building', name: 'Driveways and paving',
    example: 'Lay a 40 m² block-paved driveway on a new sub-base.',
    items: [
      L('dig', 'Excavation', 'm2', 'labour', 18, 40),
      L('subbase', 'Sub-base (MOT type 1)', 'tonne', 'material', 38, 8),
      L('paving', 'Paving or blocks', 'm2', 'material', 28, 40),
      L('lay', 'Laying labour', 'm2', 'labour', 30, 40),
      L('edging', 'Edging kerbs', 'm', 'material', 11, 26),
    ],
    options: [{ id: 'surface', label: 'Surface', appliesTo: 'all', choices: [{ label: 'Block paving', factor: 1 }, { label: 'Tarmac', factor: 0.8 }, { label: 'Resin bound', factor: 1.3 }, { label: 'Gravel', factor: 0.55 }] }],
    extras: [X('skip', 'Muck-away and skips', 380, true), X('drain', 'Drainage channel', 240), X('digger', 'Mini digger hire', 220)],
    wastePct: 5, minimumCharge: 800,
  },
  {
    id: 'concrete', industry: 'building', name: 'Concrete bases and slabs',
    example: 'Pour a 3 x 4 m concrete base for a garden building.',
    items: [
      L('concrete', 'Concrete', 'm3', 'material', 140, 1.2, '100 mm deep: area x 0.1'),
      L('mesh', 'Reinforcement mesh', 'm2', 'material', 6, 12),
      L('form', 'Shuttering and preparation', 'm2', 'labour', 15, 12),
      L('pour', 'Pour and finish', 'm2', 'labour', 18, 12),
    ],
    options: [{ id: 'access', label: 'Site access', appliesTo: 'labour', choices: [{ label: 'Easy, truck can reach', factor: 1 }, { label: 'Barrow access only', factor: 1.3 }] }],
    extras: [X('pump', 'Concrete pump hire', 350), X('skip', 'Waste removal', 90)],
    wastePct: 5, minimumCharge: 400,
  },
  {
    id: 'brickwork', industry: 'building', name: 'Brickwork and repointing',
    example: 'Repoint 30 m² of brickwork and rebuild a 5 m garden wall.',
    items: [
      L('repoint', 'Repointing', 'm2', 'labour', 38, 30),
      L('wall', 'New brick wall (half brick)', 'm2', 'labour', 70, 5),
      L('bricks', 'Bricks', 'each', 'material', 0.7, 300),
      L('mortar', 'Mortar and sand', 'm2', 'material', 4, 35),
    ],
    options: [HEIGHT, CONDITION('Condition of the brickwork')],
    extras: [X('scaffold', 'Scaffolding', 450), X('skip', 'Skip hire', 220)],
    wastePct: 5, minimumCharge: 250,
  },
  {
    id: 'plastering', industry: 'building', name: 'Plastering and rendering',
    example: 'Skim two bedrooms (walls and ceilings) and patch-plaster the hallway.',
    items: [
      L('skim', 'Skim coat: walls', 'm2', 'labour', 13, 61),
      L('ceiling', 'Skim coat: ceilings', 'm2', 'labour', 15, 25),
      L('board', 'Plasterboard and skim', 'm2', 'labour', 24, 10),
      L('plaster', 'Plaster and beads', 'm2', 'material', 2.5, 100),
      L('render', 'External render', 'm2', 'labour', 45, 0),
    ],
    options: [CONDITION('Condition of the walls')],
    extras: [X('protect', 'Floor protection and clean-up', 50, true), X('waste', 'Waste removal', 60)],
    wastePct: 10, minimumCharge: 200,
  },
  {
    id: 'insulation', industry: 'building', name: 'Insulation',
    example: 'Top up loft insulation to 270 mm across a 45 m² loft.',
    items: [
      L('loft', 'Loft insulation rolls', 'm2', 'material', 7, 45),
      L('install', 'Installation', 'm2', 'labour', 5, 45),
      L('boards', 'Loft boarding', 'm2', 'material', 14, 0),
      L('hatch', 'Insulated loft hatch', 'each', 'material', 120, 0),
    ],
    options: [{ id: 'access', label: 'Loft access', appliesTo: 'labour', choices: [{ label: 'Good, boarded walkway', factor: 1 }, { label: 'Tight or awkward', factor: 1.25 }] }],
    extras: [X('clear', 'Clear old insulation', 150), X('vent', 'Eaves ventilation', 90)],
    wastePct: 10, minimumCharge: 250,
  },

  // ---------- Interiors and finishing ----------
  {
    id: 'interior-painting', industry: 'interior', name: 'Interior painting and decorating',
    example: 'Paint a living room and hallway: walls, ceilings, skirting and 3 doors.',
    items: [
      L('walls', 'Walls', 'm2', 'labour', 7, 70),
      L('ceilings', 'Ceilings', 'm2', 'labour', 8, 28),
      L('woodwork', 'Skirting and trim', 'm', 'labour', 5, 30),
      L('doors', 'Doors (both sides)', 'each', 'labour', 45, 3),
      L('paint', 'Paint and sundries', 'm2', 'material', 1.6, 98),
    ],
    options: [CONDITION('Condition of the walls'), { id: 'furniture', label: 'Room contents', appliesTo: 'labour', choices: [{ label: 'Empty room', factor: 1 }, { label: 'Furnished: move and cover', factor: 1.1 }] }],
    extras: [X('wallpaper', 'Wallpaper removal', 120), X('protect', 'Dust sheets and clean-up', 30, true)],
    wastePct: 10, minimumCharge: 180,
  },
  {
    id: 'tiling', industry: 'interior', name: 'Tiling',
    example: 'Tile a 6 m² kitchen floor and 4 m² of splashback.',
    items: [
      L('floor', 'Floor tiling', 'm2', 'labour', 40, 6),
      L('wall', 'Wall tiling', 'm2', 'labour', 45, 4),
      L('tiles', 'Tiles', 'm2', 'material', 25, 10),
      L('adhesive', 'Adhesive and grout', 'm2', 'material', 6, 10),
      L('trim', 'Edge trims', 'm', 'material', 4, 6),
    ],
    options: [{ id: 'size', label: 'Tile size', appliesTo: 'labour', choices: [{ label: 'Standard (up to 60 cm)', factor: 1 }, { label: 'Large format', factor: 1.25 }, { label: 'Mosaic or pattern', factor: 1.5 }] }],
    extras: [X('strip', 'Remove old tiles', 90), X('board', 'Backer board', 60)],
    wastePct: 10, minimumCharge: 200,
  },
  {
    id: 'flooring', industry: 'interior', name: 'Flooring',
    example: 'Fit 32 m² of laminate with underlay in a lounge and dining room.',
    items: [
      L('floor', 'Flooring', 'm2', 'material', 18, 32),
      L('underlay', 'Underlay', 'm2', 'material', 3.5, 32),
      L('fit', 'Fitting labour', 'm2', 'labour', 14, 32),
      L('beading', 'Beading and thresholds', 'm', 'material', 4, 26),
    ],
    options: [{ id: 'type', label: 'Flooring type', appliesTo: 'all', choices: [{ label: 'Laminate', factor: 1 }, { label: 'Luxury vinyl tile', factor: 1.25 }, { label: 'Engineered wood', factor: 1.6 }, { label: 'Carpet', factor: 0.9 }] }],
    extras: [X('uplift', 'Uplift and dispose of old flooring', 80), X('doors', 'Trim doors to fit', 60)],
    wastePct: 8, minimumCharge: 150,
  },
  {
    id: 'carpentry', industry: 'interior', name: 'Carpentry and joinery',
    example: 'Hang 5 internal doors and fit new skirting in two rooms.',
    items: [
      L('doors', 'Hang internal doors', 'each', 'labour', 75, 5),
      L('skirting', 'Fit skirting or architrave', 'm', 'labour', 9, 40),
      L('timber', 'Timber and fixings', 'm', 'material', 6, 40),
      L('labour', 'General joinery', 'hour', 'labour', 35, 4),
    ],
    options: [{ id: 'finish', label: 'Finish', appliesTo: 'labour', choices: [{ label: 'Standard', factor: 1 }, { label: 'Bespoke or period work', factor: 1.4 }] }],
    extras: [X('hardware', 'Handles and hinges', 90), X('waste', 'Waste removal', 40)],
    wastePct: 10, minimumCharge: 120,
  },
  {
    id: 'kitchens', industry: 'interior', name: 'Kitchen fitting',
    example: 'Fit a 12-unit kitchen supplied by the customer, with worktops and sink.',
    items: [
      L('units', 'Fit units', 'each', 'labour', 70, 12),
      L('worktop', 'Fit worktops', 'm', 'labour', 45, 6),
      L('appliances', 'Fit appliances', 'each', 'labour', 60, 4),
      L('sink', 'Sink and tap', 'each', 'labour', 120, 1),
      L('sundries', 'Fixings and sealant', 'each', 'material', 3, 12),
    ],
    options: [{ id: 'worktop', label: 'Worktop', appliesTo: 'labour', choices: [{ label: 'Laminate', factor: 1 }, { label: 'Solid wood', factor: 1.15 }, { label: 'Stone (templated)', factor: 1.1 }] }],
    extras: [X('ripout', 'Rip out the old kitchen', 350, true), X('skip', 'Skip hire', 220), X('tiling', 'Splashback tiling', 250)],
    wastePct: 0, minimumCharge: 600,
  },
  {
    id: 'bathrooms', industry: 'interior', name: 'Bathroom fitting',
    example: 'Replace a bath, basin and toilet and tile around the bath.',
    items: [
      L('suite', 'Fit bathroom items', 'each', 'labour', 180, 3, 'Bath, basin, toilet, shower…'),
      L('tiling', 'Wall tiling', 'm2', 'labour', 45, 8),
      L('tiles', 'Tiles and adhesive', 'm2', 'material', 30, 8),
      L('plumbing', 'Pipework changes', 'hour', 'labour', 50, 4),
    ],
    options: [{ id: 'scope', label: 'Scope', appliesTo: 'labour', choices: [{ label: 'Like-for-like swap', factor: 1 }, { label: 'New layout', factor: 1.35 }, { label: 'Wet room', factor: 1.6 }] }],
    extras: [X('ripout', 'Strip out the old bathroom', 300, true), X('skip', 'Skip hire', 220), X('electric', 'Extractor fan and lighting', 280)],
    wastePct: 10, minimumCharge: 800,
  },

  // ---------- Plumbing, heating and electrical ----------
  {
    id: 'plumbing', industry: 'mep', name: 'Plumbing',
    example: 'Fix a leaking pipe under a sink and replace a kitchen tap.',
    items: [
      L('callout', 'Call-out', 'visit', 'labour', 60, 1),
      L('labour', 'Labour', 'hour', 'labour', 55, 2),
      L('parts', 'Parts and fittings', 'each', 'material', 15, 3),
      L('taps', 'Taps or valves', 'each', 'material', 45, 1),
    ],
    options: [URGENCY],
    extras: [X('access', 'Lift and refit flooring for access', 80), X('cert', 'Water safety paperwork', 0)],
    wastePct: 0, minimumCharge: 80,
  },
  {
    id: 'heating', industry: 'mep', name: 'Heating and boilers',
    example: 'Service a gas boiler and add a new radiator in the spare room.',
    items: [
      L('service', 'Boiler or system service', 'visit', 'labour', 85, 1),
      L('radiators', 'Fit radiators', 'each', 'labour', 150, 1),
      L('rads', 'Radiators and valves', 'each', 'material', 110, 1),
      L('pipe', 'Pipework', 'm', 'material', 9, 6),
      L('labour', 'Extra labour', 'hour', 'labour', 55, 0),
    ],
    options: [URGENCY],
    extras: [X('flush', 'System power flush', 350), X('inhibitor', 'Inhibitor and filter', 90), X('cert', 'Gas safety certificate', 60)],
    wastePct: 5, minimumCharge: 90,
  },
  {
    id: 'electrical', industry: 'mep', name: 'Electrical',
    example: 'Add 4 double sockets and 6 downlights in a kitchen.',
    items: [
      L('sockets', 'New sockets or switches', 'each', 'labour', 65, 4),
      L('lights', 'Light fittings', 'each', 'labour', 45, 6),
      L('cable', 'Cable and accessories', 'm', 'material', 3, 30),
      L('labour', 'Extra labour', 'hour', 'labour', 50, 0),
    ],
    options: [URGENCY, { id: 'walls', label: 'Wiring route', appliesTo: 'labour', choices: [{ label: 'Surface or easy access', factor: 1 }, { label: 'Chase into walls', factor: 1.3 }] }],
    extras: [X('cert', 'Electrical certificate', 90, true), X('board', 'Consumer unit upgrade', 550), X('making-good', 'Making good (plaster)', 120)],
    wastePct: 10, minimumCharge: 90,
  },

  // ---------- Gardens and outdoor ----------
  {
    id: 'fencing', industry: 'outdoor', name: 'Fencing',
    example: 'Replace 10 panels of 6 ft fencing with concrete posts and gravel boards.',
    items: [
      L('panels', 'Fence panels', 'each', 'material', 38, 10),
      L('posts', 'Posts', 'each', 'material', 22, 11),
      L('boards', 'Gravel boards', 'each', 'material', 14, 10),
      L('postmix', 'Post-mix concrete', 'each', 'material', 7, 11),
      L('install', 'Installation labour', 'each', 'labour', 45, 10, 'Per panel'),
    ],
    options: [{ id: 'ground', label: 'Ground', appliesTo: 'labour', choices: [{ label: 'Soil', factor: 1 }, { label: 'Hard or rocky', factor: 1.3 }, { label: 'Slope', factor: 1.2 }] }],
    extras: [X('removal', 'Remove and dispose of old fence', 120, true), X('gate', 'Gate supply and fit', 220)],
    wastePct: 0, minimumCharge: 200,
  },
  {
    id: 'decking', industry: 'outdoor', name: 'Decking',
    example: 'Build a 16 m² softwood deck with steps and a handrail.',
    items: [
      L('boards', 'Deck boards', 'm2', 'material', 28, 16),
      L('frame', 'Joists and frame', 'm2', 'material', 15, 16),
      L('build', 'Build labour', 'm2', 'labour', 40, 16),
      L('steps', 'Steps', 'each', 'labour', 90, 1),
      L('rail', 'Handrail', 'm', 'material', 35, 4),
    ],
    options: [{ id: 'material', label: 'Material', appliesTo: 'all', choices: [{ label: 'Softwood', factor: 1 }, { label: 'Hardwood', factor: 1.5 }, { label: 'Composite', factor: 1.7 }] }],
    extras: [X('membrane', 'Weed membrane and gravel', 70, true), X('lights', 'Deck lights', 180)],
    wastePct: 10, minimumCharge: 500,
  },
  {
    id: 'landscaping', industry: 'outdoor', name: 'Landscaping',
    example: 'Lay 50 m² of new turf, build 2 raised beds and plant borders.',
    items: [
      L('turf', 'Turf', 'm2', 'material', 6, 50),
      L('prep', 'Ground preparation', 'm2', 'labour', 5, 50),
      L('lay', 'Laying labour', 'm2', 'labour', 4, 50),
      L('beds', 'Raised beds', 'each', 'labour', 160, 2),
      L('plants', 'Plants', 'each', 'material', 8, 20),
    ],
    options: [{ id: 'access', label: 'Garden access', appliesTo: 'labour', choices: [{ label: 'Side gate access', factor: 1 }, { label: 'Through the house', factor: 1.2 }] }],
    extras: [X('topsoil', 'Topsoil delivery', 120), X('waste', 'Green waste removal', 80, true)],
    wastePct: 5, minimumCharge: 300,
  },
  {
    id: 'gardening', industry: 'outdoor', name: 'Lawn care and gardening',
    example: 'Mow, edge and weed a medium garden, every two weeks.',
    items: [
      L('mow', 'Mowing and edging', 'visit', 'labour', 35, 1),
      L('weeding', 'Weeding and borders', 'hour', 'labour', 25, 1),
      L('hedge', 'Hedge trimming', 'm', 'labour', 2.5, 0),
      L('feed', 'Lawn feed or treatment', 'visit', 'material', 15, 0),
    ],
    options: [FREQUENCY, { id: 'size', label: 'Garden size', appliesTo: 'labour', choices: [{ label: 'Small', factor: 0.8 }, { label: 'Medium', factor: 1 }, { label: 'Large', factor: 1.5 }] }],
    extras: [X('waste', 'Green waste removal', 15, true)],
    wastePct: 0, minimumCharge: 30,
  },
  {
    id: 'trees', industry: 'outdoor', name: 'Tree surgery',
    example: 'Crown-reduce one large tree and remove a small one, stump ground out.',
    items: [
      L('reduce', 'Crown reduction or pruning', 'each', 'labour', 350, 1),
      L('fell', 'Tree removal', 'each', 'labour', 300, 1),
      L('stump', 'Stump grinding', 'each', 'other', 120, 1),
      L('climber', 'Extra crew time', 'hour', 'labour', 40, 0),
    ],
    options: [{ id: 'size', label: 'Tree size', appliesTo: 'labour', choices: [{ label: 'Small (under 5 m)', factor: 0.7 }, { label: 'Medium (5–10 m)', factor: 1 }, { label: 'Large (over 10 m)', factor: 1.6 }] }, { id: 'risk', label: 'Near buildings or cables', appliesTo: 'labour', choices: [{ label: 'Open space', factor: 1 }, { label: 'Close to buildings', factor: 1.3 }] }],
    extras: [X('waste', 'Take away the wood and chippings', 120, true), X('permit', 'Council permission paperwork', 50)],
    wastePct: 0, minimumCharge: 200,
  },

  // ---------- Cleaning and property care ----------
  {
    id: 'cleaning', industry: 'cleaning', name: 'House and end-of-tenancy cleaning',
    example: 'End-of-tenancy clean of a 3-bedroom house, including the oven.',
    items: [
      L('rooms', 'Rooms', 'room', 'labour', 30, 6),
      L('bathrooms', 'Bathrooms and kitchens', 'room', 'labour', 45, 2),
      L('hours', 'Extra hours', 'hour', 'labour', 20, 0),
      L('supplies', 'Cleaning supplies', 'visit', 'material', 15, 1),
    ],
    options: [{ id: 'type', label: 'Type of clean', appliesTo: 'labour', choices: [{ label: 'Regular clean', factor: 0.7 }, { label: 'Deep clean', factor: 1 }, { label: 'End of tenancy', factor: 1.2 }] }],
    extras: [X('oven', 'Oven clean', 60, true), X('carpets', 'Carpet cleaning', 90), X('windows', 'Inside windows', 30)],
    wastePct: 0, minimumCharge: 60,
  },
  {
    id: 'window-cleaning', industry: 'cleaning', name: 'Window cleaning',
    example: 'Clean the outside windows of a 3-bed semi every 4 weeks.',
    items: [
      L('windows', 'Windows', 'each', 'labour', 2, 12),
      L('doors', 'Glass doors and conservatory panes', 'each', 'labour', 3, 2),
      L('frames', 'Frames and sills', 'visit', 'labour', 8, 0),
    ],
    options: [FREQUENCY, HEIGHT],
    extras: [X('inside', 'Inside as well', 15), X('conservatory-roof', 'Conservatory roof', 40)],
    wastePct: 0, minimumCharge: 15,
  },
  {
    id: 'pressure-washing', industry: 'cleaning', name: 'Pressure washing',
    example: 'Pressure-wash a 45 m² patio and driveway and re-sand the joints.',
    items: [
      L('area', 'Area to clean', 'm2', 'labour', 3.5, 45),
      L('sand', 'Kiln-dried sand', 'm2', 'material', 1.2, 0),
      L('seal', 'Sealant', 'm2', 'material', 3, 0),
    ],
    options: [CONDITION('How dirty'), { id: 'surface', label: 'Surface', appliesTo: 'labour', choices: [{ label: 'Patio or driveway', factor: 1 }, { label: 'Decking', factor: 1.2 }, { label: 'Render or walls (soft wash)', factor: 1.5 }] }],
    extras: [X('moss', 'Moss and algae treatment', 40)],
    wastePct: 0, minimumCharge: 80,
  },
  {
    id: 'gutter-cleaning', industry: 'cleaning', name: 'Gutter cleaning',
    example: 'Clear the gutters and downpipes on a two-storey house.',
    items: [
      L('gutter', 'Gutter length', 'm', 'labour', 2, 30),
      L('downpipes', 'Downpipes cleared', 'each', 'labour', 10, 2),
      L('photos', 'Before-and-after photos', 'visit', 'other', 0, 1),
    ],
    options: [HEIGHT],
    extras: [X('repairs', 'Minor repairs (joints, brackets)', 35), X('fascia', 'Wash fascias and soffits', 50)],
    wastePct: 0, minimumCharge: 60,
  },
  {
    id: 'pest-control', industry: 'cleaning', name: 'Pest control',
    example: 'Treat a mouse problem: 3 visits with bait stations.',
    items: [
      L('visits', 'Treatment visits', 'visit', 'labour', 65, 3),
      L('stations', 'Bait stations or traps', 'each', 'material', 8, 4),
      L('proofing', 'Proofing work', 'hour', 'labour', 40, 0),
    ],
    options: [{ id: 'pest', label: 'Pest', appliesTo: 'all', choices: [{ label: 'Mice or rats', factor: 1 }, { label: 'Wasps or bees', factor: 0.8 }, { label: 'Bed bugs', factor: 1.8 }, { label: 'Fleas', factor: 1.1 }] }, URGENCY],
    extras: [X('report', 'Written report (for landlords)', 30)],
    wastePct: 0, minimumCharge: 70,
  },

  // ---------- Home services ----------
  {
    id: 'handyman', industry: 'home', name: 'Handyman',
    example: 'Half a day of odd jobs: shelves, a curtain pole and a sticking door.',
    items: [
      L('hours', 'Labour', 'hour', 'labour', 35, 4),
      L('materials', 'Materials and fixings', 'each', 'material', 10, 3),
      L('travel', 'Travel', 'visit', 'other', 15, 1),
    ],
    options: [URGENCY],
    extras: [X('waste', 'Take away waste', 25)],
    wastePct: 0, minimumCharge: 60,
  },
  {
    id: 'removals', industry: 'home', name: 'Removals',
    example: 'Move a 2-bedroom flat 15 miles with a van and 2 movers.',
    items: [
      L('van', 'Van and crew', 'hour', 'labour', 70, 5),
      L('fuel', 'Fuel and mileage', 'visit', 'other', 40, 1),
      L('boxes', 'Boxes and packing materials', 'each', 'material', 2.5, 30),
      L('packing', 'Packing service', 'hour', 'labour', 25, 0),
    ],
    options: [{ id: 'stairs', label: 'Stairs and access', appliesTo: 'labour', choices: [{ label: 'Ground floor or lift', factor: 1 }, { label: 'Stairs (1–2 floors)', factor: 1.15 }, { label: 'Stairs (3+ floors)', factor: 1.3 }] }, URGENCY],
    extras: [X('storage', 'Storage (per week)', 35), X('piano', 'Piano or heavy item', 120)],
    wastePct: 0, minimumCharge: 150,
  },
  {
    id: 'waste-removal', industry: 'home', name: 'Waste and junk removal',
    example: 'Clear a garage: about half a van load, including an old fridge.',
    items: [
      L('loads', 'Van loads', 'load', 'labour', 180, 0.5, 'A full Luton van = 1'),
      L('items', 'Single bulky items', 'each', 'labour', 30, 0),
      L('fees', 'Tip fees', 'tonne', 'other', 120, 0.3),
    ],
    options: [{ id: 'access', label: 'Access', appliesTo: 'labour', choices: [{ label: 'Easy, close to the van', factor: 1 }, { label: 'Stairs or long carry', factor: 1.2 }] }],
    extras: [X('fridge', 'Fridge or freezer disposal', 40), X('mattress', 'Mattress disposal', 25)],
    wastePct: 0, minimumCharge: 60,
  },
];

export const profileById = (id) => PROFILES.find((p) => p.id === id);

// ---------- Diagrams ----------
// Which shapes each trade can draw, the starting sketch (metres), and which lines the measurements fill.
// A trade with no entry has no diagram: its lines are counts and hours, typed in directly.
const S = (kind, name, x, z, f) => ({ kind, name, x, z, rot: 0, ...f });
const DOWNPIPES = 'downpipes';

const MEASURE = {
  gutters: { kinds: ['house'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 7, l: 8, storeys: 2, windows: 6, roof: 'gable' })],
    feeds: { gutter: 'eaves', fit: 'eaves', downpipe: DOWNPIPES, fittings: { m: 'eaves', per: 2.5, ceil: true } } },
  'roof-repairs': { kinds: ['house'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 8, l: 7, storeys: 2, windows: 6, roof: 'gable' })],
    feeds: { ridge: 'ridge' } },
  'exterior-painting': { kinds: ['house', 'wall'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 8, l: 6, storeys: 2, windows: 8, roof: 'gable' })],
    feeds: { walls: ['walls', 'wallArea'], paint: ['walls', 'wallArea'], frames: ['windows', 'doors', 'openings'], fascia: 'eaves' } },
  'windows-doors': { kinds: ['house'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 7, l: 7, storeys: 2, windows: 4, roof: 'hip' })],
    feeds: { windows: 'windows', fitwin: 'windows' } },
  fascias: { kinds: ['house'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 9, l: 8, storeys: 2, windows: 6, roof: 'gable' })],
    feeds: { fascia: 'eaves', soffit: 'eaves', fit: 'eaves', vents: { m: 'eaves', per: 1.8, ceil: true } } },
  driveways: { kinds: ['area'], style: 'paving', shapes: [S('area', 'Driveway', 0, 0, { w: 8, l: 5 })],
    feeds: { dig: 'area', lay: 'area', paving: 'area', edging: 'perimeter', subbase: { m: 'area', per: 5 } } },
  concrete: { kinds: ['slab'], style: 'concrete', shapes: [S('slab', 'Base', 0, 0, { w: 4, l: 3, d: 0.1 })],
    feeds: { concrete: 'volume', mesh: 'area', form: 'area', pour: 'area' } },
  brickwork: { kinds: ['wall'], style: 'brick', shapes: [S('wall', 'House wall', 0, 0, { w: 6, h: 5, openings: 0 })],
    feeds: { repoint: 'wallArea', mortar: 'wallArea' } },
  plastering: { kinds: ['room'], style: 'plaster', shapes: [S('room', 'Bedroom 1', -2.5, 0, { w: 4, l: 3.6, h: 2.4, doors: 1, windows: 1 }), S('room', 'Bedroom 2', 2.5, 0, { w: 3.6, l: 3, h: 2.4, doors: 1, windows: 1 })],
    feeds: { skim: 'walls', ceiling: 'ceiling', plaster: ['walls', 'ceiling'] } },
  insulation: { kinds: ['area'], style: 'loft', shapes: [S('area', 'Loft', 0, 0, { w: 9, l: 5 })],
    feeds: { loft: 'area', install: 'area' } },
  'interior-painting': { kinds: ['room'], style: 'plaster', shapes: [S('room', 'Living room', -2, 0, { w: 5, l: 4, h: 2.4, doors: 1, windows: 1 }), S('room', 'Hallway', 2.5, 0, { w: 4, l: 1.5, h: 2.4, doors: 2, windows: 0 })],
    feeds: { walls: 'walls', ceilings: 'ceiling', woodwork: 'skirting', doors: 'doors', paint: ['walls', 'ceiling'] } },
  tiling: { kinds: ['area', 'wall'], style: 'tile', shapes: [S('area', 'Kitchen floor', 0, 0, { w: 3, l: 2 }), S('wall', 'Splashback', 0, -1.6, { w: 4, h: 1, openings: 0 })],
    feeds: { floor: 'area', wall: 'wallArea', tiles: ['area', 'wallArea'], adhesive: ['area', 'wallArea'] } },
  flooring: { kinds: ['room'], style: 'floor', shapes: [S('room', 'Lounge', -2.5, 0, { w: 5, l: 4, h: 2.4, doors: 1, windows: 1 }), S('room', 'Dining room', 2.5, 0, { w: 4, l: 3, h: 2.4, doors: 1, windows: 1 })],
    feeds: { floor: 'floor', underlay: 'floor', fit: 'floor', beading: 'skirting' } },
  carpentry: { kinds: ['room'], style: 'floor', shapes: [S('room', 'Bedroom 1', -2.5, 0, { w: 4, l: 3.6, h: 2.4, doors: 1, windows: 1 }), S('room', 'Bedroom 2', 2.5, 0, { w: 3.6, l: 3, h: 2.4, doors: 1, windows: 1 })],
    feeds: { skirting: 'skirting', timber: 'skirting' } },
  fencing: { kinds: ['run'], style: 'fence', shapes: [S('run', 'Back fence', 0, 0, { len: 18.3, h: 1.8 })],
    feeds: { panels: { m: 'length', per: 1.83, ceil: true }, boards: { m: 'length', per: 1.83, ceil: true }, install: { m: 'length', per: 1.83, ceil: true },
      posts: { m: 'length', per: 1.83, ceil: true, plus: 'runs' }, postmix: { m: 'length', per: 1.83, ceil: true, plus: 'runs' } } },
  decking: { kinds: ['area'], style: 'deck', shapes: [S('area', 'Deck', 0, 0, { w: 4, l: 4 })],
    feeds: { boards: 'area', frame: 'area', build: 'area' } },
  landscaping: { kinds: ['area'], style: 'turf', shapes: [S('area', 'Lawn', 0, 0, { w: 10, l: 5 })],
    feeds: { turf: 'area', prep: 'area', lay: 'area' } },
  gardening: { kinds: ['run'], style: 'hedge', shapes: [S('run', 'Hedge', 0, 0, { len: 12, h: 1.6 })],
    feeds: { hedge: 'length' } },
  'window-cleaning': { kinds: ['house'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 8, l: 7, storeys: 2, windows: 12, roof: 'gable' })],
    feeds: { windows: 'windows' } },
  'pressure-washing': { kinds: ['area'], style: 'paving', shapes: [S('area', 'Patio', -3, 0, { w: 5, l: 4 }), S('area', 'Path', 3, 0, { w: 5, l: 5 })],
    feeds: { area: 'area' } },
  'gutter-cleaning': { kinds: ['house'], style: 'house', shapes: [S('house', 'House', 0, 0, { w: 8, l: 7, roof: 'hip', storeys: 2, windows: 8 })],
    feeds: { gutter: 'eaves', downpipes: DOWNPIPES } },
};
for (const p of PROFILES) if (MEASURE[p.id]) p.measure = MEASURE[p.id];
