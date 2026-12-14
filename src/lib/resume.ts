import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../data/site';

/**
 * The résumé URL if the PDF is in public/, otherwise undefined (so we never render a broken link).
 * A function, not a constant, so the dev server re-checks on every page load.
 */
export function getResumeUrl(): string | undefined {
  return existsSync(join(process.cwd(), 'public', site.resumePath)) ? site.resumePath : undefined;
}
