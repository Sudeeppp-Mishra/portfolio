/**
 * PixelIcon — Authentic 16x16 chunky retro workstation pixel-art icons.
 * Follows strict retro desktop silhouette rules:
 * - Near-black outline (#1D1612) enclosing every icon
 * - Top-left cream bevel highlights and bottom-right shadow bevels
 * - Built-in hard drop shadow silhouette
 * - Flat fills with authentic analog workstation pigments
 */

const PALETTE = {
  '.': 'transparent',
  'k': '#1D1612', // Near-black retro ink outline (encloses all icons)
  'w': '#FFFDF5', // Warm vintage cream highlight / paper
  'h': '#E58B72', // Peach/salmon warm top bevel
  'd': '#E4D6B6', // Shaded warm cream / fold
  'r': '#C85744', // Warm analog rust red
  'R': '#963625', // Deep rust shadow
  'm': '#E0A93F', // Golden mustard ocher / baseline
  'M': '#A66E1D', // Deep mustard shadow
  't': '#527E85', // Dusty analog teal
  'T': '#223E43', // Deep teal / phosphor CRT dark
  's': '#688B6E', // Natural vintage sage green
  'S': '#48684E', // Deep sage shadow
  'g': '#8C7D6B', // Antique gray
  'l': '#56C596', // Phosphor bright CRT green
};

const ICON_GRIDS = {
  // 1. About Me (profile) — Vintage Employee ID Badge with photo & clip
  profile: [
    '....kkkk........',
    '...kkwwkk.......',
    '.kkkkkkkkkkkk...',
    '.kwwwwwwwwwwk...',
    '.kwkkkkwwwwwk...',
    '.kwkrrkkwmmmk...',
    '.kwkrrkkwgggk...',
    '.kwkkkkwwwwwk...',
    '.kwwwwwwmmmmk...',
    '.kwwwwwwggggk...',
    '.kwwwwwwmmmmk...',
    '.kwwwwwwwwwwk...',
    '.kwkkkkkkkkwk...',
    '.kwwwwwwwwwwk...',
    '.kkkkkkkkkkkk...',
    '................',
  ],

  // 2. Projects (work) — Golden tabbed folder bursting with blueprints
  work: [
    '................',
    '.kkkkkk.........',
    '.kmmmmkkkkkkkk..',
    '.kwwwwwwwwwwwk..',
    '.kwtttwwtttwwk..',
    '.kwwwwwwwwwwwk..',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwwwwk.',
    '.kmmmmmmmmmmmmk.',
    '.kmmmmmmmmmmmmk.',
    '.kmmmmmmmmmmmmk.',
    '.kmmmmmmmmmmmmk.',
    '.kmmmmmmmmmmmmk.',
    '.kMMMMMMMMMMMMk.',
    '.kkkkkkkkkkkkkk.',
    '................',
  ],

  // 3. Skills (toolkit) — Bold mechanical 8-cog gear with a clean, plain center hole
  toolkit: [
    '......kkkk......',
    '......kmmk......',
    '.kk...kmmk...kk.',
    '.kmmkkkmmkkkmmk.',
    '..kmmmmmmmmmmk..',
    '..kmmmmmmmmmmk..',
    'kkkmmmkkkkmmmkkk',
    'kmmmmmk..kmmmmmk',
    'kmmmmmk..kmmmmmk',
    'kkkmmmkkkkmmmkkk',
    '..kmmmmmmmmmmk..',
    '..kmmmmmmmmmmk..',
    '.kmmkkkmmkkkmmk.',
    '.kk...kmmk...kk.',
    '......kmmk......',
    '......kkkk......',
  ],

  // 4. Experience (experience) — Classic executive leather briefcase
  experience: [
    '.....kkkk.......',
    '....kwwwwk......',
    '..kkk....kkk....',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwwwwk.',
    '.krrrrrrrrrrrrk.',
    '.krkmmkrkmmkrrk.',
    '.krkmmkrkmmkrrk.',
    '.kkkkkkkkkkkkkk.',
    '.krkmmkrkmmkrrk.',
    '.krrrrrrrrrrrrk.',
    '.krrrrrrrrrrrrk.',
    '.krrrrrrrrrrrrk.',
    '.kRRRRRRRRRRRRk.',
    '.kkkkkkkkkkkkkk.',
    '................',
  ],

  // 5. Education (education) — Flat mortarboard: diamond top, band underneath, corner tassel (2 colors max: rust 'r' & mustard 'm')
  education: [
    '................',
    '.......kk.......',
    '.....kkrrkk.....',
    '...kkrrrrrrkk...',
    '.kkrrrrrrrrrrkk.',
    'kkrrrrrrrrrrrrkk',
    '.kkrrrrrrrrrrkk.',
    '...kkrrrrrrkkk..',
    '.....kkrrkk.kmk.',
    '....krrrrrrk.kmk',
    '....krrrrrrk.kmm',
    '....kkkkkkkk.kmm',
    '.............kkk',
    '................',
    '................',
    '................',
  ],

  // 6. Resume (resume) — Folded document scroll with red ribbon seal
  resume: [
    '.kkkkkkk........',
    '.kwwwwwkk.......',
    '.kwwwwwkwk......',
    '.kwwkkkkkkwk....',
    '.kwwwwwwwwwwk...',
    '.kwwmmmmmmwwk...',
    '.kwwwwwwwwwwk...',
    '.kwwggggggwwk...',
    '.kwwwwwwwwwwk...',
    '.kwwggggkrrk....',
    '.kwwgggkkrrkk...',
    '.kwwgggkkrrkk...',
    '.kwwwwwwkrrk....',
    '.kwwwwwwwwwwk...',
    '.kkkkkkkkkkkk...',
    '................',
  ],

  // 7. Terminal (terminal) — Bulky vintage CRT monitor with stand and prompt
  terminal: [
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwwwwk.',
    '.kwkkkkkkkkkkwk.',
    '.kwkTTTTTTTTkwk.',
    '.kwklllTTTTTkwk.',
    '.kwkTlllTTTTkwk.',
    '.kwklllTTTTTkwk.',
    '.kwkTTTTllllkwk.',
    '.kwkTTTTTTTTkwk.',
    '.kwkkkkkkkkkkwk.',
    '.kwwwtwwwgwwwwk.',
    '.kkkkkkkkkkkkkk.',
    '....kkk..kkk....',
    '...kkkkkkkkkk...',
    '..kkkkkkkkkkkk..',
    '................',
  ],

  // 8. Files (files) — Dual-drawer vintage sage filing cabinet
  files: [
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwwwwk.',
    '.kssssssssssssk.',
    '.kskwwwwwwwwksk.',
    '.kskwkkkkkkwksk.',
    '.kskwkmmmkwkksk.',
    '.kskwwwwwwwwksk.',
    '.kkkkkkkkkkkkkk.',
    '.kskwwwwwwwwksk.',
    '.kskwkkkkkkwksk.',
    '.kskwkmmmkwkksk.',
    '.kskwwwwwwwwksk.',
    '.kSSSSSSSSSSSSk.',
    '.kkkkkkkkkkkkkk.',
    '.kk..........kk.',
  ],

  // 9. Contact (contact) — Clean postal envelope with crisp V-flap & postage stamp
  contact: [
    '................',
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwktwk.',
    '.kwkwwwwwkwktwk.',
    '.kwwkwwwkwwkwwk.',
    '.kwwwkwkwwwkwwk.',
    '.kwwwwkwwwwkwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwwmmmmmmmmwwk.',
    '.kwwggggggggwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kddddddddddddk.',
    '.kkkkkkkkkkkkkk.',
    '................',
    '................',
  ],

  // 10. System Badge (system_badge / logo) — Chunky retro workstation SM monogram badge (Sudeep Mishra)
  system_badge: [
    '.kkkkkkkkkkkkkk.',
    'khhhhhhhhhhhhhhk',
    'krrrrrrrrrrrrrrk',
    'krrrwwwrwrrrwrrk',
    'krrwrrrrwwrwwrrk',
    'krrwrrrrwrwrwrrk',
    'krrrwwrrwrrrwrrk',
    'krrrrrwrwrrrwrrk',
    'krrrrrwrwrrrwrrk',
    'krrwwwrrwrrrwrrk',
    'krrrrrrrrrrrrrrk',
    'krrmmmmmmmmmmrrk',
    'krrrrrrrrrrrrrrk',
    'krrrrrrrrrrrrrrk',
    'kRRRRRRRRRRRRRRk',
    '.kkkkkkkkkkkkkk.',
  ],

  logo: [
    '.kkkkkkkkkkkkkk.',
    'khhhhhhhhhhhhhhk',
    'krrrrrrrrrrrrrrk',
    'krrrwwwrwrrrwrrk',
    'krrwrrrrwwrwwrrk',
    'krrwrrrrwrwrwrrk',
    'krrrwwrrwrrrwrrk',
    'krrrrrwrwrrrwrrk',
    'krrrrrwrwrrrwrrk',
    'krrwwwrrwrrrwrrk',
    'krrrrrrrrrrrrrrk',
    'krrmmmmmmmmmmrrk',
    'krrrrrrrrrrrrrrk',
    'krrrrrrrrrrrrrrk',
    'kRRRRRRRRRRRRRRk',
    '.kkkkkkkkkkkkkk.',
  ],
};

export default function PixelIcon({ name, size = 52, className = '' }) {
  const grid = ICON_GRIDS[name] || ICON_GRIDS.work;

  // Build shadow rects (silhouette shifted by +1, +1) and foreground pixels
  const shadowPixels = [];
  const fgPixels = [];

  for (let y = 0; y < 16; y++) {
    const row = grid[y] || '................';
    for (let x = 0; x < 16; x++) {
      const char = row[x] || '.';
      if (char !== '.') {
        // Drop shadow pixel
        shadowPixels.push(
          <rect
            key={`s-${x}-${y}`}
            x={x + 1}
            y={y + 1}
            width={1}
            height={1}
            fill="#1D1612"
            opacity={0.65}
          />
        );

        // Foreground pixel
        const color = PALETTE[char] || '#1D1612';
        fgPixels.push(
          <rect
            key={`f-${x}-${y}`}
            x={x}
            y={y}
            width={1}
            height={1}
            fill={color}
          />
        );
      }
    }
  }

  return (
    <svg
      viewBox="0 0 17 17"
      width={size}
      height={size}
      className={`retro-pixel-icon ${className}`}
      style={{
        shapeRendering: 'crispEdges',
        imageRendering: 'pixelated',
        overflow: 'visible',
      }}
      aria-hidden="true"
    >
      <g className="retro-pixel-shadow" aria-hidden="true">
        {shadowPixels}
      </g>
      <g className="retro-pixel-fg">
        {fgPixels}
      </g>
    </svg>
  );
}
