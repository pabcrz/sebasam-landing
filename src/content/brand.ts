// Brand switches. Change the defaults below, or set PUBLIC_BRAND_VARIANT / PUBLIC_BRAND_WORDMARK at build time.
//   variant:  'new'    -> current leaf spring artwork (icons, logos, lockup)
//             'legacy' -> the previous icons and logos (public/brand/legacy)
//   wordmark: 'nunito' -> new logo lockup with the Nunito Sans wordmark (only with variant 'new')
//             'inter'  -> new logos with the page's own Inter text next to the mark
export type BrandVariant = 'new' | 'legacy';
export type BrandWordmark = 'nunito' | 'inter';

const variants: BrandVariant[] = ['new', 'legacy'];
const wordmarks: BrandWordmark[] = ['nunito', 'inter'];

function pick<T extends string>(value: string | undefined, allowed: T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

const variant = pick(import.meta.env.PUBLIC_BRAND_VARIANT, variants, 'new');
const wordmark = pick(import.meta.env.PUBLIC_BRAND_WORDMARK, wordmarks, 'nunito');

export const brand = {
  variant,
  wordmark,
  /** Path of a file inside the active brand folder, e.g. brandFile('sebasam-mark-192.png'). */
  file: (name: string) => `/brand/${variant}/${name}`,
  /** The outlined lockup image replaces mark + text only for the new artwork with the Nunito Sans wordmark. */
  lockup: variant === 'new' && wordmark === 'nunito' ? `/brand/${variant}/lockup/sebasam-logotipo-horizontal-azul.svg` : null,
  /** Nunito lockup assets; null when the active combination has none (legacy, or new with Inter). */
  stackedLockup: variant === 'new' && wordmark === 'nunito' ? `/brand/${variant}/lockup/sebasam-logotipo-stacked-azul.svg` : null,
  footerLockup: variant === 'new' && wordmark === 'nunito' ? `/brand/${variant}/lockup/sebasam-logotipo-horizontal-blanco.svg` : null,
  shortMark: variant === 'new' && wordmark === 'nunito' ? `/brand/${variant}/lockup/sebasam-marca-corta-azul.svg` : null,
  /** The legacy set never had an SVG favicon or PWA icons. */
  hasPwaIcons: variant === 'new',
};
