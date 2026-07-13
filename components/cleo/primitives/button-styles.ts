// button-styles — Cleo template primitive (pure module, no JSX).
// Single source of truth for button class strings across blocks
// (HeroProduct, FinalCTA, PricingTable, MarketingHeader, BookingForm, …).
// All classes are semantic theme tokens (bg-brand, text-on-brand,
// border-line, …) mapped in the foundation tailwind.config.ts, so
// re-theming buttons means editing the CSS variables in globals.css.
//
// Blocks import this relatively (`../primitives/button-styles`) so the
// same import path resolves both in this repo and in the materialized
// founder repo (components/cleo/blocks/ → components/cleo/primitives/).

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverted'
export type ButtonSize = 'sm' | 'md' | 'lg'

const BASE =
  'inline-flex items-center justify-center rounded-md font-medium transition-colors min-h-11 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const VARIANTS: Record<ButtonVariant, string> = {
  /** Solid brand button — the main CTA. */
  primary: 'bg-brand text-on-brand hover:bg-brand-strong',
  /** Outlined neutral button on light surfaces. */
  secondary: 'border border-line bg-surface text-ink hover:bg-surface-raised',
  /** Borderless low-emphasis button. */
  ghost: 'text-ink-soft hover:bg-surface-raised hover:text-ink',
  /** Solid button that sits ON a brand-coloured background. */
  inverted: 'bg-on-brand text-brand hover:opacity-90',
}

/**
 * Token-based button class string. Append layout extras at the call
 * site (`\`${buttonClasses('primary')} w-full mt-7\``).
 */
export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
): string {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`
}
