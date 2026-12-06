// Single source of truth for the page. render.ts turns it into the static
// HTML (first paint + no-JS/no-WebGL fallback); the cathode islands read it too.

export interface Lib {
  name: string
  scope: string
  tech: string
  blurb: string
  url: string            // primary link (npm, or the live demo for the flagship)
  primaryLabel: string
  links: { label: string; url: string; external?: boolean }[]
  flagship?: boolean
}

export const HERO = {
  name: 'Brady House',
  role: 'UI / Front-End Engineer',
  tag: 'I build UI and ship libraries — the <code>@hetalhouse</code> frontend libs (the cathode CRT workspace, the fiddle portfolio CLI), the <code>@stratchai</code> systematic-trading suite, and a decade+ of framework experience.',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bradyhouse', external: true },
    { label: 'GitHub', url: 'https://github.com/bradyhouse', external: true },
    { label: 'npm · @stratchai', url: 'https://www.npmjs.com/org/stratchai', external: true },
    { label: 'house · fiddles', url: '/fiddles/' },
    { label: 'Email', url: 'mailto:bradyhouse@gmail.com' },
  ],
}

const npm = (p: string) => `https://www.npmjs.com/package/${p}`

export const LIBS: Lib[] = [
  {
    name: 'cathode', scope: '@hetalhouse', tech: 'Vue 3 · TypeScript · npm', flagship: true,
    blurb: 'A retro CRT curved-screen datagrid for the web. Barrel-distorted columns and phosphor theming fit more data per viewport — grids, logs, terminals, candles and gauges, all through one curved-glass pipeline.',
    url: '/cathode/', primaryLabel: 'live demo →',
    links: [
      { label: 'npm', url: npm('@hetalhouse/cathode'), external: true },
      { label: 'source', url: 'https://github.com/hetalhouse/cathode', external: true },
    ],
  },
  {
    name: 'indicators', scope: '@stratchai', tech: 'TypeScript · npm',
    blurb: 'Technical-indicators library for systematic trading — 37 scalar functions + 12 series variants (RSI, MACD, Supertrend, Bollinger…).',
    url: npm('@stratchai/indicators'), primaryLabel: 'npm →',
    links: [{ label: 'source', url: 'https://github.com/stratchai/indicators', external: true }],
  },
  {
    name: 'strategy-spec', scope: '@stratchai', tech: 'TypeScript · npm',
    blurb: 'A declarative strategy-spec language + code generator — compose trading strategies from indicators and rules, emit runnable code.',
    url: npm('@stratchai/strategy-spec'), primaryLabel: 'npm →',
    links: [{ label: 'source', url: 'https://github.com/stratchai/strategy-spec', external: true }],
  },
  {
    name: 'backtest', scope: '@stratchai', tech: 'TypeScript · npm',
    blurb: 'Walk-forward backtesting primitives — cohort loading and out-of-sample validation. Composes with the rest of the @stratchai suite.',
    url: npm('@stratchai/backtest'), primaryLabel: 'npm →',
    links: [{ label: 'source', url: 'https://github.com/stratchai/backtest', external: true }],
  },
  {
    name: 'fiddle', scope: '@hetalhouse', tech: 'TypeScript · CLI · npm',
    blurb: 'A CLI that turns framework experiments into a portfolio: scaffold a sandbox in one command, and <code>publish</code> assembles every fiddle — READMEs parsed into searchable info cards — into the interactive gallery.',
    url: '/fiddles/', primaryLabel: 'the gallery it built →',
    links: [
      { label: 'npm', url: npm('@hetalhouse/fiddle'), external: true },
      { label: 'source', url: 'https://github.com/hetalhouse/fiddle', external: true },
    ],
  },
]

export const PROJECT = {
  name: 'strategy-referee',
  tech: 'Vue · Vercel · MCP · hackathon',
  blurb: 'An anti-hype crypto strategy evaluator: it <em>rejects</em> setups that don\'t match a narrow, walk-forward-validated edge family, then emits a backtestable spec. Also an agent-invokable MCP skill — built on the @stratchai suite for BNB Hack.',
  shot: '/resources/images/strategy-referee.png',
  live: 'https://strategy-referee.vercel.app/',
  source: 'https://github.com/bradyhouse/strategy-referee',
}

export const CHIPS = [
  ['Vue', 'vue'], ['React', 'react'], ['D3', 'd3'], ['three.js', 'three'], ['RxJS', 'rxjs'],
  ['SVG', 'svg'], ['tween.js', 'tween'], ['Angular', 'angular'], ['ExtJS', 'extjs'], ['jQuery / ES6', 'jquery'],
] as const

/** Numbers derived at build time from the gallery manifest (vite.config.ts) — never hand-typed. */
export interface Stats {
  total: number        // fiddles in the gallery
  live: number         // ...that run live in the browser
  frameworks: number   // distinct frameworks/languages
  libs: number         // libraries listed on this page
}
