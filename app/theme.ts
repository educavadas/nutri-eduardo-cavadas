import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

/**
 * "A Subida" (ASCENSO) — see DESIGN.md.
 *
 * Extends Astryx's neutral theme rather than replacing it: the spacing scale,
 * radius scale, and shadow vocabulary are already what DESIGN.md commits to.
 * What changes is the palette, a body scale sized for reading a landing page
 * rather than operating an app, and the monospace family that carries
 * measurement.
 *
 * Two accents with strictly separate jobs: amber is the brand and the ascent
 * (tier names, the recommended rung, affirmations); WhatsApp green belongs to
 * the next action and nothing else. They never encode the same axis, which is
 * what keeps two similar-luminance hues from competing.
 */
export const ascenso = defineTheme({
  name: 'ascenso',
  extends: neutralTheme,
  typography: {
    // Astryx neutral bases at 14px for app density; a Persuade surface reads at 16.
    scale: {base: 16, ratio: 1.2},
    // next/font generates hashed family names, so reference its CSS variables
    // rather than the literal font names (which are never declared).
    body: {
      family: 'var(--font-figtree)',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
    heading: {
      family: 'var(--font-figtree)',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
    code: {
      family: 'var(--font-jetbrains-mono)',
      fallbacks: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
    },
  },
  tokens: {
    // Single-mode world: both entries of each light-dark pair are the dark value,
    // so the page renders identically regardless of the OS preference.
    // Warm-shifted neutrals so amber reads as native to the surface.
    '--color-background-body': ['#121110', '#121110'],
    '--color-background-surface': ['#1A1817', '#1A1817'],
    '--color-background-card': ['#1A1817', '#1A1817'],
    '--color-background-muted': ['#1A1817', '#1A1817'],
    '--color-background-popover': ['#1A1817', '#1A1817'],
    '--color-accent': ['#F4A24C', '#F4A24C'],
    '--color-on-accent': ['#1A1207', '#1A1207'],
    '--color-text-primary': ['#EDEAE5', '#EDEAE5'],
    '--color-text-secondary': ['#A3A099', '#A3A099'],
    '--color-text-accent': ['#F4A24C', '#F4A24C'],
    '--color-icon-accent': ['#F4A24C', '#F4A24C'],
    '--color-border': ['rgba(255, 255, 255, 0.09)', 'rgba(255, 255, 255, 0.09)'],
    '--color-border-emphasized': [
      'rgba(255, 255, 255, 0.16)',
      'rgba(255, 255, 255, 0.16)',
    ],
  },
});
