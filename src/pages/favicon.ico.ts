import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brand } from '../content/brand';

// Browsers still request /favicon.ico directly, so serve the active brand's file there.
export function GET() {
  const file = readFileSync(join(process.cwd(), 'public', 'brand', brand.variant, 'favicon.ico'));
  return new Response(file, { headers: { 'Content-Type': 'image/x-icon' } });
}
