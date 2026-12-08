import { brand } from '../content/brand';

export function GET() {
  const icons = brand.hasPwaIcons
    ? [
        { src: brand.file('icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: brand.file('icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: brand.file('icon-maskable.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ]
    : [];
  const manifest = {
    name: 'SEBASAM',
    short_name: 'SEBASAM',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#004aad',
    icons,
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
}
