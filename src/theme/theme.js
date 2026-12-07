// Soft pastel palette used across the whole app.
// Change colours here only, never inside a screen.

export const colors = {
  background: '#F6F8FB', // cool, light page background
  surface: '#FFFFFF', // cards and inputs
  surfaceSoft: '#EEF3F9', // very light fill for chips and icon circles
  border: '#E4E9F0', // soft grey-blue borders
  text: '#2B3648', // main text (dark slate, not pure black)
  textMuted: '#8792A6', // hints and small meta text

  primary: '#A7D3EC', // pastel blue
  primaryDeep: '#5FA6D1', // stronger blue for accents and active states
  primaryText: '#1F4E6B', // text on pastel blue

  accent: '#C9B6E4', // pastel lavender
  accentText: '#574074',

  mint: '#BFE6D2', // pastel mint
  mintText: '#2E7D57',

  peach: '#F7D9C4', // pastel peach
  peachText: '#A65B36',

  photoPlaceholder: '#E8F1F9', // very light blue for photo areas
};

// Status label colours (soft background + readable text + a solid dot).
export const statusColors = {
  Pending: { bg: '#FFF1D6', text: '#9A6B00', dot: '#E7A200' },
  'In Progress': { bg: '#DCEBFA', text: '#2C6187', dot: '#3E8DC4' },
  Resolved: { bg: '#D6F0E2', text: '#2E7D57', dot: '#38A66F' },
  Rejected: { bg: '#FADEDA', text: '#9B3D3D', dot: '#D9685F' },
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 10, md: 16, lg: 24, pill: 999 };

// One shared soft shadow so every card looks the same.
export const shadow = {
  shadowColor: '#2B3648',
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};
