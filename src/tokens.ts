/**
 * Design tokens. This file is the single source of truth:
 * - Base.astro turns it into CSS custom properties.
 * - /system renders swatches, the type scale and the contrast table from it.
 * - scripts/check-contrast.ts fails the build check if a pair drops below AA.
 */

export type ThemeName = 'light' | 'dark';
export type LookName = 'poster' | 'feed';

/**
 * The site has two looks, switched like a theme, and each look has a light and a dark theme.
 * Poster is a double-bill movie one-sheet. Feed gives one piece of work the whole screen.
 * Every look uses the same role names, so components never know which one is on.
 */
export const looks = {
  poster: {
    label: 'Poster',
    note: 'A double-bill movie one-sheet: two titles on one sheet, shouted tags, and a billing block of plain facts.',
    themeNotes: {
      light: 'Golden yellow stock, black ink and one red.',
      dark: 'The late show: the same sheet printed on black.',
    },
    color: {
      light: {
        paper: '#ffd00f',
        surface: '#ffffff',
        sunk: '#ffeea6',
        ink: '#0d0d0d',
        'ink-2': '#3d3200',
        rule: '#6b5600',
        highlight: '#0d0d0d',
        'on-highlight': '#ffd00f',
        accent: '#d41414',
        'on-accent': '#ffffff',
        title: '#d41414',
        redline: '#a40e0e',
        pass: '#0f5a2e',
        spot: '#d41414',
      },
      dark: {
        paper: '#0d0d0d',
        surface: '#2e2e2e',
        sunk: '#000000',
        ink: '#ffd00f',
        'ink-2': '#e6cf6a',
        rule: '#a8922a',
        highlight: '#ffd00f',
        'on-highlight': '#0d0d0d',
        accent: '#de2218',
        'on-accent': '#ffffff',
        title: '#ff5546',
        redline: '#ff9a90',
        pass: '#8fe0a8',
        spot: '#ff5a4d',
      },
    },
    font: {
      display: "'Anton', 'Arial Narrow', sans-serif",
      frame: "'Archivo Variable', 'Helvetica Neue', Arial, sans-serif",
      read: "'Archivo Variable', 'Helvetica Neue', Arial, sans-serif",
      mono: "'Overpass Mono Variable', ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
    },
    fontNotes: {
      display: 'Anton. Titles only, always in capitals.',
      frame: 'Archivo. Navigation, labels and tables; set narrow for the billing block.',
      read: 'Archivo. Long-form reading at normal width.',
      mono: 'Overpass Mono. Code and token names only.',
    },
  },
  feed: {
    label: 'Feed',
    note: 'One piece of work owns the whole screen, with a caption set low and the next piece one scroll away.',
    themeNotes: {
      light: 'A violet field with white type and black for the second title.',
      dark: 'Lights down: a near-black field, with violet kept for marks.',
    },
    color: {
      light: {
        paper: '#7141f2',
        surface: '#5d2fe0',
        sunk: '#4c22c4',
        ink: '#ffffff',
        'ink-2': '#f3efff',
        rule: '#d6c9ff',
        highlight: '#101014',
        'on-highlight': '#ffffff',
        accent: '#101014',
        'on-accent': '#ffffff',
        title: '#ffffff',
        redline: '#ffe9e4',
        pass: '#dcffe6',
        spot: '#ffd400',
      },
      dark: {
        paper: '#101014',
        surface: '#1c1c24',
        sunk: '#08080b',
        ink: '#ffffff',
        'ink-2': '#c9c4dc',
        rule: '#7f799b',
        highlight: '#7c4dff',
        'on-highlight': '#ffffff',
        accent: '#9a75ff',
        'on-accent': '#101014',
        title: '#b79cff',
        redline: '#ffa598',
        pass: '#8fe0a8',
        spot: '#a98bff',
      },
    },
    font: {
      display: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif",
      frame: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif",
      read: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif",
      mono: "'Overpass Mono Variable', ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
    },
    fontNotes: {
      display: 'Schibsted Grotesk at its heaviest. Titles.',
      frame: 'Schibsted Grotesk. Navigation, labels and tables.',
      read: 'Schibsted Grotesk. Long-form reading.',
      mono: 'Overpass Mono. Code and token names only.',
    },
  },
} as const;

export const lookNames = Object.keys(looks) as LookName[];
export const defaultLook: LookName = 'poster';

export type ColorRole = keyof (typeof looks)['poster']['color']['light'];

export const colorNotes: Record<ColorRole, string> = {
  paper: 'Page ground. In both looks it is a colour, not a neutral.',
  surface: 'Raised cells: title blocks, figures, table headers.',
  sunk: 'Recessed areas: code, figure mats.',
  ink: 'Text, heavy lines, control borders, focus ring.',
  'ink-2': 'Secondary text and labels.',
  rule: 'Hairlines and dashed lines.',
  highlight: 'Current page, hover, selection, focus gap.',
  'on-highlight': 'Text on highlight.',
  accent: 'The title colour: large display type and solid marks only.',
  'on-accent': 'Text set on the accent.',
  title: 'Display titles that sit on a raised surface, where the accent would be too dark or too light.',
  redline: 'Open items and cautions. Never the only signal.',
  pass: 'Pass results. Always next to the word.',
  spot: 'One colour per case study, for its figures and index mark.',
};

/** Pairs that must hold. `min` is the WCAG 2.2 AA threshold for that use. */
export const contrastPairs: { fg: ColorRole; bg: ColorRole; use: string; min: number }[] = [
  { fg: 'ink', bg: 'paper', use: 'Body text', min: 4.5 },
  { fg: 'ink', bg: 'surface', use: 'Text in raised cells', min: 4.5 },
  { fg: 'ink', bg: 'sunk', use: 'Code', min: 4.5 },
  { fg: 'ink-2', bg: 'paper', use: 'Secondary text', min: 4.5 },
  { fg: 'ink-2', bg: 'surface', use: 'Labels in raised cells', min: 4.5 },
  { fg: 'ink-2', bg: 'sunk', use: 'Labels on recessed areas', min: 4.5 },
  { fg: 'on-highlight', bg: 'highlight', use: 'Highlighted text', min: 4.5 },
  { fg: 'on-accent', bg: 'accent', use: 'Text on accent marks', min: 4.5 },
  { fg: 'accent', bg: 'paper', use: 'Display titles (large text)', min: 3 },
  { fg: 'title', bg: 'surface', use: 'Display titles on raised surfaces (large text)', min: 3 },
  { fg: 'redline', bg: 'paper', use: 'Open-item text', min: 4.5 },
  { fg: 'redline', bg: 'surface', use: 'Open-item text in cells', min: 4.5 },
  { fg: 'pass', bg: 'paper', use: 'Pass results', min: 4.5 },
  { fg: 'pass', bg: 'surface', use: 'Pass results in cells', min: 4.5 },
  { fg: 'spot', bg: 'paper', use: 'Spot marks and hatching', min: 3 },
  { fg: 'spot', bg: 'surface', use: 'Spot marks in cells', min: 3 },
  { fg: 'rule', bg: 'paper', use: 'Hairlines and dashed lines', min: 3 },
  { fg: 'rule', bg: 'surface', use: 'Hairlines in cells', min: 3 },
  { fg: 'ink', bg: 'paper', use: 'Control borders and focus ring', min: 3 },
];

/** Type scale. `size` in rem, `leading` unitless. */
export const text = {
  xs: { size: '0.8125rem', leading: 1.4, use: 'Labels, captions' },
  sm: { size: '0.9375rem', leading: 1.45, use: 'Tables, navigation, secondary text' },
  base: { size: '1.0625rem', leading: 1.6, use: 'Body' },
  lg: { size: '1.25rem', leading: 1.45, use: 'Lead paragraph, h4' },
  xl: { size: '1.5rem', leading: 1.25, use: 'h3' },
  '2xl': { size: '2rem', leading: 1.15, use: 'h2' },
  '3xl': { size: 'clamp(2.25rem, 1.6rem + 2.8vw, 3.25rem)', leading: 1.05, use: 'h1 on inner pages' },
  display: { size: 'clamp(2.5rem, 1.2rem + 6vw, 5rem)', leading: 0.98, use: 'Case-study titles' },
} as const;

/** 4px base. Steps are named by their multiple of 4px. */
export const space = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  6: '1.5rem',
  8: '2rem',
  12: '3rem',
  16: '4rem',
  24: '6rem',
} as const;

export const line = {
  heavy: { value: '2px solid var(--ink)', use: 'Boundaries: header, title blocks, figures, section breaks.' },
  thin: { value: '1px solid var(--rule)', use: 'Detail: rows, cells, dividers inside a block.' },
  dashed: { value: '1px dashed var(--rule)', use: 'Not built yet: placeholders, drafts, open items.' },
} as const;

export const radius = {
  none: { value: '0', use: 'Everything structural. Drawings have square corners.' },
  mark: { value: '2px', use: 'Highlight marks and tags only.' },
} as const;

export const motion = {
  'dur-fast': { value: '120ms', use: 'Hover and press feedback.' },
  'dur-mark': { value: '480ms', use: 'The highlight stroke that ends the home statement sequence. Runs once.' },
  ease: { value: 'cubic-bezier(0.16, 1, 0.3, 1)', use: 'Exponential ease-out for everything.' },
} as const;

export const layout = {
  page: { value: '76rem', use: 'Maximum page width.' },
  measure: { value: '68ch', use: 'Reading column.' },
  gutter: { value: 'clamp(1rem, 0.5rem + 2.5vw, 2.5rem)', use: 'Page side padding.' },
} as const;

function block(selector: string, vars: Record<string, string>): string {
  const body = Object.entries(vars)
    .map(([k, v]) => `--${k}:${v}`)
    .join(';');
  return `${selector}{${body}}`;
}

/** The stylesheet Base.astro inlines in <head>, before first paint. */
export function tokensCss(): string {
  const shared: Record<string, string> = {};
  for (const [k, v] of Object.entries(text)) {
    shared[`text-${k}`] = v.size;
    shared[`leading-${k}`] = String(v.leading);
  }
  for (const [k, v] of Object.entries(space)) shared[`space-${k}`] = v;
  for (const [k, v] of Object.entries(line)) shared[`line-${k}`] = v.value;
  for (const [k, v] of Object.entries(radius)) shared[`radius-${k}`] = v.value;
  for (const [k, v] of Object.entries(motion)) shared[k] = v.value;
  for (const [k, v] of Object.entries(layout)) shared[k] = v.value;

  const scheme = (css: string) => css.replace('--color-scheme', 'color-scheme');
  const out = [block(':root', shared)];
  for (const name of lookNames) {
    const look = looks[name];
    const fonts = Object.fromEntries(Object.entries(look.font).map(([k, v]) => [`font-${k}`, v]));
    const sel = `:root[data-look="${name}"]`;
    out.push(scheme(block(sel, { ...fonts, ...look.color.light, 'color-scheme': 'light' })));
    out.push(`@media (prefers-color-scheme:dark){${scheme(block(`${sel}:not([data-theme="light"])`, { ...look.color.dark, 'color-scheme': 'dark' }))}}`);
    out.push(scheme(block(`${sel}[data-theme="dark"]`, { ...look.color.dark, 'color-scheme': 'dark' })));
  }
  return out.join('\n');
}
