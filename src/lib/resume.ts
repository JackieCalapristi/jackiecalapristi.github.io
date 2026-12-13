import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../data/site';

/** The resume URL if the PDF is in public/, otherwise undefined (so we never render a broken link). */
export const resumeUrl: string | undefined = existsSync(join(process.cwd(), 'public', site.resumePath))
  ? site.resumePath
  : undefined;
